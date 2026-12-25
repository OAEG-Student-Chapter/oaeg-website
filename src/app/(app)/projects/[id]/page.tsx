import React from "react";
import { getProjectById } from "@/lib/projects";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { routesMap } from "@/lib/routes";

export const revalidate = 3600;

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const { project } = await getProjectById(params.id);

  if (!project) {
    return (
      <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href={routesMap.projects.path}
            className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink-muted no-underline transition-colors hover:text-theme-maroon"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to projects
          </Link>
          <div className="rounded-xl border border-surface-border bg-white p-12 text-center">
            <h1 className="font-display text-2xl font-semibold text-ink">
              Project not found
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              The project you are looking for does not exist or could not be
              loaded.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href={routesMap.projects.path}
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink-muted no-underline transition-colors hover:text-theme-maroon"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to projects
        </Link>

        <article className="rounded-xl border border-surface-border bg-white p-6 sm:p-10 lg:p-12">
          <h1 className="mb-8 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {project.title}
          </h1>
          <div
            className="prose prose-base max-w-none text-ink-muted sm:prose-lg prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-ink prose-p:leading-relaxed prose-a:text-theme-maroon hover:prose-a:text-maroon-deep prose-strong:text-ink prose-img:mx-auto prose-img:rounded-lg prose-img:border prose-img:border-surface-border"
            dangerouslySetInnerHTML={{ __html: project.content }}
          />
        </article>
      </div>
    </div>
  );
}
