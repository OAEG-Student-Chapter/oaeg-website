import React from "react";
import Image from "next/image";
import { Project } from "@/lib/projects";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import textTheme from "@/lib/fonts";
import { routesMap } from "@/lib/routes";

interface ProjectListProps {
  projects: Project[];
}

const ProjectList: React.FC<ProjectListProps> = ({ projects }) => {
  return (
    <div className="relative mt-8 flex flex-col items-start gap-8 lg:flex-row">
      {/* Left: Main Projects List */}
      <div className="flex w-full flex-col gap-12 sm:gap-16 lg:w-3/4 lg:pr-8">
        {projects.map((project, index) => {
          const projectLink = `${routesMap.projects.path}/${project.id}`;
          const isEven = index % 2 === 0;

          return (
            <div
              id={`project-${project.id}`}
              key={project.id}
              className={`group flex scroll-mt-32 flex-col gap-8 md:items-center ${
                isEven ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Image Section */}
              <div className="relative aspect-[16/9] w-full flex-shrink-0 overflow-hidden rounded-2xl bg-neutral-100 shadow-sm transition-all duration-500 hover:shadow-xl md:w-1/2 lg:w-3/5">
                <Link
                  href={projectLink}
                  className="absolute inset-0 z-10 block"
                  aria-label={`View ${project.title}`}
                />
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-neutral-400">
                    No Image Available
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="flex w-full flex-col justify-center space-y-4 px-2 sm:px-0 md:w-1/2 lg:w-2/5">
                <h2 className="text-2xl font-bold tracking-tight text-neutral-900 transition-colors group-hover:text-primary sm:text-3xl">
                  <Link href={projectLink}>{project.title}</Link>
                </h2>

                <p
                  className={`${textTheme.body.className} line-clamp-4 text-base leading-relaxed text-neutral-600`}
                >
                  {project.summary}
                </p>

                <div className="pt-4">
                  <Link
                    href={projectLink}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 hover:gap-3 hover:text-primary-dark"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Right: Sticky Thumbnail Scroll View */}
      <div className="no-scrollbar sticky top-[calc(var(--navbar-height)+2rem)] hidden max-h-[calc(100vh-var(--navbar-height)-4rem)] overflow-y-auto rounded-xl border border-neutral-200 bg-white p-4 shadow-sm lg:block lg:w-1/4">
        <div className="flex flex-col gap-3">
          {projects.map((project) => (
            <a
              key={`thumb-${project.id}`}
              href={`#project-${project.id}`}
              className="group flex items-start gap-3 rounded-lg border border-transparent p-2 transition-all duration-300 hover:border-neutral-200 hover:bg-neutral-50 hover:shadow-sm"
            >
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-md bg-neutral-100 shadow-inner">
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    width={96}
                    height={64}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] font-medium uppercase tracking-wider text-neutral-400">
                    No Img
                  </div>
                )}
              </div>
              <div className="flex h-full flex-col justify-center">
                <span className="line-clamp-2 text-sm font-semibold text-neutral-700 transition-colors group-hover:text-primary">
                  {project.title}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Add custom CSS to hide scrollbar for the sticky sidebar to make it cleaner */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `,
        }}
      />
    </div>
  );
};

export default ProjectList;
