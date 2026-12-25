import { extractThumbnail } from "./projects";
import { organization } from "./constants";

export interface BlogPost {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  labels: string[];
  author: {
    name: string;
    avatar: string;
  };
  published?: string;
}

export interface RawBloggerPost {
  id: string;
  title?: string;
  url?: string;
  published?: string;
  images?: { url: string }[];
  content?: string;
  labels?: string[];
  author?: {
    displayName?: string;
    image?: {
      url?: string;
    };
  };
}

export interface BlogApiAdapter {
  getPosts(maxResults?: number): Promise<{ items?: RawBloggerPost[] }>;
}

export function mapBloggerPostToBlogPost(post: RawBloggerPost): BlogPost {
  let thumbnail = "";
  if (post.images && post.images.length > 0 && post.images[0].url) {
    thumbnail = post.images[0].url;
  } else if (post.content) {
    thumbnail = extractThumbnail(post.content);
  }

  if (!thumbnail) {
    thumbnail = "/images/hero-1.webp";
  }

  return {
    id: post.id,
    title: post.title || "Untitled Post",
    url: post.url || "",
    published: post.published,
    thumbnail,
    labels: post.labels || [],
    author: {
      name: post.author?.displayName || `${organization.shortName} Editorial`,
      avatar:
        post.author?.image?.url ||
        "https://resources.oaeg.lk/assets/logo/round_logo.png",
    },
  };
}

const createDefaultBlogAdapter = (): BlogApiAdapter => {
  const apiKey =
    process.env.BLOGGER_API_KEY ||
    process.env.NEXT_PUBLIC_BLOGGER_API_KEY ||
    "";
  const blogId =
    process.env.BLOGGER_BLOG_ID ||
    process.env.NEXT_PUBLIC_BLOGGER_BLOG_ID ||
    "";

  return {
    async getPosts(maxResults: number = 50) {
      if (!apiKey || !blogId) {
        console.warn(
          "Blogger API credentials missing. Returning empty blog posts.",
        );
        return { items: [] };
      }
      const res = await fetch(
        `https://www.googleapis.com/blogger/v3/blogs/${blogId}/posts?maxResults=${maxResults}&key=${apiKey}&fetchImages=true`,
        { next: { revalidate: 3600 } },
      );
      if (!res.ok) {
        throw new Error(`Failed to fetch blog posts (${res.status})`);
      }
      return (await res.json()) as { items?: RawBloggerPost[] };
    },
  };
};

export async function getBlogPosts(
  adapter?: BlogApiAdapter,
): Promise<{ posts: BlogPost[] }> {
  try {
    const activeAdapter = adapter || createDefaultBlogAdapter();
    const data = await activeAdapter.getPosts();
    const items = data.items || [];
    return {
      posts: items.map(mapBloggerPostToBlogPost),
    };
  } catch (error) {
    console.error("Failed to load blog posts:", error);
    return { posts: [] };
  }
}
