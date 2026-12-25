import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProjectById } from "@/lib/projects";
import { organization } from "@/lib/constants";
import { routesMap } from "@/lib/routes";

export const runtime = "edge";
export const revalidate = 3600;

export async function generateMetadata(props: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await props.params;
  const { project } = await getProjectById(id);

  if (!project) {
    return {
      title: `Project Not Found | ${organization.shortName}`,
    };
  }

  return {
    title: `${project.title} | ${organization.shortName}`,
    description: project.summary || organization.name,
  };
}

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const { project } = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Top utility bar */}
        <div className="mb-8">
          <Link
            href={routesMap.projects.path}
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink-muted no-underline transition-colors hover:text-theme-maroon"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to projects
          </Link>
        </div>

        {/* Editorial reading folio */}
        <article className="overflow-hidden rounded-xl border border-surface-border bg-white">
          <div className="flex items-center justify-between border-b border-surface-border bg-surface-stone/50 px-6 py-3 sm:px-10 lg:px-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-theme-maroon">
              {organization.shortName} Project Archive
            </span>
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div
              className="project-content prose max-w-none"
              dangerouslySetInnerHTML={{ __html: project.content }}
            />
          </div>
        </article>

        {/* Bottom navigation & CTA */}
        <footer className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-surface-border pt-8 sm:flex-row sm:items-center">
          <Link
            href={routesMap.projects.path}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink no-underline transition-colors hover:text-theme-maroon"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Explore all projects
          </Link>

          <Link
            href={routesMap.contactUs.path}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-theme-maroon no-underline transition-colors hover:text-maroon-deep"
          >
            <span>Get involved with the guild</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </footer>
      </div>
    </div>
  );
}
