import type { MetadataRoute } from "next";
import { projects, siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/projects", "/contact", "/privacy-policy", "/terms-and-conditions"];

  return staticRoutes
    .map((route) => ({
      url: `${siteConfig.url}${route || "/"}`,
      lastModified: new Date("2026-07-29"),
      changeFrequency: "monthly",
      priority: route ? 0.8 : 1,
    }))
    .concat(
      projects.map((project) => ({
        url: `${siteConfig.url}/projects/${project.slug}`,
        lastModified: new Date("2026-07-29"),
        changeFrequency: "monthly",
        priority: 0.7,
      })),
    );
}
