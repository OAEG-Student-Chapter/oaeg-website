import { getExcoRoster } from "@/lib/exco";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const yearParam = request.nextUrl.searchParams.get("year");
  const roster = await getExcoRoster(yearParam);

  if (!roster.year && roster.years.length === 0) {
    return NextResponse.json(
      { message: "No EXCO years available" },
      { status: 404 },
    );
  }

  return NextResponse.json(roster);
}
