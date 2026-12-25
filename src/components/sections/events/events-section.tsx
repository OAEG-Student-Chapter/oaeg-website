import Link from "next/link";
import Image from "next/image";
import React from "react";
import { ArrowRight, Images } from "lucide-react";
import { SecondaryTitle } from "@/components/ui/titles";
import { getEventAlbums } from "@/lib/albums";
import { routesMap } from "@/lib/routes";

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

export default async function EventsSection() {
  const { albums } = await getEventAlbums();
  const displayedAlbums = albums?.slice(0, 4) ?? [];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <SecondaryTitle title="Recent events" />
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Highlights from recent guild gatherings, seminars, and student
              chapter milestones.
            </p>
          </div>
          <Link
            className="group inline-flex w-fit shrink-0 items-center gap-1.5 text-sm font-semibold text-theme-maroon no-underline transition-colors hover:text-maroon-deep"
            href={routesMap.gallery.path}
          >
            <span>View full gallery</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {displayedAlbums.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {displayedAlbums.map((album) => {
              const dateLabel = formatAlbumDate(album.created_time);
              const countLabel = formatPhotoCount(album.photo_count);

              return (
                <Link
                  key={album.id}
                  href={`${routesMap.gallery.path}/${album.id}`}
                  className="group block no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-4 focus-visible:ring-offset-white"
                >
                  <div
                    className="relative w-full overflow-hidden rounded-lg border border-surface-border bg-surface-stone"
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
                      <div className="flex h-full w-full items-center justify-center text-ink-muted/40">
                        <Images className="h-8 w-8" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="mt-2.5">
                    <h3 className="line-clamp-2 font-display text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-theme-maroon">
                      {album.name}
                    </h3>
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
          <div className="rounded-xl border border-surface-border bg-surface-stone p-10 text-center">
            <p className="text-base font-medium text-ink">
              Event photo albums will appear here shortly.
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Visit the gallery page to explore past guild events.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
