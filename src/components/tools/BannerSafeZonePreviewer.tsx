"use client";

import { useState, useRef } from "react";
import {
  Upload,
  Monitor,
  Smartphone,
  Tv,
  Layers,
  Download,
  Sun,
  Moon,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
} from "lucide-react";

interface BannerSafeZonePreviewerProps {
  locale?: "en" | "th";
}

type ViewMode = "zones" | "desktop" | "mobile" | "tv";

// Official YouTube Channel Banner Dimensions (2560 x 1440)
const BANNER_W = 2560;
const BANNER_H = 1440;
const STRIP_H = 423;
const TABLET_W = 1855;
const SAFE_W = 1546;

const STRIP_TOP_PCT = (((BANNER_H - STRIP_H) / 2) / BANNER_H) * 100; // 35.3125%
const STRIP_H_PCT = (STRIP_H / BANNER_H) * 100; // 29.375%
const TABLET_LEFT_PCT = (((BANNER_W - TABLET_W) / 2) / BANNER_W) * 100; // 13.7695%
const TABLET_W_PCT = (TABLET_W / BANNER_W) * 100; // 72.4609%
const SAFE_LEFT_PCT = (((BANNER_W - SAFE_W) / 2) / BANNER_W) * 100; // 19.8047%
const SAFE_W_PCT = (SAFE_W / BANNER_W) * 100; // 60.3906%

const SAMPLE_BANNER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2560 1440"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#09090b"/><stop offset="50%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#881337"/></linearGradient></defs><rect width="2560" height="1440" fill="url(#bg)"/><circle cx="420" cy="720" r="320" fill="#e11d48" opacity="0.22"/><circle cx="2140" cy="720" r="300" fill="#6366f1" opacity="0.22"/><text x="1280" y="695" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="132" font-weight="900">YOUR CHANNEL NAME</text><text x="1280" y="800" text-anchor="middle" fill="#fda4af" font-family="Arial,sans-serif" font-size="56" font-weight="700">NEW VIDEOS EVERY WEEK • SUBSCRIBE</text></svg>`
  );

function downloadSafeZoneTemplatePng() {
  const canvas = document.createElement("canvas");
  canvas.width = BANNER_W;
  canvas.height = BANNER_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const stripY = Math.round((BANNER_H - STRIP_H) / 2);
  const tabletX = Math.round((BANNER_W - TABLET_W) / 2);
  const safeX = Math.round((BANNER_W - SAFE_W) / 2);

  // TV area background
  ctx.fillStyle = "#18181b";
  ctx.fillRect(0, 0, BANNER_W, BANNER_H);

  // Desktop Max strip (2560 x 423)
  ctx.fillStyle = "#312e81";
  ctx.fillRect(0, stripY, BANNER_W, STRIP_H);

  // Tablet strip (1855 x 423)
  ctx.fillStyle = "#0369a1";
  ctx.fillRect(tabletX, stripY, TABLET_W, STRIP_H);

  // Safe area for mobile & all devices (1546 x 423)
  ctx.fillStyle = "#059669";
  ctx.fillRect(safeX, stripY, SAFE_W, STRIP_H);

  // Dashed guide lines
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.setLineDash([16, 12]);
  ctx.strokeRect(2, stripY, BANNER_W - 4, STRIP_H);
  ctx.strokeRect(tabletX, stripY, TABLET_W, STRIP_H);
  ctx.strokeRect(safeX, stripY, SAFE_W, STRIP_H);
  ctx.setLineDash([]);

  // Labels
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";

  ctx.font = "bold 56px Arial, sans-serif";
  ctx.fillText("TV ONLY AREA (2560 × 1440)", BANNER_W / 2, 260);
  ctx.fillText("TV ONLY AREA (2560 × 1440)", BANNER_W / 2, BANNER_H - 220);

  ctx.font = "bold 62px Arial, sans-serif";
  ctx.fillText("TEXT & LOGO SAFE AREA", BANNER_W / 2, BANNER_H / 2 - 18);
  ctx.font = "bold 44px Arial, sans-serif";
  ctx.fillText(
    "1546 × 423 px (Visible on Mobile, Tablet, Desktop & TV)",
    BANNER_W / 2,
    BANNER_H / 2 + 52
  );

  ctx.font = "bold 32px Arial, sans-serif";
  ctx.fillText("TABLET", tabletX + (safeX - tabletX) / 2, BANNER_H / 2 + 10);
  ctx.fillText(
    "TABLET",
    safeX + SAFE_W + (tabletX + TABLET_W - (safeX + SAFE_W)) / 2,
    BANNER_H / 2 + 10
  );

  ctx.fillText("DESKTOP", tabletX / 2, BANNER_H / 2 + 10);
  ctx.fillText(
    "DESKTOP",
    tabletX + TABLET_W + (BANNER_W - (tabletX + TABLET_W)) / 2,
    BANNER_H / 2 + 10
  );

  ctx.font = "28px Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.fillText("Template by GetTubeKit.com", BANNER_W / 2, BANNER_H - 60);

  const link = document.createElement("a");
  link.download = "youtube-banner-safe-zone-2560x1440-gettubekit.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function BannerSafeZonePreviewer({
  locale = "en",
}: BannerSafeZonePreviewerProps) {
  const isThai = locale === "th";
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [bannerSrc, setBannerSrc] = useState<string>(SAMPLE_BANNER);
  const [imgDims, setImgDims] = useState<{ w: number; h: number } | null>({
    w: BANNER_W,
    h: BANNER_H,
  });
  const [isSample, setIsSample] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("zones");
  const [showGuides, setShowGuides] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [channelName, setChannelName] = useState(
    isThai ? "ช่องของคุณ" : "Your Channel"
  );
  const [channelHandle, setChannelHandle] = useState("@yourchannel");

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const dataUrl = reader.result;
        const img = new Image();
        img.onload = () => {
          setImgDims({ w: img.naturalWidth, h: img.naturalHeight });
          setBannerSrc(dataUrl);
          setIsSample(false);
        };
        img.src = dataUrl;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      handleFile(file);
    }
  };

  const isExactRecommended =
    imgDims && imgDims.w === BANNER_W && imgDims.h === BANNER_H;
  const meetsMinimum = imgDims && imgDims.w >= 2048 && imgDims.h >= 1152;

  return (
    <div className="space-y-6">
      {/* Upload & Channel Controls */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="grid gap-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs lg:grid-cols-2"
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700">
              <Upload className="h-4 w-4" />
              <span>
                {isThai ? "อัปโหลดรูปปกช่อง (2560×1440)" : "Upload Channel Banner"}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
            </label>

            <button
              type="button"
              onClick={downloadSafeZoneTemplatePng}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              <Download className="h-3.5 w-3.5" />
              {isThai
                ? "ดาวน์โหลดเทมเพลต PNG (2560×1440)"
                : "Download 2560×1440 Template PNG"}
            </button>
          </div>

          <p className="text-xs text-slate-500">
            {isThai
              ? "ลากไฟล์รูปมาวางที่นี่ได้ทันที • ประมวลผลในเบราว์เซอร์ 100% ไม่ส่งไฟล์ขึ้นเซิร์ฟเวอร์"
              : "Drag & drop your banner here • Processed 100% locally in your browser."}
          </p>

          {imgDims && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  isExactRecommended
                    ? "bg-emerald-50 text-emerald-700"
                    : meetsMinimum
                      ? "bg-sky-50 text-sky-700"
                      : "bg-amber-50 text-amber-700"
                }`}
              >
                {meetsMinimum ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5" />
                )}
                {imgDims.w} × {imgDims.h} px{" "}
                {isSample
                  ? isThai
                    ? "(ภาพตัวอย่าง)"
                    : "(Sample)"
                  : isExactRecommended
                    ? isThai
                      ? "— ขนาดมาตรฐาน YouTube เป๊ะ!"
                      : "— Exact YouTube Recommended Size"
                    : meetsMinimum
                      ? isThai
                        ? "— ผ่านเกณฑ์ขั้นต่ำ (2048×1152)"
                        : "— Meets minimum (2048×1152)"
                      : isThai
                        ? "— เล็กกว่าขั้นต่ำของ YouTube (2048×1152)"
                        : "— Below YouTube minimum (2048×1152)"}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 self-center">
          <div>
            <label className="text-[11px] font-semibold text-slate-600">
              {isThai ? "ชื่อช่อง (สำหรับพรีวิว)" : "Channel Name (Preview)"}
            </label>
            <input
              type="text"
              value={channelName}
              onChange={(e) => setChannelName(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-300 px-3 text-xs text-slate-900 focus:border-rose-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-slate-600">
              {isThai ? "แฮนเดิลช่อง (@handle)" : "Channel Handle"}
            </label>
            <input
              type="text"
              value={channelHandle}
              onChange={(e) => setChannelHandle(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-zinc-300 px-3 text-xs text-slate-900 focus:border-rose-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Mode Switcher Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-xl border border-zinc-200 bg-white p-1">
          {[
            {
              id: "zones",
              label: isThai ? "ซ้อนกรอบ Safe Zone" : "Safe-Zone Overlay",
              icon: Layers,
            },
            {
              id: "desktop",
              label: isThai ? "หน้าช่องคอมพิวเตอร์" : "Desktop Channel",
              icon: Monitor,
            },
            {
              id: "mobile",
              label: isThai ? "หน้าช่องมือถือ" : "Mobile Channel",
              icon: Smartphone,
            },
            {
              id: "tv",
              label: isThai ? "หน้าจอ TV" : "TV Full View",
              icon: Tv,
            },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setViewMode(id as ViewMode)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === id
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
          {viewMode === "zones" && (
            <button
              type="button"
              onClick={() => setShowGuides((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-zinc-50"
            >
              {showGuides ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  {isThai ? "ซ่อนเส้นกรอบ" : "Hide Guides"}
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  {isThai ? "แสดงเส้นกรอบ" : "Show Guides"}
                </>
              )}
            </button>
          )}

          {(viewMode === "desktop" || viewMode === "mobile") && (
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
          )}
        </div>
      </div>

      {/* Preview Canvas */}
      {viewMode === "zones" && (
        <div className="space-y-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bannerSrc}
              alt={isThai ? "ตัวอย่างปกช่อง YouTube" : "YouTube channel banner preview"}
              className="h-full w-full object-cover"
            />

            {showGuides && (
              <div className="pointer-events-none absolute inset-0">
                {/* Top & Bottom TV-only dim */}
                <div
                  className="absolute inset-x-0 top-0 flex items-center justify-center bg-black/55"
                  style={{ height: `${STRIP_TOP_PCT}%` }}
                >
                  <span className="rounded bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-zinc-200">
                    {isThai
                      ? "แสดงเฉพาะบน TV (2560 × 1440)"
                      : "TV Only Area (2560 × 1440)"}
                  </span>
                </div>
                <div
                  className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-black/55"
                  style={{ height: `${STRIP_TOP_PCT}%` }}
                >
                  <span className="rounded bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-zinc-200">
                    {isThai
                      ? "แสดงเฉพาะบน TV (2560 × 1440)"
                      : "TV Only Area (2560 × 1440)"}
                  </span>
                </div>

                {/* Desktop Strip (2560 x 423) */}
                <div
                  className="absolute inset-x-0 border-y-2 border-dashed border-indigo-400/90"
                  style={{
                    top: `${STRIP_TOP_PCT}%`,
                    height: `${STRIP_H_PCT}%`,
                  }}
                >
                  {/* Tablet Area (1855 x 423) */}
                  <div
                    className="absolute inset-y-0 border-x-2 border-dashed border-sky-400/90"
                    style={{
                      left: `${TABLET_LEFT_PCT}%`,
                      width: `${TABLET_W_PCT}%`,
                    }}
                  />

                  {/* Safe Area for Mobile & All Devices (1546 x 423) */}
                  <div
                    className="absolute inset-y-0 border-2 border-emerald-400 bg-emerald-400/10"
                    style={{
                      left: `${SAFE_LEFT_PCT}%`,
                      width: `${SAFE_W_PCT}%`,
                    }}
                  >
                    <span className="absolute left-2 top-1.5 rounded bg-emerald-600/90 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                      {isThai
                        ? "โซนปลอดภัย (มือถือ + ทุกอุปกรณ์) 1546×423"
                        : "Safe Area (All Devices) 1546×423"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs">
              <p className="font-bold text-emerald-900">
                {isThai ? "โซนปลอดภัย (ทุกอุปกรณ์)" : "All Devices Safe Area"}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-emerald-700">
                1546 × 423 px
              </p>
              <p className="mt-1 text-[11px] text-emerald-800/80">
                {isThai
                  ? "วางโลโก้และข้อความสำคัญไว้ในกรอบนี้"
                  : "Keep all key text & logos inside this box."}
              </p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs">
              <p className="font-bold text-sky-900">
                {isThai ? "แท็บเล็ต (Tablet)" : "Tablet Width"}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-sky-700">
                1855 × 423 px
              </p>
              <p className="mt-1 text-[11px] text-sky-800/80">
                {isThai
                  ? "เห็นขอบด้านข้างกว้างกว่ามือถือเล็กน้อย"
                  : "Shows slightly wider side margins."}
              </p>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs">
              <p className="font-bold text-indigo-900">
                {isThai ? "เดสก์ท็อปสูงสุด (Desktop)" : "Desktop Maximum"}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-indigo-700">
                2560 × 423 px
              </p>
              <p className="mt-1 text-[11px] text-indigo-800/80">
                {isThai
                  ? "แถบแนวนอนเต็มความกว้างจอคอมพิวเตอร์"
                  : "Full horizontal banner strip on desktop."}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs">
              <p className="font-bold text-slate-900">
                {isThai ? "ทีวีเต็มจอ (TV)" : "TV Full Canvas"}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-600">
                2560 × 1440 px
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                {isThai
                  ? "แสดงเต็มภาพ 16:9 บนแอป YouTube ทีวี"
                  : "Full 16:9 image displayed on Smart TVs."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Channel Mockup */}
      {viewMode === "desktop" && (
        <div
          className={`overflow-hidden rounded-3xl border p-5 transition-colors sm:p-7 ${
            darkMode
              ? "border-zinc-800 bg-[#0f0f0f] text-white"
              : "border-zinc-200 bg-white text-[#0f0f0f]"
          }`}
        >
          <div className="mx-auto max-w-5xl">
            {/* Desktop Banner Strip (~6.2:1 aspect ratio) */}
            <div className="relative aspect-[2560/423] w-full overflow-hidden rounded-2xl bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bannerSrc}
                alt="Desktop channel banner preview"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Channel Header Info */}
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-rose-600 text-2xl font-extrabold text-white sm:h-24 sm:w-24">
                {(channelName || "Y").slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-extrabold sm:text-2xl">
                  {channelName || (isThai ? "ช่องของคุณ" : "Your Channel")}
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    darkMode ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  {channelHandle} •{" "}
                  {isThai ? "ผู้ติดตาม 12.5K คน • วิดีโอ 84 รายการ" : "12.5K subscribers • 84 videos"}
                </p>
                <div className="mt-3 flex gap-2">
                  <span
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                      darkMode
                        ? "bg-white text-black"
                        : "bg-[#0f0f0f] text-white"
                    }`}
                  >
                    {isThai ? "ติดตาม" : "Subscribe"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Channel Mockup */}
      {viewMode === "mobile" && (
        <div
          className={`rounded-3xl border p-5 transition-colors sm:p-7 ${
            darkMode
              ? "border-zinc-800 bg-[#0f0f0f] text-white"
              : "border-zinc-200 bg-white text-[#0f0f0f]"
          }`}
        >
          <div className="mx-auto max-w-[390px] overflow-hidden rounded-3xl border border-zinc-500/20 pb-6">
            {/* Mobile shows centered 1546 x 423 crop (aspect ~3.65:1) */}
            <div className="relative aspect-[1546/423] w-full overflow-hidden bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bannerSrc}
                alt="Mobile channel banner preview"
                className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
                style={{
                  width: `${(BANNER_W / SAFE_W) * 100}%`,
                  height: `${(BANNER_H / STRIP_H) * 100}%`,
                  objectFit: "cover",
                }}
              />
            </div>

            <div className="mt-4 px-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 text-xl font-extrabold text-white">
                {(channelName || "Y").slice(0, 1).toUpperCase()}
              </div>
              <h3 className="mt-2.5 text-lg font-extrabold">
                {channelName || (isThai ? "ช่องของคุณ" : "Your Channel")}
              </h3>
              <p
                className={`mt-0.5 text-xs ${
                  darkMode ? "text-zinc-400" : "text-zinc-600"
                }`}
              >
                {channelHandle} •{" "}
                {isThai ? "ผู้ติดตาม 12.5K คน" : "12.5K subscribers"}
              </p>
              <div
                className={`mt-3 w-full rounded-full py-2 text-xs font-semibold ${
                  darkMode ? "bg-white text-black" : "bg-[#0f0f0f] text-white"
                }`}
              >
                {isThai ? "ติดตาม" : "Subscribe"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TV Full View */}
      {viewMode === "tv" && (
        <div className="rounded-3xl border border-zinc-800 bg-[#09090b] p-5 text-white sm:p-7">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-4 border-zinc-800 bg-black shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bannerSrc}
              alt="TV full banner preview"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-600 text-lg font-extrabold text-white">
                  {(channelName || "Y").slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <p className="text-base font-bold">
                    {channelName || (isThai ? "ช่องของคุณ" : "Your Channel")}
                  </p>
                  <p className="text-xs text-zinc-300">{channelHandle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
