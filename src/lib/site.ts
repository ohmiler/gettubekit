export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://gettubekit.com";

export const SITE_NAME = "GetTubeKit";

export interface ToolItem {
  slug: string;
  href: string;
  thHref: string;
  name: string;
  thName: string;
  shortName: string;
  thShortName: string;
  description: string;
  badge: string;
  keywords: string[];
}

export const TOOLS: ToolItem[] = [
  {
    slug: "youtube-thumbnail-downloader",
    href: "/youtube-thumbnail-downloader",
    thHref: "/th/youtube-thumbnail-downloader",
    name: "YouTube Thumbnail Downloader",
    thName: "ดาวน์โหลดปกคลิป YouTube",
    shortName: "Thumbnail Downloader",
    thShortName: "โหลดปกคลิป",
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
    thHref: "/th/youtube-thumbnail-preview",
    name: "YouTube Thumbnail Previewer",
    thName: "จำลองหน้าฟีด YouTube",
    shortName: "Thumbnail Preview",
    thShortName: "พรีวิวปกคลิป",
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
    thHref: "/th/youtube-thumbnail-palette",
    name: "Thumbnail Color Palette Analyzer",
    thName: "ดูชุดสีจากปกคลิป YouTube",
    shortName: "Color Palette",
    thShortName: "ชุดสีปกคลิป",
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
    thHref: "/th/youtube-timestamp-link-generator",
    name: "YouTube Timestamp & Embed Generator",
    thName: "สร้างลิงก์ระบุเวลา & โค้ดฝัง YouTube",
    shortName: "Timestamp & Embed",
    thShortName: "ลิงก์ระบุเวลา",
    description:
      "Create exact start-time share links, clean youtu.be short URLs, responsive HTML embeds, and chapter timestamps.",
    badge: "Utility",
    keywords: [
      "youtube timestamp link generator",
      "youtube start time url",
      "youtube responsive embed generator",
    ],
  },
  {
    slug: "youtube-banner-preview",
    href: "/youtube-banner-preview",
    thHref: "/th/youtube-banner-preview",
    name: "YouTube Banner Safe-Zone Previewer",
    thName: "เช็กกรอบปกช่อง YouTube (Safe Zone)",
    shortName: "Banner Preview",
    thShortName: "เช็กปกช่อง",
    description:
      "Preview your 2560×1440 YouTube channel banner across TV, Desktop, Tablet, and Mobile safe zones, plus download a free PNG template.",
    badge: "New",
    keywords: [
      "youtube banner safe zone",
      "youtube channel art previewer",
      "youtube banner size 2560x1440",
      "youtube banner template png",
    ],
  },
];
