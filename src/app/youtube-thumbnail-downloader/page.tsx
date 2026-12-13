import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, Palette, Clock } from "lucide-react";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ThumbnailDownloader } from "@/components/tools/ThumbnailDownloader";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "YouTube Thumbnail Downloader — Download HD, 4K, Shorts in JPG/PNG/WebP",
  description:
    "Free YouTube Thumbnail Downloader by GetTubeKit. Grab full-resolution 1280×720 HD, SD, HQ, and Shorts thumbnails in JPG, PNG, or WebP — supports single and batch URLs.",
  keywords: [
    "youtube thumbnail downloader",
    "download youtube thumbnail",
    "get youtube thumbnail hd",
    "youtube shorts thumbnail downloader",
    "youtube thumbnail to png",
    "youtube thumbnail to webp",
  ],
  alternates: {
    canonical: `${SITE_URL}/youtube-thumbnail-downloader`,
    languages: {
      en: `${SITE_URL}/youtube-thumbnail-downloader`,
      th: `${SITE_URL}/th/youtube-thumbnail-downloader`,
      "x-default": `${SITE_URL}/youtube-thumbnail-downloader`,
    },
  },
  openGraph: {
    title: `YouTube Thumbnail Downloader (HD, PNG, WebP) | ${SITE_NAME}`,
    description:
      "Extract and download any YouTube or Shorts thumbnail in full resolution. Convert to JPG, PNG, or WebP instantly.",
    url: `${SITE_URL}/youtube-thumbnail-downloader`,
  },
};

const FAQS = [
  {
    question: "How do I download a YouTube thumbnail in full HD (1280×720)?",
    answer:
      "Paste any YouTube video or Shorts URL into the input box above and click Get Thumbnails. Select your preferred format (JPG, PNG, or WebP) and click Download on the Max Resolution (1280×720) card.",
  },
  {
    question: "Why is Max Resolution (maxresdefault) unavailable on some videos?",
    answer:
      "Older videos or videos uploaded below 720p may not have a 1280×720 thumbnail stored on YouTube servers. GetTubeKit automatically detects this and lets you download the highest real resolution available (such as SD 640×480 or HQ 480×360).",
  },
  {
    question: "Does this tool work with YouTube Shorts and live streams?",
    answer:
      "Yes. You can paste standard watch URLs, shortened youtu.be links, YouTube Shorts URLs, embed URLs, live stream links, or even a bare 11-character video ID.",
  },
  {
    question: "Can I convert a YouTube thumbnail to PNG or WebP?",
    answer:
      "Yes! Choose JPG, PNG, or WebP in the format selector before clicking Download. Conversion happens instantly inside your browser with zero quality loss and no watermarks.",
  },
  {
    question: "Is it legal to download YouTube thumbnails?",
    answer:
      "Thumbnails are copyrighted by the video creator. Downloading them for personal inspiration, design study, mood boards, or fair-use commentary is common, but always ask the creator's permission before reusing someone else's artwork commercially.",
  },
];

export default function YouTubeThumbnailDownloaderPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} YouTube Thumbnail Downloader`,
    url: `${SITE_URL}/youtube-thumbnail-downloader`,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={appJsonLd} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-rose-600">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-slate-800">
            YouTube Thumbnail Downloader
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          Free Tool · No Watermark · JPG / PNG / WebP
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          YouTube Thumbnail Downloader
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Grab full-resolution HD (1280×720), SD, HQ, and Shorts thumbnails from
          any public YouTube video. Convert directly to JPG, PNG, or WebP — or
          extract multiple videos at once in Batch Mode.
        </p>
      </header>

      {/* Interactive Tool */}
      <section className="mt-8">
        <ThumbnailDownloader locale="en" />
      </section>

      {/* How It Works + Resolution Guide (Helpful SEO Content) */}
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-950">
            How to Download Any YouTube Thumbnail
          </h2>
          <ol className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xs font-bold text-rose-700">
                1
              </span>
              <span>
                Copy the link of any public YouTube video, Shorts, or live
                stream.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xs font-bold text-rose-700">
                2
              </span>
              <span>
                Paste the URL above (or switch to <strong>Batch URLs</strong>{" "}
                for multiple videos) and click <strong>Get Thumbnails</strong>.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xs font-bold text-rose-700">
                3
              </span>
              <span>
                Pick <strong>JPG</strong>, <strong>PNG</strong>, or{" "}
                <strong>WebP</strong> and download your preferred resolution in
                one click.
              </span>
            </li>
          </ol>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-950">
            YouTube Thumbnail Sizes Explained
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                <strong>MaxRes (1280×720):</strong> Crisp 16:9 HD image used on
                modern uploads.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                <strong>SD (640×480) &amp; HQ (480×360):</strong> Reliable
                fallbacks available on almost every video.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>
                <strong>MQ (320×180):</strong> Clean 16:9 widescreen without
                black letterbox bars.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Related Creator Tools (Internal Linking for SEO) */}
      <section className="mt-14">
        <h2 className="text-xl font-bold text-slate-950">
          More Free YouTube Creator Tools
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Link
            href="/youtube-thumbnail-preview"
            className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300 hover:shadow-sm"
          >
            <Eye className="h-5 w-5 text-rose-600" />
            <h3 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
              YouTube Thumbnail Previewer
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Preview your thumbnail on Desktop, Mobile, and Dark Mode feeds
              before publishing.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
              Open tool <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/youtube-thumbnail-palette"
            className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300 hover:shadow-sm"
          >
            <Palette className="h-5 w-5 text-rose-600" />
            <h3 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
              Thumbnail Color Palette
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Extract HEX and RGB color palettes from top-performing thumbnails.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
              Open tool <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/youtube-timestamp-link-generator"
            className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300 hover:shadow-sm"
          >
            <Clock className="h-5 w-5 text-rose-600" />
            <h3 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
              Timestamp &amp; Embed Generator
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Generate exact start-time URLs and responsive HTML embed code.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
              Open tool <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      <FaqSection title="Frequently Asked Questions" items={FAQS} />
    </div>
  );
}
