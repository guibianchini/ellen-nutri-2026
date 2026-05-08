import type { MetadataRoute } from "next";
import { config } from "@/lib/config";

export const dynamic = "force-static";

const SITE_URL = config.urls.site.replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
