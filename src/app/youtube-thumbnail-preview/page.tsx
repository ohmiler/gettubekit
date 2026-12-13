import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ThumbnailPreviewer } from "@/components/tools/ThumbnailPreviewer";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "YouTube Thumbnail Previewer — Test CTR on Desktop, Mobile & Dark Mode",
  description:
    "Free YouTube Thumbnail Previewer and CTR tester. Upload your thumbnail or paste a YouTube URL to preview how it looks on Desktop Home, Mobile Feed, and Dark Mode.",
  keywords: [
    "youtube thumbnail preview",
    "youtube thumbnail tester",
    "test youtube thumbnail before uploading",
    "youtube feed previewer",
    "youtube dark mode thumbnail test",
  ],
  alternates: {
    canonical: `${SITE_URL}/youtube-thumbnail-preview`,
    languages: {
      en: `${SITE_URL}/youtube-thumbnail-preview`,
      th: `${SITE_URL}/th/youtube-thumbnail-preview`,
      "x-default": `${SITE_URL}/youtube-thumbnail-preview`,
    },
  },
  openGraph: {
    title: `YouTube Thumbnail Previewer & Feed Tester | ${SITE_NAME}`,
    description:
      "Compare your thumbnail and title against competing videos on realistic Desktop, Mobile, and Dark Mode YouTube feeds.",
    url: `${SITE_URL}/youtube-thumbnail-preview`,
  },
};

const FAQS = [
  {
    question: "Why should I preview my YouTube thumbnail before publishing?",
    answer:
      "Most viewers see your thumbnail at small sizes on mobile phones or inside the suggested sidebar. Testing it next to real-style competing cards helps you catch unreadable text, awkward timestamp badge overlaps, or low contrast before you publish.",
  },
  {
    question: "Are my uploaded thumbnails stored on your servers?",
    answer:
      "Never. Uploaded images are read locally inside your browser using FileReader and are never sent to any external server.",
  },
  {
    question: "What is the ideal YouTube title length?",
    answer:
      "Aim for 45–60 characters so your core hook stays visible without getting cut off by ellipsis (...) on mobile feeds and suggested sidebars.",
  },
];

export default function ThumbnailPreviewPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} YouTube Thumbnail Previewer`,
    url: `${SITE_URL}/youtube-thumbnail-preview`,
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
            YouTube Thumbnail Previewer
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          Live Feed Simulator · Light &amp; Dark Mode
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          YouTube Thumbnail Previewer
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Upload your draft thumbnail or paste a YouTube URL to see how your
          cover and title stand out on Desktop Home, Mobile Feed, and Suggested
          Sidebars in both Light and Dark Mode.
        </p>
      </header>

      <section className="mt-8">
        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-2xl border border-zinc-200 bg-white" />
          }
        >
          <ThumbnailPreviewer />
        </Suspense>
      </section>

      <FaqSection title="Thumbnail Preview FAQ" items={FAQS} />
    </div>
  );
}
