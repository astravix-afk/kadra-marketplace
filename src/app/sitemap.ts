import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { TEMPLATES } from "@/data/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${BRAND_CONFIG.domain}`;
  return [
    { url: base, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/marketplace`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pro`, changeFrequency: "weekly", priority: 0.9 },
    ...TEMPLATES.map((t) => ({
      url: `${base}/templates/${t.slug}`,
      lastModified: t.publishedAt,
      changeFrequency: "monthly" as const,
      priority: t.featured ? 0.85 : 0.7,
    })),
  ];
}
