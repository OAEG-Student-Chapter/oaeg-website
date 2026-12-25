import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { routesMap } from "@/lib/routes";

export default function AlbumNotFound() {
  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={routesMap.gallery.path}
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-ink-muted no-underline transition-colors hover:text-theme-maroon"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to gallery
        </Link>
        <div className="rounded-xl border border-surface-border bg-white p-12 text-center">
          <h1 className="font-display text-2xl font-semibold text-ink">
            Album not found
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            The requested photo album could not be loaded or does not exist.
          </p>
        </div>
      </div>
    </div>
  );
}
