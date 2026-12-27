import type { MetadataRoute } from "next";
import { articles } from "@/content/labs";
import { hasProjects, projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...(hasProjects ? ["/work"] : []), ...projects.map((p) => `/work/${p.slug}`), "/services", "/about", "/contact", "/privacy", "/terms", ...(articles.length ? ["/labs"] : [])];
  return paths.map((path) => ({ url: `${site.url}${path}/` }));
}
