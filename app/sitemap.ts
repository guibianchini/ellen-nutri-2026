import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

export const dynamic = "force-static";

const SITE_URL = config.urls.site.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-05-04"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
