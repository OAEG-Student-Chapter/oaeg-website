import React from "react";
import { getSingleEventAlbum } from "@/lib/albums";
import Gallery from "@/app/(app)/gallery/[id]/gallery";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { routesMap } from "@/lib/routes";

export const revalidate = 3600;

function formatAlbumDate(iso?: string): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const { album } = await getSingleEventAlbum(params.id);

  if (!album) {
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

  const images = (album.photos || []).map((photo, index) => ({
    original: photo,
    thumbnail: album.thumbnails?.[index] || photo,
  }));

  const dateLabel = formatAlbumDate(album.created_time);
  const photoCount = images.length || album.photo_count;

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

        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            {(dateLabel || (photoCount && photoCount > 0)) && (
              <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tabular-nums text-ink-muted">
                {dateLabel && <span>{dateLabel}</span>}
                {dateLabel && photoCount && photoCount > 0 && (
                  <span className="text-surface-border" aria-hidden="true">
                    /
                  </span>
                )}
                {photoCount && photoCount > 0 && (
                  <span>
                    {photoCount} {photoCount === 1 ? "photo" : "photos"}
                  </span>
                )}
              </div>
            )}

            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {album.name}
            </h1>

            {album.description && (
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                {album.description}
              </p>
            )}
          </div>

          {album.link && (
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={album.link}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-surface-border bg-white px-4 py-2.5 text-sm font-medium text-ink no-underline transition-colors hover:border-theme-maroon hover:text-theme-maroon"
            >
              View on Facebook
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {images.length > 0 ? (
          <Gallery images={images} albumName={album.name} />
        ) : (
          <div className="rounded-xl border border-surface-border bg-white p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              No photos available in this album
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              You can view the full album directly on our Facebook page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
