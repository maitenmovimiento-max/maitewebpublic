import type { MetadataRoute } from "next";
import { listPublishedGuides } from "@/lib/guides";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://maitenmovimiento.cl";
  const articles = await listPublishedGuides();
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: .8 },
    ...articles.map((article) => ({ url: `${base}/blog/${article.slug}`, lastModified: article.updatedAt, changeFrequency: "monthly" as const, priority: .7 })),
  ];
}
