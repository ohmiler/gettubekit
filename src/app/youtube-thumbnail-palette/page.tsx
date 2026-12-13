import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ColorPaletteAnalyzer } from "@/components/tools/ColorPaletteAnalyzer";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "YouTube Thumbnail Color Palette Analyzer — Extract HEX & RGB Colors",
  description:
    "Extract dominant HEX and RGB color palettes from any YouTube thumbnail or custom cover image. Copy CSS variables in one click to study high-CTR color schemes.",
  keywords: [
    "youtube thumbnail color palette",
    "extract colors from youtube thumbnail",
    "thumbnail hex color picker",
    "youtube design color analyzer",
  ],
  alternates: {
    canonical: `${SITE_URL}/youtube-thumbnail-palette`,
    languages: {
      en: `${SITE_URL}/youtube-thumbnail-palette`,
      th: `${SITE_URL}/th/youtube-thumbnail-palette`,
      "x-default": `${SITE_URL}/youtube-thumbnail-palette`,
    },
  },
};

const FAQS = [
  {
    question: "How does the Thumbnail Color Palette Analyzer work?",
    answer:
      "It samples the thumbnail pixels directly inside your browser using HTML5 Canvas, groups similar shades together, and surfaces the top 6 distinct dominant colors with HEX, RGB, and ready-to-use CSS variables.",
  },
  {
    question: "Why do top YouTubers study thumbnail color palettes?",
    answer:
      "High-CTR thumbnails rely on strong foreground-to-background contrast (such as warm yellow/red highlights against deep dark blue or charcoal backgrounds) so the subject pops immediately on both Light and Dark Mode YouTube feeds.",
  },
];

export default function ThumbnailPalettePage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} Thumbnail Color Palette Analyzer`,
    url: `${SITE_URL}/youtube-thumbnail-palette`,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={appJsonLd} />

      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-rose-600">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-slate-800">
            Thumbnail Color Palette Analyzer
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          Design Tool · HEX / RGB / CSS
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          YouTube Thumbnail Color Palette Analyzer
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Paste any YouTube URL or upload your own design to extract the
          dominant HEX and RGB color palette in one click.
        </p>
      </header>

      <section className="mt-8">
        <Suspense
          fallback={
            <div className="h-64 animate-pulse rounded-2xl border border-zinc-200 bg-white" />
          }
        >
          <ColorPaletteAnalyzer />
        </Suspense>
      </section>

      <FaqSection title="Color Palette Analyzer FAQ" items={FAQS} />
    </div>
  );
}
