"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Upload, Search, Copy, Check, Sparkles } from "lucide-react";
import { extractYouTubeVideoId, getProxyThumbnailUrl } from "@/lib/youtube";

interface Swatch {
  hex: string;
  rgb: [number, number, number];
  percentage: number;
  lightText: boolean;
}

interface ColorPaletteAnalyzerProps {
  locale?: "en" | "th";
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
      .toUpperCase()
  );
}

function colorDistance(
  a: [number, number, number],
  b: [number, number, number]
) {
  return Math.sqrt(
    (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2
  );
}

function shouldUseLightText(r: number, g: number, b: number): boolean {
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.56;
}

function extractPaletteFromImage(img: HTMLImageElement): Swatch[] {
  const canvas = document.createElement("canvas");
  const w = 120;
  const h = 68;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];

  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  const buckets = new Map<
    string,
    { count: number; r: number; g: number; b: number }
  >();
  let totalPixels = 0;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 128) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const qr = Math.round(r / 24) * 24;
    const qg = Math.round(g / 24) * 24;
    const qb = Math.round(b / 24) * 24;
    const key = `${qr},${qg},${qb}`;

    const existing = buckets.get(key);
    if (existing) {
      existing.count += 1;
      existing.r += r;
      existing.g += g;
      existing.b += b;
    } else {
      buckets.set(key, { count: 1, r, g, b });
    }
    totalPixels += 1;
  }

  const sorted = Array.from(buckets.values()).sort((a, b) => b.count - a.count);
  const picked: Swatch[] = [];

  for (const bucket of sorted) {
    const avg: [number, number, number] = [
      Math.round(bucket.r / bucket.count),
      Math.round(bucket.g / bucket.count),
      Math.round(bucket.b / bucket.count),
    ];

    if (picked.some((p) => colorDistance(p.rgb, avg) < 52)) {
      continue;
    }

    picked.push({
      hex: rgbToHex(avg[0], avg[1], avg[2]),
      rgb: avg,
      percentage: Math.max(1, Math.round((bucket.count / totalPixels) * 100)),
      lightText: shouldUseLightText(avg[0], avg[1], avg[2]),
    });

    if (picked.length >= 6) break;
  }

  return picked;
}

export function ColorPaletteAnalyzer({
  locale = "en",
}: ColorPaletteAnalyzerProps) {
  const isThai = locale === "th";
  const searchParams = useSearchParams();
  const initialId = extractYouTubeVideoId(searchParams.get("v") || "");

  const [urlInput, setUrlInput] = useState(
    initialId ? `https://www.youtube.com/watch?v=${initialId}` : ""
  );
  const [imageSrc, setImageSrc] = useState<string | null>(
    initialId ? getProxyThumbnailUrl(initialId, "hqdefault", false) : null
  );
  const [swatches, setSwatches] = useState<Swatch[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadPalette = useCallback(
    (src: string) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const result = extractPaletteFromImage(img);
          setSwatches(result);
          setError(null);
        } catch {
          setError(
            isThai
              ? "ไม่สามารถวิเคราะห์พิกเซลของรูปภาพนี้ได้"
              : "Could not analyze image pixels."
          );
        }
      };
      img.onerror = () => {
        setError(
          isThai
            ? "ไม่สามารถโหลดรูปปกของวิดีโอนี้ได้"
            : "Could not load thumbnail for this video."
        );
      };
      img.src = src;
    },
    [isThai]
  );

  useEffect(() => {
    if (!imageSrc) return;
    loadPalette(imageSrc);
  }, [imageSrc, loadPalette]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeVideoId(urlInput);
    if (!id) {
      setError(
        isThai
          ? "กรุณาวางลิงก์ YouTube หรือรหัสวิดีโอ 11 หลักให้ถูกต้อง"
          : "Please paste a valid YouTube video URL or 11-character ID."
      );
      return;
    }
    setError(null);
    setImageSrc(getProxyThumbnailUrl(id, "hqdefault", false));
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setError(null);
        setImageSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      // ignore
    }
  };

  const cssVariables = swatches
    .map((s, idx) => `--thumb-color-${idx + 1}: ${s.hex};`)
    .join("\n");

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2.5 sm:flex-row"
        >
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder={
              isThai
                ? "วางลิงก์คลิป YouTube เพื่อดูชุดสีเด่นจากปกคลิป..."
                : "Paste a YouTube video URL to extract its color palette..."
            }
            className="h-11 flex-1 rounded-xl border border-zinc-300 bg-zinc-50 px-4 text-sm text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 text-sm font-semibold text-white hover:bg-rose-700"
          >
            <Search className="h-4 w-4" />
            {isThai ? "วิเคราะห์ชุดสี" : "Analyze Colors"}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-zinc-100">
            <Upload className="h-3.5 w-3.5" />
            {isThai ? "อัปโหลดรูปปกจากเครื่อง" : "Upload Local Thumbnail"}
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              const sample = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
              setUrlInput(sample);
              setError(null);
              setImageSrc(
                getProxyThumbnailUrl("dQw4w9WgXcQ", "hqdefault", false)
              );
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 hover:text-rose-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {isThai ? "ลองใช้ปกคลิปตัวอย่าง" : "Try sample thumbnail"}
          </button>
        </div>

        {error && (
          <p className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}
      </div>

      {imageSrc && swatches.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={
                isThai
                  ? "รูปปกคลิป YouTube ที่นำมาวิเคราะห์สี"
                  : "Analyzed YouTube thumbnail"
              }
              className="aspect-video w-full rounded-xl object-cover"
            />

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                {isThai ? "โค้ดตัวแปรสี CSS" : "CSS Palette Variables"}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(cssVariables, "css")}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-zinc-50"
              >
                {copied === "css" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />{" "}
                    {isThai ? "คัดลอกแล้ว" : "Copied"}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />{" "}
                    {isThai ? "คัดลอก CSS" : "Copy CSS"}
                  </>
                )}
              </button>
            </div>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-200">
              {cssVariables}
            </pre>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-3">
            {swatches.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopy(swatch.hex, swatch.hex)}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-xs transition hover:border-slate-400"
              >
                <div
                  className="flex h-24 w-full items-end justify-between p-3"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold ${
                      swatch.lightText
                        ? "bg-black/25 text-white"
                        : "bg-white/70 text-slate-950"
                    }`}
                  >
                    {swatch.hex}
                  </span>
                  <span
                    className={`text-[11px] font-semibold ${
                      swatch.lightText ? "text-white/90" : "text-slate-900/80"
                    }`}
                  >
                    {copied === swatch.hex
                      ? isThai
                        ? "คัดลอกแล้ว!"
                        : "Copied!"
                      : isThai
                        ? "คลิกเพื่อคัดลอก"
                        : "Click to copy"}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5 text-xs text-slate-600">
                  <span className="font-mono">
                    rgb({swatch.rgb.join(", ")})
                  </span>
                  <span className="font-semibold text-slate-800">
                    ~{swatch.percentage}%
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
