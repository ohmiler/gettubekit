export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://gettubekit.com";

export const SITE_NAME = "GetTubeKit";

export interface ToolItem {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  description: string;
  badge: string;
  keywords: string[];
}

export const TOOLS: ToolItem[] = [
  {
    slug: "youtube-thumbnail-downloader",
    href: "/youtube-thumbnail-downloader",
    name: "YouTube Thumbnail Downloader",
    shortName: "Thumbnail Downloader",
    description:
      "Download HD, 4K MaxRes, SD, and Shorts thumbnails in JPG, PNG, or WebP. Supports batch URLs and live resolution checks.",
    badge: "Most Popular",
    keywords: [
      "youtube thumbnail downloader",
      "download youtube thumbnail hd",
      "youtube shorts thumbnail",
      "get youtube thumbnail",
    ],
  },
  {
    slug: "youtube-thumbnail-preview",
    href: "/youtube-thumbnail-preview",
    name: "YouTube Thumbnail Previewer",
    shortName: "Thumbnail Preview",
    description:
      "Test your thumbnail and title on realistic Desktop, Mobile, and Dark Mode YouTube feeds alongside competing videos.",
    badge: "Creator Favorite",
    keywords: [
      "youtube thumbnail preview",
      "youtube thumbnail tester",
      "test youtube thumbnail ctr",
      "youtube feed simulator",
    ],
  },
  {
    slug: "youtube-thumbnail-palette",
    href: "/youtube-thumbnail-palette",
    name: "Thumbnail Color Palette Analyzer",
    shortName: "Color Palette",
    description:
      "Extract dominant HEX and RGB color palettes from any YouTube thumbnail or custom cover image in one click.",
    badge: "Design",
    keywords: [
      "youtube thumbnail color palette",
      "extract colors from youtube thumbnail",
      "thumbnail color analyzer",
    ],
  },
  {
    slug: "youtube-timestamp-link-generator",
    href: "/youtube-timestamp-link-generator",
    name: "YouTube Timestamp & Embed Generator",
    shortName: "Timestamp & Embed",
    description:
      "Create exact start-time share links, clean youtu.be short URLs, responsive HTML embeds, and chapter timestamps.",
    badge: "Utility",
    keywords: [
      "youtube timestamp link generator",
      "youtube start time url",
      "youtube responsive embed generator",
    ],
  },
];
