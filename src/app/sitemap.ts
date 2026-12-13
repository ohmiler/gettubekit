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
      url: `${SITE_URL}/th/youtube-thumbnail-downloader`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/youtube-thumbnail-downloader`,
          th: `${SITE_URL}/th/youtube-thumbnail-downloader`,
        },
      },
    },
  ];

  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${SITE_URL}${tool.href}`,
    lastModified,
    changeFrequency: "weekly",
    priority: tool.slug === "youtube-thumbnail-downloader" ? 0.95 : 0.85,
    ...(tool.slug === "youtube-thumbnail-downloader"
      ? {
          alternates: {
            languages: {
              en: `${SITE_URL}/youtube-thumbnail-downloader`,
              th: `${SITE_URL}/th/youtube-thumbnail-downloader`,
            },
          },
        }
      : {}),
  }));

  return [...staticRoutes, ...toolRoutes];
}
