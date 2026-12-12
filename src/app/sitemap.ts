import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.canonicalBaseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
