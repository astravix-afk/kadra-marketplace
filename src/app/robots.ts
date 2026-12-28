import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/downloads/"],
    },
    sitemap: `https://${BRAND_CONFIG.domain}/sitemap.xml`,
  };
}
