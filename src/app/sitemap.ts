import type { MetadataRoute } from "next";
import { readDbCached as readDb } from "@/lib/db";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/divisions`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/promotions`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/careers`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  try {
    const db = await readDb();

    const divisionRoutes: MetadataRoute.Sitemap = db.categories.map((cat) => ({
      url: `${SITE_URL}/divisions/${cat.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const productRoutes: MetadataRoute.Sitemap = db.products
      .filter((p) => p.active)
      .map((product) => ({
        url: `${SITE_URL}/products/${product.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      }));

    return [...staticRoutes, ...divisionRoutes, ...productRoutes];
  } catch {
    return staticRoutes;
  }
}
