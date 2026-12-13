"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  Download,
  Copy,
  Check,
  Search,
  Sparkles,
  ExternalLink,
  Layers,
  Eye,
  Palette,
  AlertCircle,
  Loader2,
  FolderArchive,
} from "lucide-react";
import {
  THUMBNAIL_VARIANTS,
  ThumbnailVariant,
  extractMultipleVideoIds,
  extractYouTubeVideoId,
  getDirectThumbnailUrl,
  getProxyThumbnailUrl,
} from "@/lib/youtube";
import { createZipBlob, ZipEntry } from "@/lib/zip";

type ImageFormat = "jpg" | "png" | "webp";

interface VideoMeta {
  title: string;
  authorName: string;
  authorUrl: string;
}

interface ThumbnailDownloaderProps {
  locale?: "en" | "th";
}

const COPY = {
  en: {
    singleTab: "Single Video",
    batchTab: "Batch URLs",
    placeholder:
      "Paste a YouTube URL (video, Shorts, youtu.be) or 11-char video ID...",
    batchPlaceholder:
      "Paste multiple YouTube URLs (one per line) to extract HD thumbnails in bulk...",
    button: "Get Thumbnails",
    trySample: "Try sample video",
    invalidError:
      "Please enter a valid YouTube video URL, Shorts link, or 11-character video ID.",
    formatLabel: "Download format:",
    copyUrl: "Copy URL",
    copied: "Copied!",
    download: "Download",
    previewTool: "Test in Feed Preview",
    paletteTool: "Extract Colors",
    unavailable: "Not uploaded by creator",
    batchHeading: "Batch HD Thumbnails",
    downloadBest: "Download HD",
    framesHeading: "Auto-Generated Video Frames",
    downloadAllZip: "Download All as ZIP",
    zipping: "Zipping",
    allSizes: "All sizes",
  },
  th: {
    singleTab: "คลิปเดียว",
    batchTab: "หลายลิงก์พร้อมกัน",
    placeholder: "วางลิงก์ YouTube (คลิปปกติ, Shorts, youtu.be) หรือ Video ID...",
    batchPlaceholder:
      "วางลิงก์ YouTube หลายๆ ลิงก์ (บรรทัดละ 1 ลิงก์) เพื่อดึงรูปปก HD พร้อมกัน...",
    button: "ดึงรูปปกคลิป",
    trySample: "ลองใช้คลิปตัวอย่าง",
    invalidError:
      "กรุณาวางลิงก์ YouTube ที่ถูกต้อง (เช่น youtube.com/watch?v=... หรือ youtu.be/...)",
    formatLabel: "รูปแบบไฟล์ที่ดาวน์โหลด:",
    copyUrl: "คัดลอกลิงก์รูป",
    copied: "คัดลอกแล้ว!",
    download: "ดาวน์โหลด",
    previewTool: "จำลองบนหน้าฟีด YouTube",
    paletteTool: "ดูชุดสีของปกนี้",
    unavailable: "คลิปนี้ไม่ได้อัปโหลดความละเอียดนี้",
    batchHeading: "รูปปก HD แบบหลายคลิปพร้อมกัน",
    downloadBest: "ดาวน์โหลด HD",
    framesHeading: "เฟรมอัตโนมัติจากในคลิป",
    downloadAllZip: "ดาวน์โหลดทั้งหมด (.ZIP)",
    zipping: "กำลังรวมไฟล์",
    allSizes: "ดูทุกขนาด",
  },
} as const;

const SAMPLE_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

export function ThumbnailDownloader({ locale = "en" }: ThumbnailDownloaderProps) {
  const t = COPY[locale];
  const [mode, setMode] = useState<"single" | "batch">("single");
  const [input, setInput] = useState("");
  const [batchInput, setBatchInput] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [batchIds, setBatchIds] = useState<string[]>([]);
  const [meta, setMeta] = useState<VideoMeta | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [format, setFormat] = useState<ImageFormat>("jpg");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [zipProgress, setZipProgress] = useState<string | null>(null);
  const [loadedSizes, setLoadedSizes] = useState<
    Record<string, { w: number; h: number; ok: boolean }>
  >({});

  const loadSingleVideo = useCallback(async (id: string) => {
    setVideoId(id);
    setBatchIds([]);
    setError(null);
    setLoadedSizes({});
    setMeta(null);
    setLoadingMeta(true);

    try {
      const res = await fetch(`/api/video-info?id=${encodeURIComponent(id)}`);
      if (res.ok) {
        const data = (await res.json()) as {
          title?: string;
          authorName?: string;
          authorUrl?: string;
        };
        setMeta({
          title: data.title || "",
          authorName: data.authorName || "",
          authorUrl: data.authorUrl || "",
        });
      }
    } catch {
      // Metadata is optional; thumbnails still work
    } finally {
      setLoadingMeta(false);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "single") {
      const id = extractYouTubeVideoId(input);
      if (!id) {
        setError(t.invalidError);
        return;
      }
      loadSingleVideo(id);
    } else {
      const ids = extractMultipleVideoIds(batchInput);
      if (ids.length === 0) {
        setError(t.invalidError);
        return;
      }
      setError(null);
      setVideoId(null);
      setBatchIds(ids.slice(0, 20));
    }
  };

  const handleSample = () => {
    setMode("single");
    setInput(SAMPLE_URL);
    const id = extractYouTubeVideoId(SAMPLE_URL);
    if (id) loadSingleVideo(id);
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownload = async (
    id: string,
    variant: ThumbnailVariant["key"],
    targetFormat: ImageFormat
  ) => {
    const key = `${id}-${variant}`;
    setDownloadingKey(key);

    try {
      if (targetFormat === "jpg") {
        const a = document.createElement("a");
        a.href = getProxyThumbnailUrl(id, variant, true);
        a.download = `gettubekit-${id}-${variant}.jpg`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }

      const proxyUrl = getProxyThumbnailUrl(id, variant, false);
      const response = await fetch(proxyUrl);
      if (!response.ok) throw new Error("Fetch failed");
      const blob = await response.blob();
      const bitmap = await createImageBitmap(blob);

      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas error");
      ctx.drawImage(bitmap, 0, 0);

      const mime = targetFormat === "png" ? "image/png" : "image/webp";
      const convertedBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, mime, 0.94)
      );
      if (!convertedBlob) throw new Error("Conversion failed");

      const objectUrl = URL.createObjectURL(convertedBlob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = `gettubekit-${id}-${variant}.${targetFormat}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 2000);
    } catch {
      window.open(getDirectThumbnailUrl(id, variant), "_blank", "noopener");
    } finally {
      setDownloadingKey(null);
    }
  };

  const fetchConvertedBytes = async (
    id: string,
    variant: ThumbnailVariant["key"],
    targetFormat: ImageFormat
  ): Promise<Uint8Array | null> => {
    const proxyUrl = getProxyThumbnailUrl(id, variant, false);
    const response = await fetch(proxyUrl);
    if (!response.ok) return null;
    const blob = await response.blob();

    if (targetFormat === "jpg") {
      const buf = await blob.arrayBuffer();
      return new Uint8Array(buf);
    }

    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(bitmap, 0, 0);

    const mime = targetFormat === "png" ? "image/png" : "image/webp";
    const convertedBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, mime, 0.94)
    );
    if (!convertedBlob) return null;
    return new Uint8Array(await convertedBlob.arrayBuffer());
  };

  const triggerZipDownload = (entries: ZipEntry[], filename: string) => {
    if (entries.length === 0) return;
    const zipBlob = createZipBlob(entries);
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
  };

  const handleDownloadSingleZip = async () => {
    if (!videoId || zipProgress) return;
    const availableVariants = mainVariants.filter((v) => {
      const info = loadedSizes[v.key];
      if (!info) return true;
      return info.ok && !(v.key === "maxresdefault" && info.w <= 120);
    });

    const entries: ZipEntry[] = [];
    try {
      for (let i = 0; i < availableVariants.length; i++) {
        const variant = availableVariants[i];
        setZipProgress(`${i + 1}/${availableVariants.length}`);
        try {
          const bytes = await fetchConvertedBytes(videoId, variant.key, format);
          if (bytes && bytes.length > 0) {
            entries.push({
              name: `gettubekit-${videoId}-${variant.key}.${format}`,
              data: bytes,
            });
          }
        } catch {
          // Skip unavailable variant
        }
      }
      triggerZipDownload(entries, `gettubekit-${videoId}-all-${format}.zip`);
    } finally {
      setZipProgress(null);
    }
  };

  const handleDownloadBatchZip = async () => {
    if (batchIds.length === 0 || zipProgress) return;
    const entries: ZipEntry[] = [];
    try {
      for (let i = 0; i < batchIds.length; i++) {
        const id = batchIds[i];
        setZipProgress(`${i + 1}/${batchIds.length}`);
        try {
          // Try maxresdefault first, fallback to hqdefault if unavailable
          let bytes = await fetchConvertedBytes(id, "maxresdefault", format);
          let usedVariant: ThumbnailVariant["key"] = "maxresdefault";
          if (!bytes || bytes.length < 2500) {
            bytes = await fetchConvertedBytes(id, "hqdefault", format);
            usedVariant = "hqdefault";
          }
          if (bytes && bytes.length > 0) {
            entries.push({
              name: `gettubekit-${id}-${usedVariant}.${format}`,
              data: bytes,
            });
          }
        } catch {
          // Skip failed video
        }
      }
      triggerZipDownload(
        entries,
        `gettubekit-batch-${entries.length}-${format}.zip`
      );
    } finally {
      setZipProgress(null);
    }
  };

  const mainVariants = THUMBNAIL_VARIANTS.filter((v) => !v.isFrame);
  const frameVariants = THUMBNAIL_VARIANTS.filter((v) => v.isFrame);

  return (
    <div className="w-full">
      {/* Input Card */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-zinc-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("single");
                setError(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                mode === "single"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              {t.singleTab}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("batch");
                setError(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                mode === "batch"
                  ? "bg-white text-slate-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {t.batchTab}
            </button>
          </div>

          <button
            type="button"
            onClick={handleSample}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 transition hover:text-rose-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t.trySample}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "single" ? (
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                aria-label="YouTube Video URL"
                className="h-12 flex-1 rounded-xl border border-zinc-300 bg-zinc-50/50 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-6 text-sm font-semibold text-white shadow-sm shadow-rose-600/20 transition hover:bg-rose-700 active:scale-[0.99]"
              >
                <Download className="h-4 w-4" />
                {t.button}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <textarea
                rows={4}
                value={batchInput}
                onChange={(e) => setBatchInput(e.target.value)}
                placeholder={t.batchPlaceholder}
                aria-label="Multiple YouTube Video URLs"
                className="w-full rounded-xl border border-zinc-300 bg-zinc-50/50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rose-600 px-6 text-sm font-semibold text-white shadow-sm shadow-rose-600/20 transition hover:bg-rose-700"
              >
                <Layers className="h-4 w-4" />
                {t.button}
              </button>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>

        {/* Format Switcher */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              {t.formatLabel}
            </span>
            <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5">
              {(["jpg", "png", "webp"] as ImageFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition ${
                    format === fmt
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-400">
            Supports YouTube, Shorts, Live &amp; youtu.be
          </p>
        </div>
      </div>

      {/* Single Video Results */}
      {videoId && (
        <div className="mt-8 space-y-6">
          {/* Video Metadata Bar + Cross-tool CTAs */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-slate-700">
                  ID: {videoId}
                </span>
                {loadingMeta && (
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Loader2 className="h-3 w-3 animate-spin" /> Loading info...
                  </span>
                )}
              </div>
              {meta?.title && (
                <h2 className="mt-1.5 truncate text-base font-bold text-slate-950">
                  {meta.title}
                </h2>
              )}
              {meta?.authorName && (
                <p className="mt-0.5 text-xs text-slate-500">
                  Channel: <span className="font-medium text-slate-700">{meta.authorName}</span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={Boolean(zipProgress)}
                onClick={handleDownloadSingleZip}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {zipProgress ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    {t.zipping} ({zipProgress})
                  </>
                ) : (
                  <>
                    <FolderArchive className="h-3.5 w-3.5" />
                    {t.downloadAllZip}
                  </>
                )}
              </button>
              <Link
                href={`${locale === "th" ? "/th" : ""}/youtube-thumbnail-preview?v=${videoId}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
              >
                <Eye className="h-3.5 w-3.5" />
                {t.previewTool}
              </Link>
              <Link
                href={`${locale === "th" ? "/th" : ""}/youtube-thumbnail-palette?v=${videoId}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
              >
                <Palette className="h-3.5 w-3.5" />
                {t.paletteTool}
              </Link>
            </div>
          </div>

          {/* Main Variants Grid */}
          <div className="grid gap-5 md:grid-cols-2">
            {mainVariants.map((variant, idx) => {
              const directUrl = getDirectThumbnailUrl(videoId, variant.key);
              const proxyUrl = getProxyThumbnailUrl(videoId, variant.key, false);
              const sizeInfo = loadedSizes[variant.key];
              const isUnavailable =
                sizeInfo &&
                (!sizeInfo.ok ||
                  (variant.key === "maxresdefault" && sizeInfo.w <= 120));
              const isFeatured = idx === 0;
              const downloadKey = `${videoId}-${variant.key}`;

              return (
                <article
                  key={variant.key}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-xs transition ${
                    isFeatured
                      ? "border-rose-200 md:col-span-2"
                      : "border-zinc-200"
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={proxyUrl}
                      alt={`${meta?.title || videoId} — ${variant.label} YouTube thumbnail`}
                      loading={isFeatured ? "eager" : "lazy"}
                      onLoad={(e) => {
                        const img = e.currentTarget;
                        setLoadedSizes((prev) => ({
                          ...prev,
                          [variant.key]: {
                            w: img.naturalWidth,
                            h: img.naturalHeight,
                            ok: true,
                          },
                        }));
                      }}
                      onError={() => {
                        setLoadedSizes((prev) => ({
                          ...prev,
                          [variant.key]: { w: 0, h: 0, ok: false },
                        }));
                      }}
                      className={`h-full w-full object-contain ${
                        isUnavailable ? "opacity-30 grayscale" : ""
                      }`}
                    />
                    {variant.badge && !isUnavailable && (
                      <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                        {variant.badge}
                      </span>
                    )}
                    {isUnavailable && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/75 p-4 text-center">
                        <span className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-xs">
                          {t.unavailable}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {variant.label}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-slate-500">
                        {sizeInfo?.ok && sizeInfo.w > 0
                          ? `${sizeInfo.w} × ${sizeInfo.h} px`
                          : variant.resolution}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={Boolean(isUnavailable) || downloadingKey === downloadKey}
                        onClick={() =>
                          handleDownload(videoId, variant.key, format)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {downloadingKey === downloadKey ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Download className="h-3.5 w-3.5" />
                        )}
                        {t.download} {format.toUpperCase()}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(directUrl, variant.key)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-zinc-50"
                      >
                        {copiedKey === variant.key ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-700">{t.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{t.copyUrl}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={directUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 text-slate-500 transition hover:bg-zinc-50 hover:text-slate-900"
                        title="Open direct image"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Auto-generated frames */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">
              {t.framesHeading}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {frameVariants.map((frame) => (
                <div
                  key={frame.key}
                  className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getProxyThumbnailUrl(videoId, frame.key, false)}
                    alt={`${videoId} ${frame.label}`}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="flex items-center justify-between p-2.5">
                    <span className="text-xs font-medium text-slate-700">
                      {frame.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownload(videoId, frame.key, format)}
                      className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-xs ring-1 ring-zinc-200 hover:bg-rose-600 hover:text-white hover:ring-rose-600"
                    >
                      {format.toUpperCase()}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Batch Results */}
      {batchIds.length > 0 && (
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-950">
              {t.batchHeading} ({batchIds.length})
            </h2>
            <button
              type="button"
              disabled={Boolean(zipProgress)}
              onClick={handleDownloadBatchZip}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {zipProgress ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t.zipping} ({zipProgress})
                </>
              ) : (
                <>
                  <FolderArchive className="h-4 w-4" />
                  {t.downloadAllZip} ({format.toUpperCase()})
                </>
              )}
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {batchIds.map((id) => (
              <div
                key={id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getProxyThumbnailUrl(id, "hqdefault", false)}
                  alt={`YouTube thumbnail ${id}`}
                  loading="lazy"
                  className="aspect-video w-full object-cover bg-zinc-100"
                />
                <div className="flex items-center justify-between gap-2 p-3">
                  <span className="font-mono text-xs text-slate-600">{id}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDownload(id, "maxresdefault", format)}
                      className="rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-600"
                    >
                      {t.downloadBest}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("single");
                        setInput(`https://www.youtube.com/watch?v=${id}`);
                        loadSingleVideo(id);
                      }}
                      className="rounded-lg border border-zinc-200 px-2 py-1.5 text-xs font-medium text-slate-600 hover:bg-zinc-50"
                    >
                      {t.allSizes}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
