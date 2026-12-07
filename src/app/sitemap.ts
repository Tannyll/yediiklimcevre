import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { contentRepository } from "@/lib/repositories/content-repository";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/hakkimizda/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/hizmetlerimiz/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/projeler/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/mevzuat/`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/iletisim/`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = contentRepository
    .getServices()
    .map((service) => ({
      url: `${baseUrl}/hizmetlerimiz/${service.slug}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const articleRoutes: MetadataRoute.Sitemap = contentRepository
    .getArticles()
    .map((article) => ({
      url: `${baseUrl}/mevzuat/${article.slug}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
