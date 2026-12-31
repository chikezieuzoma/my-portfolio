import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
