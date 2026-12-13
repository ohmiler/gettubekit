"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Upload,
  Monitor,
  Smartphone,
  ListVideo,
  Sun,
  Moon,
  Shuffle,
  Search,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { extractYouTubeVideoId, getProxyThumbnailUrl } from "@/lib/youtube";

type LayoutMode = "desktop" | "mobile" | "sidebar";

interface ThumbnailPreviewerProps {
  locale?: "en" | "th";
}

interface FeedCard {
  id: string;
  title: string;
  channel: string;
  views: string;
  timeAgo: string;
  duration: string;
  thumb: string;
  avatarBg: string;
  isUser?: boolean;
}

const COMPETITOR_CARDS: FeedCard[] = [
  {
    id: "comp-1",
    title: "I Tested 7 Camera Setups Under $500 — Honest Results",
    channel: "Creator Studio Lab",
    views: "248K views",
    timeAgo: "2 days ago",
    duration: "14:22",
    thumb:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g1)"/><circle cx="960" cy="360" r="220" fill="#38bdf8" opacity="0.22"/><text x="90" y="310" fill="#f8fafc" font-family="Arial,sans-serif" font-size="94" font-weight="900">UNDER $500</text><text x="90" y="420" fill="#38bdf8" font-family="Arial,sans-serif" font-size="78" font-weight="800">7 CAMERAS TESTED</text></svg>`
      ),
    avatarBg: "bg-sky-600",
  },
  {
    id: "comp-2",
    title: "Why 90% of New Channels Quit Before 1,000 Subscribers",
    channel: "Growth Blueprint",
    views: "1.1M views",
    timeAgo: "3 weeks ago",
    duration: "11:05",
    thumb:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#18181b"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g2)"/><rect x="820" y="130" width="350" height="460" rx="28" fill="#ef4444" opacity="0.25"/><text x="90" y="310" fill="#fef08a" font-family="Arial,sans-serif" font-size="112" font-weight="900">90% QUIT</text><text x="90" y="420" fill="#ffffff" font-family="Arial,sans-serif" font-size="68" font-weight="700">DON'T MAKE THIS MISTAKE</text></svg>`
      ),
    avatarBg: "bg-amber-600",
  },
];

const DEFAULT_THUMB =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><linearGradient id="gu" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e11d48"/><stop offset="100%" stop-color="#4c0519"/></linearGradient></defs><rect width="1280" height="720" fill="url(#gu)"/><text x="90" y="325" fill="#ffffff" font-family="Arial,sans-serif" font-size="96" font-weight="900">YOUR THUMBNAIL</text><text x="90" y="430" fill="#fda4af" font-family="Arial,sans-serif" font-size="56" font-weight="700">Upload an image or paste a YouTube URL</text></svg>`
  );

export function ThumbnailPreviewer({ locale = "en" }: ThumbnailPreviewerProps) {
  const isThai = locale === "th";
  const searchParams = useSearchParams();
  const initialId = extractYouTubeVideoId(searchParams.get("v") || "");

  const [urlInput, setUrlInput] = useState(
    initialId ? `https://www.youtube.com/watch?v=${initialId}` : ""
  );
  const [thumbSrc, setThumbSrc] = useState<string>(
    initialId
      ? getProxyThumbnailUrl(initialId, "maxresdefault", false)
      : DEFAULT_THUMB
  );
  const [title, setTitle] = useState(
    isThai
      ? "วิธีเพิ่มยอดคลิกปกคลิป YouTube เป็น 2 เท่าใน 7 วัน (วิเคราะห์จากเคสจริง)"
      : "How I Doubled My YouTube CTR in 7 Days (Real Breakdown)"
  );
  const [channel, setChannel] = useState(
    isThai ? "ช่องของคุณ" : "Your Channel"
  );
  const [views, setViews] = useState(
    isThai ? "การดู 4.2 หมื่น ครั้ง" : "42K views"
  );
  const timeAgo = isThai ? "5 ชั่วโมงที่แล้ว" : "5 hours ago";
  const [duration, setDuration] = useState("12:48");
  const [layout, setLayout] = useState<LayoutMode>("desktop");
  const [darkMode, setDarkMode] = useState(false);
  const [slotIndex, setSlotIndex] = useState(0);

  const fetchVideoMetadata = useCallback(async (id: string) => {
    try {
      const res = await fetch(`/api/video-info?id=${encodeURIComponent(id)}`);
      if (res.ok) {
        const data = (await res.json()) as {
          title?: string;
          authorName?: string;
        };
        if (data.title) setTitle(data.title);
        if (data.authorName) setChannel(data.authorName);
      }
    } catch {
      // Keep editable fields
    }
  }, []);

  useEffect(() => {
    if (!initialId) return;
    let cancelled = false;
    fetch(`/api/video-info?id=${encodeURIComponent(initialId)}`)
      .then(
        (res) =>
          (res.ok ? res.json() : null) as Promise<{
            title?: string;
            authorName?: string;
          } | null>
      )
      .then((data) => {
        if (cancelled || !data) return;
        if (data.title) setTitle(data.title);
        if (data.authorName) setChannel(data.authorName);
      })
      .catch(() => {
        // Keep editable fields
      });
    return () => {
      cancelled = true;
    };
  }, [initialId]);

  const handleLoadUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeVideoId(urlInput);
    if (id) {
      setThumbSrc(getProxyThumbnailUrl(id, "maxresdefault", false));
      fetchVideoMetadata(id);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setThumbSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const userCard: FeedCard = {
    id: "user",
    title: title || (isThai ? "ยังไม่ได้ตั้งชื่อคลิป" : "Untitled Video"),
    channel: channel || (isThai ? "ช่องของคุณ" : "Your Channel"),
    views,
    timeAgo,
    duration,
    thumb: thumbSrc,
    avatarBg: "bg-rose-600",
    isUser: true,
  };

  const feedCards = [...COMPETITOR_CARDS];
  feedCards.splice(slotIndex, 0, userCard);

  const titleLength = title.trim().length;
  const titleWarning = titleLength > 60;

  return (
    <div className="space-y-6">
      {/* Controls Panel */}
      <div className="grid gap-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700">
              <Upload className="h-4 w-4" />
              <span>
                {isThai ? "อัปโหลดรูปปกคลิป" : "Upload Thumbnail Image"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            <span className="text-xs text-slate-400">
              {isThai
                ? "PNG, JPG, WebP (ประมวลผลในเครื่อง ไม่ส่งไฟล์ขึ้นเซิร์ฟเวอร์)"
                : "PNG, JPG, WebP (stays in your browser)"}
            </span>
          </div>

          <form onSubmit={handleLoadUrl} className="flex gap-2">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={
                isThai
                  ? "หรือวางลิงก์คลิป YouTube เพื่อดึงปกและชื่อคลิปมาทดสอบ..."
                  : "Or paste a YouTube URL to load live thumbnail..."
              }
              className="h-10 flex-1 rounded-xl border border-zinc-300 bg-zinc-50 px-3 text-xs text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Search className="h-3.5 w-3.5" />
              {isThai ? "ดึงข้อมูล" : "Load"}
            </button>
          </form>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                {isThai ? "ชื่อคลิปวิดีโอ" : "Video Title"}
              </label>
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                  titleWarning ? "text-amber-600" : "text-emerald-600"
                }`}
              >
                {titleWarning ? (
                  <AlertTriangle className="h-3 w-3" />
                ) : (
                  <CheckCircle2 className="h-3 w-3" />
                )}
                {titleLength}{" "}
                {isThai
                  ? `ตัวอักษร ${titleWarning ? "(อาจโดนตัดบนมือถือ)" : "(กำลังดี)"}`
                  : `chars ${titleWarning ? "(may truncate on mobile)" : "(ideal)"}`}
              </span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-300 px-3 text-xs text-slate-900 focus:border-rose-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] font-medium text-slate-500">
                {isThai ? "ชื่อช่อง" : "Channel"}
              </label>
              <input
                type="text"
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-zinc-300 px-2.5 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-500">
                {isThai ? "ยอดวิว" : "Views"}
              </label>
              <input
                type="text"
                value={views}
                onChange={(e) => setViews(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-zinc-300 px-2.5 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-500">
                {isThai ? "ความยาวคลิป" : "Duration"}
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-zinc-300 px-2.5 text-xs text-slate-900"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1">
          {[
            {
              id: "desktop",
              label: isThai ? "หน้าฟีดคอมพิวเตอร์" : "Desktop Feed",
              icon: Monitor,
            },
            {
              id: "mobile",
              label: isThai ? "หน้าฟีดมือถือ" : "Mobile Feed",
              icon: Smartphone,
            },
            {
              id: "sidebar",
              label: isThai ? "แถบคลิปแนะนำ" : "Suggested Sidebar",
              icon: ListVideo,
            },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setLayout(id as LayoutMode)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                layout === id
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSlotIndex((prev) => (prev + 1) % 3)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-zinc-50"
          >
            <Shuffle className="h-3.5 w-3.5" />
            {isThai ? "สลับตำแหน่ง" : "Shuffle Position"}
          </button>

          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-zinc-50"
          >
            {darkMode ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                {isThai ? "โหมดสว่าง" : "Light Mode"}
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-600" />
                {isThai ? "โหมดมืด" : "Dark Mode"}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div
        className={`rounded-3xl border p-5 transition-colors sm:p-7 ${
          darkMode
            ? "border-zinc-800 bg-[#0f0f0f] text-white"
            : "border-zinc-200 bg-white text-[#0f0f0f]"
        }`}
      >
        {layout === "desktop" && (
          <div className="grid gap-5 md:grid-cols-3">
            {feedCards.map((card) => (
              <div key={card.id} className="group">
                <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.thumb}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    {card.duration}
                  </span>
                  {card.isUser && (
                    <span className="absolute left-2 top-2 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow">
                      {isThai ? "คลิปของคุณ" : "Your Video"}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${card.avatarBg}`}
                  >
                    {card.channel.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-sm font-semibold leading-snug">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs ${
                        darkMode ? "text-zinc-400" : "text-zinc-600"
                      }`}
                    >
                      {card.channel}
                    </p>
                    <p
                      className={`text-xs ${
                        darkMode ? "text-zinc-400" : "text-zinc-600"
                      }`}
                    >
                      {card.views} • {card.timeAgo}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {layout === "mobile" && (
          <div className="mx-auto max-w-[390px] space-y-6 rounded-3xl border border-zinc-500/20 p-3">
            {feedCards.slice(0, 2).map((card) => (
              <div key={card.id}>
                <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.thumb}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    {card.duration}
                  </span>
                </div>
                <div className="mt-2.5 flex gap-2.5 px-1">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${card.avatarBg}`}
                  >
                    {card.channel.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-sm font-semibold leading-snug">
                      {card.title}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs ${
                        darkMode ? "text-zinc-400" : "text-zinc-600"
                      }`}
                    >
                      {card.channel} • {card.views} • {card.timeAgo}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {layout === "sidebar" && (
          <div className="mx-auto max-w-md space-y-3">
            {feedCards.map((card) => (
              <div key={card.id} className="flex gap-2.5">
                <div className="relative aspect-video w-44 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.thumb}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1 right-1 rounded bg-black/85 px-1 py-0.5 text-[10px] font-semibold text-white">
                    {card.duration}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-xs font-semibold leading-snug">
                    {card.title}
                  </h3>
                  <p
                    className={`mt-1 text-[11px] ${
                      darkMode ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {card.channel}
                  </p>
                  <p
                    className={`text-[11px] ${
                      darkMode ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {card.views} • {card.timeAgo}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
