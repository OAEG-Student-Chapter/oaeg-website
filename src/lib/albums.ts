import { getGraphApi } from "./graph-api";

export interface AlbumPhoto {
  original: string;
  thumbnail: string;
}

export interface EventAlbum {
  id: string;
  name: string;
  cover_photo: string;
  photos: string[];
  thumbnails: string[];
  description: string;
  link: string;
  created_time?: string;
  photo_count?: number;
}

export interface PagePhoto {
  id: string;
  webp_images?: {
    height: number;
    source: string;
    width: number;
  }[];
}

export interface PageAlbum {
  id: string;
  name: string;
  cover_photo?: PagePhoto;
  photos?: {
    data: PagePhoto[];
  };
  description?: string;
  link?: string;
  created_time?: string;
  count?: number;
  type?: string;
  error?: unknown;
}

export interface AlbumsApiAdapter {
  getAlbums(): Promise<
    { data?: PageAlbum[]; error?: unknown } | Record<string, unknown> | null
  >;
  getSingleAlbum(
    id: string,
  ): Promise<PageAlbum | Record<string, unknown> | null>;
}

const mapPageToEventAlbum = (album: PageAlbum): EventAlbum => {
  const photos =
    album.photos?.data?.map((photo) => {
      const images = photo.webp_images || [];
      return images[0]?.source || "";
    }) || [];

  const thumbnails =
    album.photos?.data?.map((photo) => {
      const images = photo.webp_images || [];
      return images[images.length - 1]?.source || images[0]?.source || "";
    }) || [];

  const coverPhoto =
    album.cover_photo?.webp_images?.[0]?.source || photos[0] || "";

  const filteredPhotos = photos.filter(Boolean);

  return {
    id: album.id,
    name: album.name || "Untitled Album",
    cover_photo: coverPhoto,
    photos: filteredPhotos,
    thumbnails: thumbnails.filter(Boolean),
    description: album.description || "",
    link: album.link || "",
    created_time: album.created_time,
    photo_count:
      typeof album.count === "number"
        ? album.count
        : filteredPhotos.length > 0
          ? filteredPhotos.length
          : undefined,
  };
};

/**
 * Retrieves all curated event albums from the Facebook Graph API.
 * Accepts an optional API adapter, defaulting to GraphPageApi in production.
 */
export async function getEventAlbums(
  apiAdapter?: AlbumsApiAdapter,
): Promise<{ albums: EventAlbum[] }> {
  try {
    const api = apiAdapter ?? getGraphApi();
    if (!api) {
      return { albums: [] };
    }

    const rawData = await api.getAlbums();
    if (!rawData) {
      return { albums: [] };
    }

    const data = rawData as { data?: PageAlbum[]; error?: unknown };
    if (data.error) {
      return { albums: [] };
    }

    const albumsData: PageAlbum[] = data.data || [];

    const albums = albumsData
      .filter((album) => album.type === "normal")
      .sort((a, b) => {
        const dateA = new Date(a.created_time || 0);
        const dateB = new Date(b.created_time || 0);
        return dateB.getTime() - dateA.getTime();
      })
      .map((a) => mapPageToEventAlbum(a));

    return { albums };
  } catch (error) {
    console.error("Failed to load event albums:", error);
    return { albums: [] };
  }
}

/**
 * Retrieves a single event album and its photos by album ID.
 */
export async function getSingleEventAlbum(
  albumId: string,
  apiAdapter?: AlbumsApiAdapter,
): Promise<{ album: EventAlbum | null }> {
  try {
    const api = apiAdapter ?? getGraphApi();
    if (!api) {
      return { album: null };
    }

    const rawData = await api.getSingleAlbum(albumId);
    if (!rawData) {
      return { album: null };
    }

    const data = rawData as PageAlbum & { error?: unknown };
    if (data.error) {
      return { album: null };
    }

    return { album: mapPageToEventAlbum(data) };
  } catch (error) {
    console.error(`Failed to load album ${albumId}:`, error);
    return { album: null };
  }
}
