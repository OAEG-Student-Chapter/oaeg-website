import { NextResponse } from "next/server";
import { buildPayload, formSchema } from "../../register/lib/schema";

const supabaseHeaders = () => {
    const supabaseKey = process.env.SUPABASE_KEY ?? "";
    return {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
    };
};

async function insertRow(table: string, row: Record<string, unknown>): Promise<{ id: number } | null> {
    const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${table}`, {
        method: "POST",
        headers: {
            ...supabaseHeaders(),
            Prefer: "return=representation",
        },
        body: JSON.stringify(row),
    });

    if (!res.ok) {
        throw new Error(`Failed to insert into ${table}: ${res.status} ${await res.text()}`);
    }

    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

async function deleteRow(table: string, id: number): Promise<void> {
    await fetch(`${process.env.SUPABASE_URL}/rest/v1/${table}?id=eq.${id}`, {
        method: "DELETE",
        headers: supabaseHeaders(),
    });
}

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const parsed = formSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            { error: "Invalid form data.", issues: parsed.error.issues },
            { status: 400 }
        );
    }

    const payload = buildPayload(parsed.data);

    if (process.env.REGISTER_MOCK_MODE === "true") {
        const mockId = Date.now();
        console.info(
            "[register:mock] REGISTER_MOCK_MODE is enabled — returning mock success without DB insert.",
            { mockId, payload }
        );
        return NextResponse.json(
            { success: true, id: mockId, mock: true },
            { status: 201 }
        );
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_KEY;

    if (!supabaseUrl || !supabaseKey) {
        return NextResponse.json(
            { error: "Supabase credentials are not configured on the server." },
            { status: 500 }
        );
    }

    let memberId: number | null = null;
    try {
        const member = await insertRow("members", payload.member);
        if (!member) {
            throw new Error("Failed to create member record.");
        }
        memberId = member.id;

        const insertChildren = async (
            table: string,
            rows?: Record<string, unknown>[]
        ) => {
            if (!rows || rows.length === 0) return;
            for (const row of rows) {
                if (row && Object.values(row).some((v) => v !== "" && v !== null && v !== undefined)) {
                    await insertRow(table, { ...row, member_id: memberId });
                }
            }
        };

        if (payload.schoolDetails) await insertRow("school_details", { ...payload.schoolDetails, member_id: memberId });
        if (payload.universityDetails) await insertRow("university_details", { ...payload.universityDetails, member_id: memberId });
        if (payload.ieslDetails) await insertRow("iesl_details", { ...payload.ieslDetails, member_id: memberId });
        await insertChildren("professional_memberships", payload.professionalMemberships);
        if (payload.workDetails) await insertRow("work_details", { ...payload.workDetails, member_id: memberId });
        if (payload.maritalDetails) await insertRow("marital_details", { ...payload.maritalDetails, member_id: memberId });
        await insertChildren("children", payload.children);
        await insertChildren("referrals", payload.referrals);

        return NextResponse.json({ success: true, id: memberId }, { status: 201 });
    } catch (error) {
        if (memberId) {
            await deleteRow("members", memberId).catch(() => undefined);
        }
        console.error("Registration insert failed:", error);
        return NextResponse.json(
            { error: "Registration could not be saved. Please try again." },
            { status: 500 }
        );
    }
}
