import type { MetadataRoute } from "next";
import { config } from "@/data/config";
import { projectHref, projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...projects.map(projectHref)].map((path) => ({ url: `${config.site}${path}` }));
}
