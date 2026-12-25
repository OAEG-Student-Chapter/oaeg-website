import { getExcoRoster } from "@/lib/exco";
import Team from "./team";
import TeamHeader from "./team-header";

export const runtime = "edge";

export default async function Page(props: {
  searchParams: Promise<{ body?: string; year?: string }>;
}) {
  const searchParams = await props.searchParams;
  const body =
    searchParams.body === "studentChapter" ? "studentChapter" : "mainBody";
  const requestedYear = searchParams.year;

  const data = await getExcoRoster(requestedYear);
  const members = data.committees[body] ?? [];

  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Executive committee
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
            The elected board of officials and student chapter representatives
            guiding the guild.
          </p>
        </div>

        <TeamHeader
          currentYear={data.year}
          currentBody={body}
          years={data.years}
          mainBodyCount={data.committees.mainBody.length}
          studentChapterCount={data.committees.studentChapter.length}
        />

        {members.length > 0 ? (
          <Team memberDetailList={members} body={body} />
        ) : (
          <div className="rounded-xl border border-surface-border bg-white p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              No committee members listed
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              The roster for this term has not been published yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
