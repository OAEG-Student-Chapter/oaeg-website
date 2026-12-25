import { getEventAlbums, getSingleEventAlbum } from "@/lib/albums";

describe("Albums Domain Module (getEventAlbums & getSingleEventAlbum)", () => {
  const mockApi = {
    getAlbums: jest.fn().mockResolvedValue({
      data: [
        {
          id: "album-older",
          name: "Annual Dinner 2022",
          type: "normal",
          created_time: "2022-01-01T10:00:00+0000",
          cover_photo: {
            webp_images: [{ source: "https://img.fb/dinner-cover.webp" }],
          },
          link: "https://facebook.com/album-older",
          description: "Older event",
        },
        {
          id: "album-newer",
          name: "Annual General Meeting 2024",
          type: "normal",
          created_time: "2024-05-15T12:00:00+0000",
          cover_photo: {
            webp_images: [{ source: "https://img.fb/agm-cover.webp" }],
          },
          link: "https://facebook.com/album-newer",
          description: "Recent AGM",
        },
        {
          id: "album-profile",
          name: "Profile Pictures",
          type: "profile", // Should be filtered out
          created_time: "2024-06-01T12:00:00+0000",
          cover_photo: {
            webp_images: [{ source: "https://img.fb/profile.webp" }],
          },
          link: "https://facebook.com/album-profile",
          description: "Ignored album",
        },
      ],
    }),
    getSingleAlbum: jest.fn().mockImplementation((id: string) => {
      if (id === "album-123") {
        return Promise.resolve({
          id: "album-123",
          name: "Sports Meet 2023",
          description: "Annual cricket match",
          link: "https://facebook.com/album-123",
          cover_photo: {
            webp_images: [{ source: "https://img.fb/cover.webp" }],
          },
          photos: {
            data: [
              {
                id: "photo-1",
                webp_images: [
                  { source: "https://img.fb/photo-1-original.webp", width: 1200, height: 800 },
                  { source: "https://img.fb/photo-1-thumb.webp", width: 200, height: 150 },
                ],
              },
            ],
          },
        });
      }
      return Promise.resolve(null);
    }),
  };

  test("filters out non-normal albums and sorts chronologically descending", async () => {
    const { albums } = await getEventAlbums(mockApi);

    expect(albums).toHaveLength(2);
    expect(albums[0].id).toBe("album-newer");
    expect(albums[0].name).toBe("Annual General Meeting 2024");
    expect(albums[0].cover_photo).toBe("https://img.fb/agm-cover.webp");
    expect(albums[1].id).toBe("album-older");
  });

  test("retrieves a single album and maps photos with original and thumbnail sources", async () => {
    const { album } = await getSingleEventAlbum("album-123", mockApi);

    expect(album).not.toBeNull();
    expect(album?.id).toBe("album-123");
    expect(album?.name).toBe("Sports Meet 2023");
    expect(album?.photos).toEqual(["https://img.fb/photo-1-original.webp"]);
    expect(album?.thumbnails).toEqual(["https://img.fb/photo-1-thumb.webp"]);
  });

  test("gracefully returns empty array when API throws or fails", async () => {
    const failingApi = {
      getAlbums: jest.fn().mockRejectedValue(new Error("Graph API Down")),
      getSingleAlbum: jest.fn().mockRejectedValue(new Error("Graph API Down")),
    };

    const { albums } = await getEventAlbums(failingApi);
    expect(albums).toEqual([]);

    const { album } = await getSingleEventAlbum("album-123", failingApi);
    expect(album).toBeNull();
  });
});
