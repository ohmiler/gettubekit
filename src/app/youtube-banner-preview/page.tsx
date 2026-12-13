import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BannerSafeZonePreviewer } from "@/components/tools/BannerSafeZonePreviewer";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "YouTube Banner Safe-Zone Previewer (2560×1440) — Free Channel Art Tester & PNG Template",
  description:
    "Upload your YouTube channel banner to test exact safe zones across Mobile (1546×423), Tablet (1855×423), Desktop (2560×423), and TV (2560×1440). Download a free 2560×1440 PNG template.",
  keywords: [
    "youtube banner safe zone",
    "youtube banner previewer",
    "youtube channel art tester",
    "youtube banner size 2560x1440",
    "youtube banner template png",
  ],
  alternates: {
    canonical: `${SITE_URL}/youtube-banner-preview`,
    languages: {
      en: `${SITE_URL}/youtube-banner-preview`,
      th: `${SITE_URL}/th/youtube-banner-preview`,
      "x-default": `${SITE_URL}/youtube-banner-preview`,
    },
  },
};

const FAQS = [
  {
    question: "What is the exact YouTube channel banner size in 2026?",
    answer:
      "YouTube recommends uploading a 2560 × 1440 pixel image (16:9 aspect ratio, under 6 MB) with a minimum dimension of 2048 × 1152 pixels. All important text and logos should stay centered inside the 1546 × 423 pixel safe area.",
  },
  {
    question: "Why does my YouTube banner look cropped on mobile?",
    answer:
      "YouTube crops channel art differently per device: TVs show the full 2560 × 1440 canvas, Desktop shows the center 2560 × 423 strip, Tablets show 1855 × 423, and Mobile phones show only the center 1546 × 423 safe area.",
  },
  {
    question: "Is my uploaded banner image stored on your server?",
    answer:
      "No. Your image is read locally in your browser using HTML5 FileReader and never leaves your device.",
  },
];

export default function BannerPreviewPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} YouTube Banner Safe-Zone Previewer`,
    url: `${SITE_URL}/youtube-banner-preview`,
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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
            YouTube Banner Safe-Zone Previewer
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          2560×1440 Safe Zones · Desktop, Mobile &amp; TV Preview
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          YouTube Banner Safe-Zone Previewer
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Test how your YouTube channel art crops across TV, Desktop, Tablet,
          and Mobile before uploading — plus download a pixel-accurate 2560×1440
          safe-zone PNG template for Photoshop, Canva, or Figma.
        </p>
      </header>

      <section className="mt-8">
        <BannerSafeZonePreviewer locale="en" />
      </section>

      <FaqSection title="YouTube Banner Safe-Zone FAQ" items={FAQS} />
    </div>
  );
}
