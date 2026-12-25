import React from "react";
import { getProjects } from "@/lib/projects";
import ProjectList from "@/app/(app)/projects/projects-list";

export const revalidate = 3600;

export default async function Page() {
  const { projects } = await getProjects();

  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Projects
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Engineering initiatives, mentorship programs, and school development
            projects led by the guild.
          </p>
        </div>

        <ProjectList projects={projects} />
      </div>
    </div>
  );
}
