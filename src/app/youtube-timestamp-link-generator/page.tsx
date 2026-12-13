import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TimestampGenerator } from "@/components/tools/TimestampGenerator";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "YouTube Timestamp Link & Responsive Embed Generator",
  description:
    "Create YouTube links that start at an exact timestamp (hours, minutes, seconds), clean youtu.be short URLs, and privacy-enhanced responsive HTML embed codes.",
  keywords: [
    "youtube timestamp link generator",
    "youtube start time link",
    "youtube responsive embed code",
    "youtube nocookie embed generator",
  ],
  alternates: {
    canonical: `${SITE_URL}/youtube-timestamp-link-generator`,
    languages: {
      en: `${SITE_URL}/youtube-timestamp-link-generator`,
      th: `${SITE_URL}/th/youtube-timestamp-link-generator`,
      "x-default": `${SITE_URL}/youtube-timestamp-link-generator`,
    },
  },
};

const FAQS = [
  {
    question: "How do I link to a specific second in a YouTube video?",
    answer:
      "Paste your YouTube URL above, enter the exact hours, minutes, and seconds, and copy either the short youtu.be/?t=... link or standard watch?v=...&t=...s URL.",
  },
  {
    question: "Why use youtube-nocookie.com for embeds?",
    answer:
      "YouTube's Privacy-Enhanced Mode (youtube-nocookie.com) prevents YouTube from storing viewer tracking cookies until the visitor actually clicks Play — which is better for privacy and GDPR compliance.",
  },
];

export default function TimestampGeneratorPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} YouTube Timestamp & Embed Generator`,
    url: `${SITE_URL}/youtube-timestamp-link-generator`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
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
            Timestamp &amp; Embed Generator
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          Share Links · Responsive Embed
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          YouTube Timestamp &amp; Embed Generator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Generate clean YouTube links that jump straight to an exact moment,
          plus privacy-friendly responsive HTML embeds for your website or blog.
        </p>
      </header>

      <section className="mt-8">
        <TimestampGenerator />
      </section>

      <FaqSection title="Timestamp & Embed FAQ" items={FAQS} />
    </div>
  );
}
