export default class GraphPageApi {
  private readonly access_token: string;
  private readonly version: string;
  readonly page_id: string;

  constructor(access_token: string, version: string, page_id: string) {
    this.access_token = access_token;
    this.version = version;
    this.page_id = page_id;
  }

  private async _get(endpoint: string) {
    endpoint = endpoint.replace(/^\//, "");
    const res = await fetch(
      `https://graph.facebook.com/${this.version}/${endpoint}&access_token=${this.access_token}`,
      {
        headers: {
          "content-type": "application/json;charset=UTF-8",
        },
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) {
      const error = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      throw new Error(
        error?.error?.message ||
          `Failed to fetch from Facebook Graph API (${res.status})`,
      );
    }

    return await res.json();
  }

  async getAlbums() {
    return await this._get(
      `${this.page_id}/albums?fields=id,name,link,created_time,type,count,description,cover_photo{webp_images}`,
    );
  }

  async getSingleAlbum(albumId: string) {
    return await this._get(
      `${albumId}?fields=id,name,link,description,created_time,count,cover_photo{webp_images},photos{webp_images}`,
    );
  }
}

export function getGraphApi(): GraphPageApi | null {
  const PAGE_ID = process.env.FB_PAGE_ID || "1431417997070793";
  const ACCESS_TOKEN = process.env.FB_PAGE_ACCESS_TOKEN;

  if (!ACCESS_TOKEN) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "FB_PAGE_ACCESS_TOKEN is not configured; gallery data will fall back gracefully.",
      );
    }
    return null;
  }

  return new GraphPageApi(ACCESS_TOKEN, "v17.0", PAGE_ID);
}
