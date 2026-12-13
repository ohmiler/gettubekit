"use client";

import { useState } from "react";
import { Copy, Check, ExternalLink, Clock, Code2, Link2 } from "lucide-react";
import { extractYouTubeVideoId } from "@/lib/youtube";

interface TimestampGeneratorProps {
  locale?: "en" | "th";
}

export function TimestampGenerator({
  locale = "en",
}: TimestampGeneratorProps) {
  const isThai = locale === "th";
  const [urlInput, setUrlInput] = useState(
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  );
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("1");
  const [seconds, setSeconds] = useState("15");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const videoId = extractYouTubeVideoId(urlInput);
  const totalSeconds =
    Math.max(0, parseInt(hours || "0", 10) || 0) * 3600 +
    Math.max(0, parseInt(minutes || "0", 10) || 0) * 60 +
    Math.max(0, parseInt(seconds || "0", 10) || 0);

  const watchUrl = videoId
    ? `https://www.youtube.com/watch?v=${videoId}${
        totalSeconds > 0 ? `&t=${totalSeconds}s` : ""
      }`
    : "";

  const shortUrl = videoId
    ? `https://youtu.be/${videoId}${
        totalSeconds > 0 ? `?t=${totalSeconds}` : ""
      }`
    : "";

  const embedCode = videoId
    ? `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;">\n  <iframe src="https://www.youtube-nocookie.com/embed/${videoId}${
        totalSeconds > 0 ? `?start=${totalSeconds}` : ""
      }" title="YouTube video player" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>\n</div>`
    : "";

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700">
              {isThai
                ? "ลิงก์คลิป YouTube หรือรหัสวิดีโอ"
                : "YouTube Video URL or ID"}
            </label>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="mt-1.5 h-11 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 text-sm text-slate-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Clock className="h-3.5 w-3.5 text-rose-600" />
              {isThai
                ? `เวลาเริ่มต้น (${totalSeconds} วินาที)`
                : `Start Time (${totalSeconds} seconds)`}
            </label>
            <div className="mt-1.5 grid max-w-sm grid-cols-3 gap-3">
              <div>
                <span className="text-[11px] text-slate-500">
                  {isThai ? "ชั่วโมง" : "Hours"}
                </span>
                <input
                  type="number"
                  min={0}
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-zinc-300 px-3 text-sm text-slate-900"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500">
                  {isThai ? "นาที" : "Minutes"}
                </span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-zinc-300 px-3 text-sm text-slate-900"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500">
                  {isThai ? "วินาที" : "Seconds"}
                </span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={seconds}
                  onChange={(e) => setSeconds(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-zinc-300 px-3 text-sm text-slate-900"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {!videoId ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700">
          {isThai
            ? "กรุณากรอกลิงก์คลิป YouTube หรือรหัสวิดีโอ 11 หลักให้ถูกต้องเพื่อสร้างลิงก์"
            : "Enter a valid YouTube video URL or 11-character ID to generate links."}
        </div>
      ) : (
        <div className="space-y-4">
          {[
            {
              key: "short",
              label: isThai
                ? "ลิงก์สั้นพร้อมระบุเวลา (youtu.be)"
                : "Short Share Link (youtu.be)",
              value: shortUrl,
              icon: Link2,
            },
            {
              key: "watch",
              label: isThai
                ? "ลิงก์เต็มพร้อมระบุเวลา (youtube.com)"
                : "Standard Watch Link (youtube.com)",
              value: watchUrl,
              icon: Link2,
            },
          ].map(({ key, label, value, icon: Icon }) => (
            <div
              key={key}
              className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Icon className="h-3.5 w-3.5 text-rose-600" />
                  {label}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(value, key)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-600"
                  >
                    {copiedKey === key ? (
                      <>
                        <Check className="h-3.5 w-3.5" />{" "}
                        {isThai ? "คัดลอกแล้ว" : "Copied"}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />{" "}
                        {isThai ? "คัดลอก" : "Copy"}
                      </>
                    )}
                  </button>
                  <a
                    href={value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-zinc-50"
                  >
                    {isThai ? "ทดสอบ" : "Test"}{" "}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="mt-2.5 truncate rounded-xl bg-zinc-50 px-3 py-2 font-mono text-xs text-slate-800">
                {value}
              </p>
            </div>
          ))}

          {/* Responsive Embed */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Code2 className="h-3.5 w-3.5 text-rose-600" />
                {isThai
                  ? "โค้ด HTML ฝังคลิปแบบ Responsive (youtube-nocookie)"
                  : "Responsive Privacy-Enhanced HTML Embed (youtube-nocookie)"}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(embedCode, "embed")}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-600"
              >
                {copiedKey === "embed" ? (
                  <>
                    <Check className="h-3.5 w-3.5" />{" "}
                    {isThai ? "คัดลอกแล้ว" : "Copied"}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />{" "}
                    {isThai ? "คัดลอก HTML" : "Copy HTML"}
                  </>
                )}
              </button>
            </div>
            <pre className="mt-2.5 overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-slate-200">
              {embedCode}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
