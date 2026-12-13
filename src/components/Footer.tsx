import Link from "next/link";
import { PlaySquare } from "lucide-react";
import { SITE_NAME, TOOLS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold text-slate-950"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-white">
                <PlaySquare className="h-4 w-4" />
              </span>
              <span className="text-base">
                Get<span className="text-rose-600">Tube</span>Kit
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Free, fast YouTube creator toolkit. Download HD thumbnails in JPG,
              PNG, or WebP, preview how your cover looks on live feeds, inspect
              color palettes, and create clean timestamp links.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              {SITE_NAME} is an independent creator tool and is not affiliated
              with, endorsed by, or sponsored by YouTube or Google LLC.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Creator Tools
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={tool.href}
                    className="text-slate-600 transition hover:text-rose-600"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/guides"
                  className="text-slate-600 transition hover:text-rose-600"
                >
                  Creator Guides
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              ภาษาไทย (Thai)
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/th"
                  className="text-slate-600 transition hover:text-rose-600"
                >
                  หน้าแรกภาษาไทย
                </Link>
              </li>
              {TOOLS.map((tool) => (
                <li key={`th-${tool.slug}`}>
                  <Link
                    href={tool.thHref}
                    className="text-slate-600 transition hover:text-rose-600"
                  >
                    {tool.thName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/th/guides"
                  className="text-slate-600 transition hover:text-rose-600"
                >
                  คู่มือครีเอเตอร์ YouTube
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Company &amp; Legal
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-slate-600 transition hover:text-rose-600"
                >
                  About {SITE_NAME}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-slate-600 transition hover:text-rose-600"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-slate-600 transition hover:text-rose-600"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 {SITE_NAME}. All rights reserved.</p>
          <p>Built for speed, privacy, and creators — no sign-up required.</p>
        </div>
      </div>
    </footer>
  );
}
