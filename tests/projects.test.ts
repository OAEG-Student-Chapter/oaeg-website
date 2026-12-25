import {
  extractThumbnail,
  stripHtml,
  sanitizeProjectHtml,
  mapBloggerPageToProject,
  getProjects,
  getProjectById,
} from "@/lib/projects";
import type { ProjectsApiAdapter } from "@/lib/projects";

describe("Projects Domain Module", () => {
  describe("extractThumbnail", () => {
    it("extracts image src from html with double quotes", () => {
      const html = `<p>Introduction</p><img alt="Photo" src="https://example.com/banner.jpg" class="w-full" /><p>End</p>`;
      expect(extractThumbnail(html)).toBe("https://example.com/banner.jpg");
    });

    it("extracts image src with single quotes", () => {
      const html = `<div><img src='https://example.com/banner2.png'></div>`;
      expect(extractThumbnail(html)).toBe("https://example.com/banner2.png");
    });

    it("returns empty string when no image tag is present", () => {
      const html = `<p>Just pure text without any images</p>`;
      expect(extractThumbnail(html)).toBe("");
    });

    it("handles empty or undefined input gracefully", () => {
      expect(extractThumbnail("")).toBe("");
    });
  });

  describe("stripHtml", () => {
    it("strips tags and decodes common HTML entities", () => {
      const html = `<h2>Title &amp; Subtitle</h2><p>Here is some text with&nbsp;spaces and &quot;quotes&quot; &lt;special&gt;.</p>`;
      const summary = stripHtml(html);
      expect(summary).toContain("Title & Subtitle");
      expect(summary).toContain('with spaces and "quotes" <special>.');
      expect(summary).not.toContain("<p>");
    });

    it("truncates at maxLength with ellipsis", () => {
      const longHtml = `<p>${"a".repeat(300)}</p>`;
      const summary = stripHtml(longHtml, 100);
      expect(summary.length).toBe(103); // 100 chars + "..."
      expect(summary.endsWith("...")).toBe(true);
    });

    it("handles empty string gracefully", () => {
      expect(stripHtml("")).toBe("");
    });
  });

  describe("sanitizeProjectHtml", () => {
    it("strips Blogger inline styles, legacy font tags, and style blocks while keeping semantic HTML", () => {
      const raw = `<style>.x{color:red}</style><h2 style="font-family: Arial; color: #000;">Overview</h2><p class="MsoNormal" style="font-size: 12pt;"><font face="Calibri" color="#333">Hello</font> <a href="https://oaeg.lk" style="color: blue;">OAEG</a></p><img src="https://img.com/a.jpg" width="600" height="400" style="margin: 10px;" />`;
      const clean = sanitizeProjectHtml(raw);
      expect(clean).not.toContain("style=");
      expect(clean).not.toContain("class=");
      expect(clean).not.toContain("<font");
      expect(clean).not.toContain("<style");
      expect(clean).not.toContain("width=");
      expect(clean).not.toContain("height=");
      expect(clean).toContain("<h2>Overview</h2>");
      expect(clean).toContain('href="https://oaeg.lk"');
      expect(clean).toContain('src="https://img.com/a.jpg"');
    });
  });

  describe("mapBloggerPageToProject", () => {
    it("maps raw blogger page to clean domain Project object", () => {
      const raw = {
        id: "proj-1",
        title: "Solar Water System",
        url: "https://blogger.com/page1",
        content: `<div><img src="https://img.com/solar.jpg" /><p>Clean renewable energy for school.</p></div>`,
      };

      const project = mapBloggerPageToProject(raw);
      expect(project.id).toBe("proj-1");
      expect(project.title).toBe("Solar Water System");
      expect(project.thumbnail).toBe("https://img.com/solar.jpg");
      expect(project.summary).toContain("Clean renewable energy for school.");
    });
  });

  describe("getProjects & getProjectById with adapter", () => {
    const mockAdapter: ProjectsApiAdapter = {
      getPages: async () => ({
        items: [
          {
            id: "1",
            title: "Project Alpha",
            content: "<p><img src='https://example.com/1.jpg'>Content 1</p>",
          },
          {
            id: "2",
            title: "Project Beta",
            content: "<p>Content 2</p>",
          },
        ],
      }),
      getPage: async (id: string) => {
        if (id === "1") {
          return {
            id: "1",
            title: "Project Alpha",
            content: "<p><img src='https://example.com/1.jpg'>Content 1</p>",
          };
        }
        return null;
      },
    };

    it("fetches and maps all projects", async () => {
      const { projects } = await getProjects(mockAdapter);
      expect(projects).toHaveLength(2);
      expect(projects[0].id).toBe("1");
      expect(projects[0].thumbnail).toBe("https://example.com/1.jpg");
      expect(projects[1].thumbnail).toBe("");
    });

    it("fetches single project by id", async () => {
      const { project } = await getProjectById("1", mockAdapter);
      expect(project).not.toBeNull();
      expect(project?.title).toBe("Project Alpha");

      const notFound = await getProjectById("999", mockAdapter);
      expect(notFound.project).toBeNull();
    });

    it("handles adapter failure gracefully", async () => {
      const failingAdapter: ProjectsApiAdapter = {
        getPages: async () => {
          throw new Error("Network offline");
        },
        getPage: async () => {
          throw new Error("Network offline");
        },
      };

      const listRes = await getProjects(failingAdapter);
      expect(listRes.projects).toEqual([]);

      const singleRes = await getProjectById("1", failingAdapter);
      expect(singleRes.project).toBeNull();
    });
  });
});
