import { mapBloggerPostToBlogPost, getBlogPosts } from "@/lib/blog";
import type { BlogApiAdapter } from "@/lib/blog";

describe("Blog Domain Module", () => {
  describe("mapBloggerPostToBlogPost", () => {
    it("uses images[0].url when images array is present", () => {
      const raw = {
        id: "post-1",
        title: "Engineering Excellence",
        url: "https://blogger.com/post-1",
        images: [{ url: "https://example.com/post-image.jpg" }],
        labels: ["Innovation", "Alumni"],
        author: {
          displayName: "Eng. Ananda",
          image: { url: "https://example.com/avatar.jpg" },
        },
      };

      const post = mapBloggerPostToBlogPost(raw);
      expect(post.id).toBe("post-1");
      expect(post.title).toBe("Engineering Excellence");
      expect(post.thumbnail).toBe("https://example.com/post-image.jpg");
      expect(post.author.name).toBe("Eng. Ananda");
      expect(post.author.avatar).toBe("https://example.com/avatar.jpg");
      expect(post.labels).toEqual(["Innovation", "Alumni"]);
    });

    it("falls back to extracting image from content if images array is missing", () => {
      const raw = {
        id: "post-2",
        title: "No Image Array Post",
        url: "https://blogger.com/post-2",
        content: `<div><img src="https://example.com/content-img.png" />Content</div>`,
        labels: [],
      };

      const post = mapBloggerPostToBlogPost(raw);
      expect(post.thumbnail).toBe("https://example.com/content-img.png");
      expect(post.author.name).toBe("OAEG Editorial");
      expect(post.author.avatar).toBeDefined();
    });

    it("falls back to safe default thumbnail if neither images array nor content image exists", () => {
      const raw = {
        id: "post-3",
        title: "Pure Text Post",
        url: "https://blogger.com/post-3",
        content: "Just words",
      };

      const post = mapBloggerPostToBlogPost(raw);
      expect(post.thumbnail).toBe("/images/hero-1.webp");
    });
  });

  describe("getBlogPosts with adapter", () => {
    const mockAdapter: BlogApiAdapter = {
      getPosts: async () => ({
        items: [
          {
            id: "post-10",
            title: "Post Ten",
            url: "https://blogger.com/10",
            images: [{ url: "https://img.com/10.jpg" }],
          },
        ],
      }),
    };

    it("fetches and maps blog posts", async () => {
      const { posts } = await getBlogPosts(mockAdapter);
      expect(posts).toHaveLength(1);
      expect(posts[0].id).toBe("post-10");
      expect(posts[0].thumbnail).toBe("https://img.com/10.jpg");
    });

    it("handles adapter failure gracefully", async () => {
      const failingAdapter: BlogApiAdapter = {
        getPosts: async () => {
          throw new Error("Blogger API unavailable");
        },
      };

      const res = await getBlogPosts(failingAdapter);
      expect(res.posts).toEqual([]);
    });
  });
});
