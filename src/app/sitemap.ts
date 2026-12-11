import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/contact"].map((path) => ({ url: `${SITE.url}${path}` }));
  const studies = PROJECTS.map((p) => ({ url: `${SITE.url}/work/${p.slug}` }));
  return [...pages, ...studies];
}
