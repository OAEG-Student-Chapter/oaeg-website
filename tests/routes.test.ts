import { isRouteActive, routes, routesMap } from "@/lib/routes";

describe("Route Normalization and Active Route Matching", () => {
  test("routes in routesMap have no trailing slashes", () => {
    expect(routesMap.projects.path).toBe("/projects");
    expect(routesMap.gallery.path).toBe("/gallery");
    expect(routesMap.home.path).toBe("/");
    expect(routesMap.team.path).toBe("/exco");
  });

  test("all internal routes in routes array have no trailing slashes (except root)", () => {
    routes.forEach((route) => {
      if (route.path !== "/" && !route.path.startsWith("http")) {
        expect(route.path.endsWith("/")).toBe(false);
      }
    });
  });

  test("isRouteActive matches home only when at root", () => {
    expect(isRouteActive("/", "/")).toBe(true);
    expect(isRouteActive("", "/")).toBe(true);
    expect(isRouteActive("/projects", "/")).toBe(false);
    expect(isRouteActive("/gallery/123", "/")).toBe(false);
  });

  test("isRouteActive matches top-level routes regardless of trailing slashes", () => {
    expect(isRouteActive("/projects", "/projects")).toBe(true);
    expect(isRouteActive("/projects/", "/projects")).toBe(true);
    expect(isRouteActive("/projects", "/projects/")).toBe(true);
    expect(isRouteActive("/gallery", "/gallery")).toBe(true);
  });

  test("isRouteActive matches nested child routes to their parent section", () => {
    expect(isRouteActive("/gallery/album-123", "/gallery")).toBe(true);
    expect(isRouteActive("/projects/project-abc", "/projects")).toBe(true);
    expect(isRouteActive("/exco?year=2023", "/exco")).toBe(true);
  });

  test("isRouteActive does not match partial segment names", () => {
    expect(isRouteActive("/news-special", "/news")).toBe(false);
    expect(isRouteActive("/projectors", "/projects")).toBe(false);
  });
});
