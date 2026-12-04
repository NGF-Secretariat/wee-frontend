import type { MetadataRoute } from "next";
import { SEO_ROUTES, SITE_URL } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(SEO_ROUTES).map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "/dashboard" ? 1 : 0.8,
  }));
}
