import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Eye,
  Palette,
  Clock,
  LayoutTemplate,
  Zap,
  ShieldCheck,
  Globe2,
} from "lucide-react";
import { SITE_NAME, SITE_URL, TOOLS } from "@/lib/site";
import { ThumbnailDownloader } from "@/components/tools/ThumbnailDownloader";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} — Free YouTube Thumbnail Downloader & Creator Toolkit`,
  },
  description:
    "Download HD YouTube thumbnails in JPG, PNG, or WebP, preview thumbnails on live YouTube feeds, extract color palettes, and generate timestamp links. 100% free.",
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      th: `${SITE_URL}/th`,
      "x-default": SITE_URL,
    },
  },
};

const TOOL_ICONS = {
  "youtube-thumbnail-downloader": Download,
  "youtube-thumbnail-preview": Eye,
  "youtube-thumbnail-palette": Palette,
  "youtube-timestamp-link-generator": Clock,
  "youtube-banner-preview": LayoutTemplate,
} as const;

const HOME_FAQS = [
  {
    question: "What is GetTubeKit?",
    answer:
      "GetTubeKit is a free online suite of YouTube creator tools. You can download full-resolution thumbnails in JPG, PNG, or WebP, test how your thumbnail looks on real YouTube feeds, extract color palettes, and generate timestamped share links.",
  },
  {
    question: "Do I need to install software or create an account?",
    answer:
      "No. Every tool on GetTubeKit works directly in your browser on desktop and mobile with no sign-up, no watermarks, and no limits.",
  },
  {
    question: "Can I use GetTubeKit to improve my YouTube CTR?",
    answer:
      "Yes! Use the Thumbnail Previewer to compare your cover image and title against competing videos in Desktop, Mobile, and Dark Mode feeds, and use the Color Palette Analyzer to study high-contrast color schemes.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      {/* Hero Section */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
          <Zap className="h-3.5 w-3.5" />
          All-in-One Free YouTube Creator Toolkit
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          Download YouTube Thumbnails &amp;{" "}
          <span className="text-rose-600">Craft Higher-CTR Covers</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          Grab HD 1280×720 thumbnails in JPG, PNG, or WebP — then preview them
          on live YouTube feeds, extract color palettes, and build clean
          timestamp links in seconds.
        </p>
      </section>

      {/* Instant Tool right on the Homepage */}
      <section className="mx-auto mt-10 max-w-4xl">
        <ThumbnailDownloader locale="en" />
      </section>

      {/* All Tools Hub */}
      <section className="mt-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Complete YouTube Creator Toolkit
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Focused, zero-bloat utilities built for YouTubers, designers, and
              marketers.
            </p>
          </div>
          <Link
            href="/th"
            className="text-sm font-semibold text-rose-600 hover:text-rose-700"
          >
            ใช้งานเวอร์ชันภาษาไทย →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {TOOLS.map((tool) => {
            const Icon =
              TOOL_ICONS[tool.slug as keyof typeof TOOL_ICONS] ?? Download;
            return (
              <Link
                key={tool.slug}
                href={tool.href}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition hover:border-rose-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600 transition group-hover:bg-rose-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-950 group-hover:text-rose-600">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600">
                  Launch tool
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Why GetTubeKit */}
      <section className="mt-20 grid gap-5 rounded-3xl border border-zinc-200 bg-white p-6 sm:grid-cols-3 sm:p-8">
        <div>
          <Zap className="h-6 w-6 text-rose-600" />
          <h3 className="mt-3 text-base font-bold text-slate-950">
            Instant &amp; Lightweight
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            No bloated popups or slow queues. Paste a link and download or
            preview immediately.
          </p>
        </div>
        <div>
          <ShieldCheck className="h-6 w-6 text-rose-600" />
          <h3 className="mt-3 text-base font-bold text-slate-950">
            Privacy-First Processing
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Format conversions (PNG/WebP), feed previews, and color analysis run
            right inside your browser.
          </p>
        </div>
        <div>
          <Globe2 className="h-6 w-6 text-rose-600" />
          <h3 className="mt-3 text-base font-bold text-slate-950">
            Built for Global Creators
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Supports regular videos, Shorts, Live streams, batch URLs, and
            multi-language creator workflows.
          </p>
        </div>
      </section>

      <FaqSection title="Frequently Asked Questions" items={HOME_FAQS} />
    </div>
  );
}
