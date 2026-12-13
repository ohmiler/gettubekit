export interface ThumbnailVariant {
  key:
    | "maxresdefault"
    | "sddefault"
    | "hqdefault"
    | "mqdefault"
    | "default"
    | "1"
    | "2"
    | "3";
  label: string;
  resolution: string;
  width: number;
  height: number;
  badge?: string;
  isFrame?: boolean;
}

export const THUMBNAIL_VARIANTS: ThumbnailVariant[] = [
  {
    key: "maxresdefault",
    label: "Max Resolution (HD / 1080p)",
    resolution: "1280 × 720",
    width: 1280,
    height: 720,
    badge: "Best Quality",
  },
  {
    key: "sddefault",
    label: "Standard Definition (SD)",
    resolution: "640 × 480",
    width: 640,
    height: 480,
  },
  {
    key: "hqdefault",
    label: "High Quality (HQ)",
    resolution: "480 × 360",
    width: 480,
    height: 360,
  },
  {
    key: "mqdefault",
    label: "Medium Quality (MQ)",
    resolution: "320 × 180",
    width: 320,
    height: 180,
  },
  {
    key: "default",
    label: "Default Thumbnail",
    resolution: "120 × 90",
    width: 120,
    height: 90,
  },
  {
    key: "1",
    label: "Auto Frame #1 (Start)",
    resolution: "120 × 90",
    width: 120,
    height: 90,
    isFrame: true,
  },
  {
    key: "2",
    label: "Auto Frame #2 (Middle)",
    resolution: "120 × 90",
    width: 120,
    height: 90,
    isFrame: true,
  },
  {
    key: "3",
    label: "Auto Frame #3 (End)",
    resolution: "120 × 90",
    width: 120,
    height: 90,
    isFrame: true,
  },
];

export const ALLOWED_VARIANT_KEYS = new Set<string>(
  THUMBNAIL_VARIANTS.map((v) => v.key)
);

const VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export function isValidYouTubeId(id: string): boolean {
  return VIDEO_ID_REGEX.test(id);
}

/**
 * Extracts an 11-character YouTube video ID from any standard YouTube URL
 * (watch, youtu.be, shorts, embed, live, mobile, nocookie) or bare ID.
 */
export function extractYouTubeVideoId(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;

  if (VIDEO_ID_REGEX.test(input)) {
    return input;
  }

  let candidateUrl = input;
  if (!/^https?:\/\//i.test(candidateUrl)) {
    candidateUrl = `https://${candidateUrl}`;
  }

  try {
    const parsed = new URL(candidateUrl);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
      return VIDEO_ID_REGEX.test(id) ? id : null;
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const vParam = parsed.searchParams.get("v");
      if (vParam && VIDEO_ID_REGEX.test(vParam)) {
        return vParam;
      }

      const parts = parsed.pathname.split("/").filter(Boolean);
      if (
        parts.length >= 2 &&
        ["shorts", "embed", "live", "v", "e"].includes(parts[0])
      ) {
        const id = parts[1];
        return VIDEO_ID_REGEX.test(id) ? id : null;
      }
    }
  } catch {
    // Fall back to regex extraction below
  }

  const fallbackMatch = input.match(
    /(?:v=|\/shorts\/|\/embed\/|\/live\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return fallbackMatch ? fallbackMatch[1] : null;
}

export function extractMultipleVideoIds(rawText: string): string[] {
  const tokens = rawText
    .split(/[\n,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const seen = new Set<string>();
  const ids: string[] = [];

  for (const token of tokens) {
    const id = extractYouTubeVideoId(token);
    if (id && !seen.has(id)) {
      seen.add(id);
      ids.push(id);
    }
  }
  return ids;
}

export function getDirectThumbnailUrl(
  videoId: string,
  variant: ThumbnailVariant["key"]
): string {
  return `https://i.ytimg.com/vi/${videoId}/${variant}.jpg`;
}

export function getProxyThumbnailUrl(
  videoId: string,
  variant: ThumbnailVariant["key"],
  download = false
): string {
  const params = new URLSearchParams({ id: videoId, variant });
  if (download) params.set("download", "1");
  return `/api/thumbnail?${params.toString()}`;
}
