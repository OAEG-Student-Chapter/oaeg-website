import textTheme from "@/lib/fonts";
import React from "react";
import { getSingleEventAlbum } from "@/lib/albums";
import Gallery from "@/app/(app)/gallery/[id]/gallery";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { routesMap } from "@/lib/routes";

export const revalidate = 3600;

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const { album } = await getSingleEventAlbum(params.id);

  if (!album) {
    return (
      <div className="min-h-screen bg-neutral-50 pb-24 pt-[calc(var(--navbar-height)+2rem)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={routesMap.gallery.path}
            className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Galleries
          </Link>
          <div className="py-12 text-center">
            <h1 className="text-2xl font-bold text-neutral-800">Album not found</h1>
            <p className="mt-2 text-neutral-500">The requested photo album could not be loaded or does not exist.</p>
          </div>
        </div>
      </div>
    );
  }

  const images = (album.photos || []).map((photo, index) => ({
    original: photo,
    thumbnail: album.thumbnails?.[index] || photo,
  }));

  return (
    <div className="min-h-screen bg-neutral-50 pb-24 pt-[calc(var(--navbar-height)+2rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <Link
          href={routesMap.gallery.path}
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Galleries
        </Link>

        {/* Hero Section */}
        <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-end justify-between border-b border-neutral-200 pb-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
              {album.name}
            </h1>
            {album.description && (
              <p
                className={`${textTheme.body.className} text-lg leading-relaxed text-neutral-600`}
              >
                {album.description}
              </p>
            )}
          </div>

          {album.link && (
            <Link
              target="_blank"
              href={album.link}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-dark px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              View on Facebook
              <ExternalLink className="h-4 w-4" />
            </Link>
          )}
        </div>

        {/* Gallery Grid */}
        <Gallery images={images} />
      </div>
    </div>
  );
}
