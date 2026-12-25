"use client";
import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import type { AlbumPhoto } from "@/lib/albums";

export interface GalleryProps {
  images: AlbumPhoto[];
  albumName?: string;
}

export default function Gallery({ images, albumName }: GalleryProps) {
  const [openGallery, setOpenGallery] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const closeGallery = useCallback(() => {
    setOpenGallery(false);
  }, []);

  const navigateGallery = useCallback(
    (direction: "prev" | "next") => {
      if (direction === "next") {
        setGalleryIndex((prevIndex) => (prevIndex + 1) % images.length);
      } else {
        setGalleryIndex((prevIndex) =>
          prevIndex === 0 ? images.length - 1 : prevIndex - 1,
        );
      }
    },
    [images.length],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!openGallery) return;

      if (e.key === "Escape") {
        closeGallery();
      } else if (e.key === "ArrowRight") {
        navigateGallery("next");
      } else if (e.key === "ArrowLeft") {
        navigateGallery("prev");
      }
    };

    if (openGallery) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [openGallery, closeGallery, navigateGallery]);

  return (
    <div className="relative w-full">
      {/* Masonry Photo Sheet */}
      <div className="columns-1 gap-3.5 sm:columns-2 md:columns-3 lg:columns-4">
        {images?.map((photo, index) => (
          <button
            key={photo.original || index}
            type="button"
            onClick={() => {
              setGalleryIndex(index);
              setOpenGallery(true);
            }}
            aria-label={`Open photo ${index + 1} of ${images.length}`}
            className="group mb-3.5 block w-full break-inside-avoid overflow-hidden rounded-lg border border-surface-border bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-maroon focus-visible:ring-offset-2 focus-visible:ring-offset-surface-stone"
          >
            <Image
              className="h-auto w-full cursor-zoom-in object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              src={photo.thumbnail || photo.original}
              alt={
                albumName
                  ? `${albumName} — photo ${index + 1}`
                  : `Gallery photo ${index + 1}`
              }
              width={800}
              height={600}
            />
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {openGallery && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={albumName ? `${albumName} photo viewer` : "Photo viewer"}
          className="fixed inset-0 z-50 flex h-[100dvh] w-screen flex-col bg-ink/95 backdrop-blur-md"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <div className="min-w-0 pr-4">
              {albumName && (
                <p className="truncate font-display text-sm font-medium text-white/90 sm:text-base">
                  {albumName}
                </p>
              )}
              <p className="text-xs tabular-nums text-white/60">
                {galleryIndex + 1} / {images.length}
              </p>
            </div>

            <button
              type="button"
              onClick={closeGallery}
              className="rounded-md bg-white/10 p-2 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-yellow"
              aria-label="Close photo viewer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Stage */}
          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeGallery();
              }
            }}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateGallery("prev");
                }}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-md bg-white/10 p-2.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-yellow sm:left-6"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}

            <Image
              className="h-auto max-h-[82vh] w-auto max-w-[92vw] rounded-sm object-contain sm:max-w-[80vw]"
              src={images[galleryIndex].original}
              alt={
                albumName
                  ? `${albumName} — photo ${galleryIndex + 1}`
                  : `Gallery photo ${galleryIndex + 1}`
              }
              width={1600}
              height={1200}
              priority
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateGallery("next");
                }}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-md bg-white/10 p-2.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-yellow sm:right-6"
                aria-label="Next photo"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
