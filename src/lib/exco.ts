import excoMembersData from "../../scripts/exco-members.json";

export interface ExcoMemberProfile {
  name: string;
  role: string;
  linkedin: string;
  avatarSRC: string;
}

export interface ExcoRoster {
  year: string;
  years: string[];
  committees: {
    mainBody: ExcoMemberProfile[];
    studentChapter: ExcoMemberProfile[];
  };
}

interface YearCommitteesJson {
  mainBody?: Partial<ExcoMemberProfile>[];
  studentChapter?: Partial<ExcoMemberProfile>[];
}

const rawRoster = excoMembersData as Record<string, YearCommitteesJson>;

function normalizeMembers(
  members: Partial<ExcoMemberProfile>[] | undefined,
): ExcoMemberProfile[] {
  return (members ?? []).map((member) => ({
    name: member.name ?? "",
    role: member.role ?? "",
    linkedin: member.linkedin ?? "",
    avatarSRC: member.avatarSRC ?? "/avatars/member.webp",
  }));
}

/**
 * Retrieves the Executive Committee roster for a given board year from static JSON.
 */
export async function getExcoRoster(
  requestedYear?: string | null,
): Promise<ExcoRoster> {
  const years = Object.keys(rawRoster).sort((a, b) => Number(b) - Number(a));

  if (years.length === 0) {
    return {
      year: "",
      years: [],
      committees: {
        mainBody: [],
        studentChapter: [],
      },
    };
  }

  const targetYear =
    requestedYear && years.includes(requestedYear) ? requestedYear : years[0];
  const yearData = rawRoster[targetYear] ?? {};

  return {
    year: targetYear,
    years,
    committees: {
      mainBody: normalizeMembers(yearData.mainBody),
      studentChapter: normalizeMembers(yearData.studentChapter),
    },
  };
}
