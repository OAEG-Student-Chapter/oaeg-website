export interface Route {
  path: string;
  name: string;
}

const home: Route = {
  path: "/",
  name: "Home",
};

const aboutUs: Route = {
  path: "/about-us",
  name: "About Us",
};

const contactUs: Route = {
  path: "/contact-us",
  name: "Contact Us",
};

const projects: Route = {
  path: "/projects",
  name: "Projects",
};

const gallery: Route = {
  path: "/gallery",
  name: "Gallery",
};

const news: Route = {
  path: "/news",
  name: "News",
};

const blog: Route = {
  path: "/blog",
  name: "Blog",
};

const team: Route = {
  path: "/exco",
  name: "EXCO",
};

const register: Route = {
  path: "https://forms.gle/6ni82ECVnzC4mDrS8",
  name: "Become A Member",
};

export const routes: Route[] = [
  home,
  projects,
  gallery,
  team,
  contactUs,
  news,
  blog,
];

export const routesMap = {
  home,
  aboutUs,
  projects,
  gallery,
  team,
  contactUs,
  news,
  blog,
  register,
};

/**
 * Normalizes a URL path by removing trailing slashes, hashes, and query parameters.
 */
export function normalizePath(path: string): string {
  if (!path) return "/";
  // Strip query string and hash if present
  const clean = path.split("?")[0].split("#")[0];
  const trimmed = clean.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

/**
 * Determines whether a given route is active based on the current pathname.
 * Handles root comparisons, trailing slashes, and nested sub-routes.
 */
export function isRouteActive(currentPath: string, routePath: string): boolean {
  // External links are never active navigation items
  if (routePath.startsWith("http://") || routePath.startsWith("https://")) {
    return false;
  }

  const current = normalizePath(currentPath);
  const target = normalizePath(routePath);

  if (target === "/") {
    return current === "/";
  }

  return current === target || current.startsWith(`${target}/`);
}
