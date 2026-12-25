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
      <div className="min-h-screen bg-neutral-50 pb-24 pt-[calc(var(--navbar-height)+2rem)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href={routesMap.projects.path}
            className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Link>
          <div className="rounded-2xl bg-white p-12 text-center shadow-sm border border-neutral-100">
            <h1 className="text-2xl font-bold text-neutral-800">Project Not Found</h1>
            <p className="mt-2 text-neutral-500">
              The project you are looking for does not exist or could not be loaded.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pb-24 pt-[calc(var(--navbar-height)+2rem)]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <Link
          href={routesMap.projects.path}
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Projects
        </Link>

        <article className="rounded-2xl bg-white p-8 shadow-sm sm:p-12 border border-neutral-100">
          <h1 className="mb-6 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
            {project.title}
          </h1>
          <div
            className="prose prose-lg max-w-none 
                       prose-headings:font-extrabold prose-headings:text-neutral-900 prose-headings:tracking-tight
                       prose-p:leading-relaxed prose-p:mb-4
                       prose-img:rounded-xl prose-img:mx-auto prose-img:shadow-md prose-img:my-0
                       prose-a:text-primary hover:prose-a:text-primary-dark
                       prose-strong:text-neutral-900 text-neutral-900"
            dangerouslySetInnerHTML={{ __html: project.content }}
          />
        </article>
      </div>
    </div>
  );
}
