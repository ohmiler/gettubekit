import type { MetadataRoute } from "next";
import { SITE_URL, TOOLS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-13");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: SITE_URL,
          th: `${SITE_URL}/th`,
        },
      },
    },
    {
      url: `${SITE_URL}/th`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: SITE_URL,
          th: `${SITE_URL}/th`,
        },
      },
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const enToolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${SITE_URL}${tool.href}`,
    lastModified,
    changeFrequency: "weekly",
    priority: tool.slug === "youtube-thumbnail-downloader" ? 0.95 : 0.85,
    alternates: {
      languages: {
        en: `${SITE_URL}${tool.href}`,
        th: `${SITE_URL}${tool.thHref}`,
      },
    },
  }));

  const thToolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${SITE_URL}${tool.thHref}`,
    lastModified,
    changeFrequency: "weekly",
    priority: tool.slug === "youtube-thumbnail-downloader" ? 0.9 : 0.8,
    alternates: {
      languages: {
        en: `${SITE_URL}${tool.href}`,
        th: `${SITE_URL}${tool.thHref}`,
      },
    },
  }));

  return [...staticRoutes, ...enToolRoutes, ...thToolRoutes];
}
