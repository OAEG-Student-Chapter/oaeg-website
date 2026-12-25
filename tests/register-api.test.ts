import { POST } from "../src/app/api/register/route";

const validBody = {
    emailAddress: "applicant@example.com",
    membershipCategory: "Student Member",
    membershipType: "",
    fullName: "Nimal Perera",
    nameWithInitials: "N. Perera",
    nameCalledByFriends: "Nimal",
    dateOfBirth: "1998-05-10",
    mobilePhone: "+94711234567",
    homePhone: "",
    emailForCommunication: "applicant@example.com",
    addressForCorrespondence: "123 Galle Road, Colombo 03",
    yearOfFirstAL: "2017",
    isObaMember: "No",
    obaMembershipNumber: "",
    university: "University of Moratuwa",
    universityOther: "",
    faculty: "Engineering",
    facultyOther: "",
    degreeAwarded: "BSc Engineering",
    fieldOfSpecialization: "Computer Science and Engineering",
    yearOfGraduation: "2022",
    ieslMembershipType: "Student",
    ieslMembershipNumber: "",
    expertiseAreas: "Software Engineering",
    hasOtherProfessionalMemberships: "No",
    professionalBodies: [{ body: "", number: "" }],
    workplaceName: "",
    workplaceAddress: "",
    designation: "",
    isMarried: "No",
    spouseName: "",
    spouseOccupation: "",
    hasChildren: "",
    children: [{ name: "", dob: "", gender: "" }],
    referrals: [{ name: "", number: "" }],
};

function createJsonRequest(body: unknown): Request {
    return new Request("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
}

describe("POST /api/register", () => {
    const originalEnv = process.env;

    beforeEach(() => {
        process.env = { ...originalEnv };
        delete process.env.SUPABASE_URL;
        delete process.env.SUPABASE_KEY;
        delete process.env.REGISTER_MOCK_MODE;
    });

    afterAll(() => {
        process.env = originalEnv;
    });

    it("returns 400 when payload fails Zod validation", async () => {
        const res = await POST(createJsonRequest({ emailAddress: "bad-email" }));
        expect(res.status).toBe(400);
        const data = await res.json();
        expect(data.error).toBe("Invalid form data.");
        expect(Array.isArray(data.issues)).toBe(true);
    });

    it("returns 500 by default when Supabase env vars are missing and mock mode is off", async () => {
        const res = await POST(createJsonRequest(validBody));
        expect(res.status).toBe(500);
        const data = await res.json();
        expect(data.error).toContain("Supabase credentials");
    });

    it("returns 201 mock success when REGISTER_MOCK_MODE=true", async () => {
        process.env.REGISTER_MOCK_MODE = "true";
        const infoSpy = jest
            .spyOn(console, "info")
            .mockImplementation(() => undefined);

        const res = await POST(createJsonRequest(validBody));
        expect(res.status).toBe(201);
        const data = await res.json();
        expect(data.success).toBe(true);
        expect(data.mock).toBe(true);
        expect(typeof data.id).toBe("number");

        infoSpy.mockRestore();
    });
});
