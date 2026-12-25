import React from "react";
import { getProjects } from "@/lib/projects";
import textTheme from "@/lib/fonts";
import ProjectList from "@/app/(app)/projects/projects-list";

export const revalidate = 3600;

export default async function Page() {
  const { projects } = await getProjects();

  return (
    <div className="min-h-screen bg-neutral-50 pb-24 pt-[calc(var(--navbar-height)+2rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-12 flex flex-col items-center text-center space-y-4 border-b border-neutral-200 pb-8 md:items-start md:text-left md:flex-row md:justify-between md:space-y-0">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
              Projects
            </h1>
            <p className={`${textTheme.body.className} text-lg leading-relaxed text-neutral-600`}>
              Our portfolio of projects and events
            </p>
          </div>
        </div>

        {/* Project List */}
        <ProjectList projects={projects} />
      </div>
    </div>
  );
}
