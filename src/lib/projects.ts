export interface Project {
  id: string;
  title: string;
  url: string;
  content: string;
  thumbnail: string;
  summary: string;
}

export interface RawBloggerPage {
  id: string;
  title?: string;
  content?: string;
  url?: string;
}

export interface ProjectsApiAdapter {
  getPages(): Promise<{ items?: RawBloggerPage[] }>;
  getPage(id: string): Promise<RawBloggerPage | null>;
}

export function extractThumbnail(html: string): string {
  if (!html) return "";
  const thumbnailRegex = /<img[^>]+src=["']([^"']+)["']/i;
  const match = html.match(thumbnailRegex);
  return match && match[1] ? match[1] : "";
}

export function stripHtml(html: string, maxLength: number = 200): string {
  if (!html) return "";
  let text = html.replace(/<[^>]*>?/gm, " ");

  text = text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  text = text.replace(/\s+/g, " ").trim();
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
}

export function sanitizeProjectHtml(html: string): string {
  if (!html) return "";

  return (
    html
      // Remove embedded <style> blocks
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
      // Unwrap legacy <font ...> tags while keeping their inner text/markup
      .replace(/<\/?font\b[^>]*>/gi, "")
      // Strip inline formatting attributes injected by Blogger's editor
      .replace(
        /\s(?:style|class|face|color|size|bgcolor|align)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
        "",
      )
      // Remove Blogger's fixed width/height on images so responsive CSS controls sizing
      .replace(
        /(<img\b[^>]*?)\s(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
        "$1",
      )
      .replace(
        /(<img\b[^>]*?)\s(?:width|height)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
        "$1",
      )
  );
}

export function mapBloggerPageToProject(page: RawBloggerPage): Project {
  const rawContent = page.content || "";
  return {
    id: page.id,
    title: page.title || "Untitled Project",
    url: page.url || "",
    content: sanitizeProjectHtml(rawContent),
    thumbnail: extractThumbnail(rawContent),
    summary: stripHtml(rawContent, 200),
  };
}

const createDefaultAdapter = (): ProjectsApiAdapter => {
  const apiKey =
    process.env.BLOGGER_API_KEY ||
    process.env.NEXT_PUBLIC_BLOGGER_API_KEY ||
    "";
  const blogId =
    process.env.BLOGGER_BLOG_ID ||
    process.env.NEXT_PUBLIC_BLOGGER_BLOG_ID ||
    "";

  return {
    async getPages() {
      if (!apiKey || !blogId) {
        console.warn(
          "Blogger API credentials missing. Returning empty projects.",
        );
        return { items: [] };
      }
      const res = await fetch(
        `https://www.googleapis.com/blogger/v3/blogs/${blogId}/pages?maxResults=50&key=${apiKey}&fetchImages=true`,
        { next: { revalidate: 3600 } },
      );
      if (!res.ok) {
        throw new Error(`Failed to fetch projects (${res.status})`);
      }
      return (await res.json()) as { items?: RawBloggerPage[] };
    },
    async getPage(id: string) {
      if (!apiKey || !blogId) {
        console.warn(
          "Blogger API credentials missing. Returning null project.",
        );
        return null;
      }
      const res = await fetch(
        `https://www.googleapis.com/blogger/v3/blogs/${blogId}/pages/${id}?key=${apiKey}`,
        { next: { revalidate: 3600 } },
      );
      if (!res.ok) {
        throw new Error(`Failed to fetch project ${id} (${res.status})`);
      }
      return (await res.json()) as RawBloggerPage;
    },
  };
};

export async function getProjects(
  adapter?: ProjectsApiAdapter,
): Promise<{ projects: Project[] }> {
  try {
    const activeAdapter = adapter || createDefaultAdapter();
    const data = await activeAdapter.getPages();
    const items = data.items || [];
    return {
      projects: items.map(mapBloggerPageToProject),
    };
  } catch (error) {
    console.error("Failed to load projects:", error);
    return { projects: [] };
  }
}

export async function getProjectById(
  id: string,
  adapter?: ProjectsApiAdapter,
): Promise<{ project: Project | null }> {
  try {
    const activeAdapter = adapter || createDefaultAdapter();
    const data = await activeAdapter.getPage(id);
    if (!data) {
      return { project: null };
    }
    return {
      project: mapBloggerPageToProject(data),
    };
  } catch (error) {
    console.error(`Failed to load project ${id}:`, error);
    return { project: null };
  }
}
