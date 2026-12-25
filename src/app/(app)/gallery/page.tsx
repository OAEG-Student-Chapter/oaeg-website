import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Images } from "lucide-react";
import { getEventAlbums, type EventAlbum } from "@/lib/albums";
import { routesMap } from "@/lib/routes";

export const revalidate = 3600;

function formatAlbumDate(iso?: string): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatPhotoCount(count?: number): string | null {
  if (typeof count !== "number" || count <= 0) return null;
  return count === 1 ? "1 photo" : `${count} photos`;
}

export default async function Page() {
  const { albums } = await getEventAlbums();

  return (
    <div className="min-h-screen bg-surface-stone pb-24 pt-[calc(var(--navbar-height)+2.5rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Gallery
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
              Photo albums from our guild gatherings, seminars, and student
              outreach events.
            </p>
          </div>

          <Link
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.facebook.com/OldAnandianEngineersGuild/photos_albums"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-surface-border bg-white px-4 py-2.5 text-sm font-medium text-ink no-underline transition-colors hover:border-theme-maroon hover:text-theme-maroon"
          >
            Browse Facebook albums
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {albums.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {albums.map((album: EventAlbum) => {
              const dateLabel = formatAlbumDate(album.created_time);
              const countLabel = formatPhotoCount(album.photo_count);

              return (
                <Link
                  key={album.id}
                  href={`${routesMap.gallery.path}/${album.id}`}
                  className="group block no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-4 focus-visible:ring-offset-surface-stone"
                >
                  <div
                    className="relative w-full overflow-hidden rounded-lg border border-surface-border bg-white"
                    style={{ aspectRatio: "3 / 2" }}
                  >
                    {album.cover_photo ? (
                      <Image
                        src={album.cover_photo}
                        alt={album.name}
                        width={720}
                        height={480}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-surface-stone text-ink-muted/40">
                        <Images className="h-8 w-8" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="mt-2.5">
                    <h2 className="line-clamp-2 font-display text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-theme-maroon">
                      {album.name}
                    </h2>

                    {(dateLabel || countLabel) && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs tabular-nums text-ink-muted">
                        {dateLabel && <span>{dateLabel}</span>}
                        {dateLabel && countLabel && (
                          <span aria-hidden="true">·</span>
                        )}
                        {countLabel && <span>{countLabel}</span>}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-surface-border bg-white p-12 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              Photo albums are currently unavailable
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              You can view all event albums directly on our Facebook page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
