import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { SITE_NAME, SITE_URL, TOOLS } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME} — a fast, privacy-first suite of free YouTube creator tools built for video makers, editors, and designers.`,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-rose-600">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-slate-800">About</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        About {SITE_NAME}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        {SITE_NAME} is a lightweight, free toolkit designed to help YouTube
        creators, video editors, and thumbnail designers work faster without
        sign-ups, paywalls, or intrusive pop-ups.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <Zap className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950">
            Fast &amp; Frictionless
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Paste a link or upload a draft thumbnail and get results instantly —
            no account or software installation required.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <ShieldCheck className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950">
            Browser-First Privacy
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Image format conversions (JPG, PNG, WebP), feed previews, and color
            palette extraction run locally in your browser.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <Sparkles className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950">
            Built for Creators
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Every tool solves a real workflow step: downloading references,
            testing CTR on real feeds, matching colors, and sharing timestamps.
          </p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-bold text-slate-950">Available Tools</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300"
            >
              <h3 className="text-sm font-bold text-slate-950 group-hover:text-rose-600">
                {tool.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {tool.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
                Open tool <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 text-sm leading-relaxed text-slate-600">
        <h2 className="text-base font-bold text-slate-950">Disclaimer</h2>
        <p className="mt-2">
          {SITE_NAME} is an independent web utility and is not affiliated with,
          endorsed by, or sponsored by YouTube or Google LLC. All thumbnails and
          video titles belong to their respective creators and copyright
          holders.
        </p>
      </section>
    </div>
  );
}
