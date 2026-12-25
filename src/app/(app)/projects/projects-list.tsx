import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { routesMap } from "@/lib/routes";

interface ProjectListProps {
  projects: Project[];
}

const ProjectList: React.FC<ProjectListProps> = ({ projects }) => {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-surface-border bg-white p-12 text-center">
        <h2 className="font-display text-xl font-semibold text-ink">
          No projects listed right now
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Project entries are currently unavailable. Check back shortly or get
          in touch with the guild committee.
        </p>
        <Link
          href={routesMap.contactUs.path}
          className="mt-5 inline-flex items-center justify-center rounded-md bg-theme-maroon px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-maroon-deep"
        >
          Contact us
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-10 lg:flex-row">
      {/* Main alternating ruled list */}
      <div className="w-full divide-y divide-surface-border border-t border-surface-border lg:w-3/4">
        {projects.map((project, index) => {
          const isEven = index % 2 === 0;
          const projectLink = `${routesMap.projects.path}/${project.id}`;

          return (
            <article
              id={`project-${project.id}`}
              key={project.id}
              className="scroll-mt-28 py-7"
            >
              <Link
                href={projectLink}
                className={`group flex flex-col gap-6 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-4 focus-visible:ring-offset-surface-stone md:items-center ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className="relative w-full shrink-0 overflow-hidden rounded-lg border border-surface-border bg-white md:w-72 lg:w-80"
                  style={{ aspectRatio: "16 / 10" }}
                >
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      width={640}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-ink-muted">
                      No image
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <h2 className="font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-theme-maroon sm:text-2xl">
                    {project.title}
                  </h2>

                  {project.summary && (
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {project.summary}
                    </p>
                  )}

                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-theme-maroon">
                    <span>Read project details</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      {/* Sticky side thumbnail preview index */}
      <aside
        aria-label="Project index"
        className="sticky top-[calc(var(--navbar-height)+2rem)] hidden max-h-[calc(100vh-var(--navbar-height)-4rem)] w-1/4 overflow-y-auto rounded-xl border border-surface-border bg-white p-3.5 lg:block"
      >
        <p className="mb-2.5 px-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Projects
        </p>
        <div className="flex flex-col gap-1">
          {projects.map((project) => (
            <a
              key={`index-${project.id}`}
              href={`#project-${project.id}`}
              className="group flex items-center gap-3 rounded-lg p-2 no-underline transition-colors hover:bg-surface-stone"
            >
              <div
                className="relative w-16 shrink-0 overflow-hidden rounded border border-surface-border bg-surface-stone"
                style={{ aspectRatio: "4 / 3" }}
              >
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    width={128}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-ink-muted">
                    —
                  </div>
                )}
              </div>
              <span className="line-clamp-2 text-xs font-medium leading-snug text-ink transition-colors group-hover:text-theme-maroon">
                {project.title}
              </span>
            </a>
          ))}
        </div>
      </aside>
    </div>
  );
};

export default ProjectList;
