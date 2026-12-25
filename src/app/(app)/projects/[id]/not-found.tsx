import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { routesMap } from "@/lib/routes";

export default function ProjectNotFound() {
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
