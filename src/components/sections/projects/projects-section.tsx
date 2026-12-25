import Link from "next/link";
import Image from "next/image";
import React from "react";
import { ArrowRight } from "lucide-react";
import { SecondaryTitle } from "@/components/ui/titles";
import { getProjects } from "@/lib/projects";
import { routesMap } from "@/lib/routes";

export default async function ProjectsSection() {
  const { projects } = await getProjects();
  const displayedProjects = projects.slice(0, 6);

  return (
    <section className="bg-surface-stone py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <SecondaryTitle title="Selected projects" />
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Engineering initiatives, mentorship programs, and school
              development work led by the guild.
            </p>
          </div>
          <Link
            className="group inline-flex w-fit shrink-0 items-center gap-1.5 text-sm font-semibold text-theme-maroon no-underline transition-colors hover:text-maroon-deep"
            href={routesMap.projects.path}
          >
            <span>View all projects</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {displayedProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {displayedProjects.map((project) => (
              <Link
                key={project.id}
                href={`${routesMap.projects.path}/${project.id}`}
                className="group flex overflow-hidden rounded-xl border border-surface-border bg-white no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-2 focus-visible:ring-offset-surface-stone"
              >
                <div
                  className="relative w-32 shrink-0 overflow-hidden bg-surface-stone sm:w-44"
                  style={{ aspectRatio: "4 / 3" }}
                >
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      width={360}
                      height={270}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-ink-muted">
                      No image
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-theme-maroon sm:text-lg">
                      {project.title}
                    </h3>
                    {project.summary && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {project.summary}
                      </p>
                    )}
                  </div>

                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-theme-maroon">
                    <span>Read details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-surface-border bg-white p-10 text-center">
            <p className="text-base font-medium text-ink">
              Projects are currently being updated.
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Check back soon or browse our full projects archive.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
