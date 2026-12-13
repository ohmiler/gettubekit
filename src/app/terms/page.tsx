import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_NAME}. Understand acceptable use, copyright respect, and service disclaimers.`,
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-rose-600">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-slate-800">Terms of Service</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: December 13, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-950">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing or using {SITE_NAME}, you agree to be bound by these
            Terms of Service. If you do not agree with these terms, please do
            not use the site.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            2. Intellectual Property &amp; Copyright
          </h2>
          <p className="mt-2">
            {SITE_NAME} provides technical utilities to inspect publicly
            available YouTube thumbnails, colors, and timestamp links. All
            thumbnails, titles, and trademarks remain the sole property of their
            respective creators and rights holders. You are solely responsible
            for ensuring your use of downloaded thumbnails complies with
            applicable copyright laws and YouTube&apos;s Terms of Service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            3. Acceptable Use
          </h2>
          <p className="mt-2">
            You agree not to abuse, scrape excessively, or attempt to disrupt
            our API endpoints or infrastructure. Automated bulk scraping that
            degrades service availability is prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            4. No Affiliation &amp; Disclaimer of Warranties
          </h2>
          <p className="mt-2">
            {SITE_NAME} is an independent project and is not affiliated with
            YouTube or Google LLC. The service is provided &quot;as is&quot;
            without warranties of any kind, either express or implied.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            5. Limitation of Liability
          </h2>
          <p className="mt-2">
            In no event shall {SITE_NAME} be liable for any indirect,
            incidental, or consequential damages arising out of your use of the
            website or its tools.
          </p>
        </section>
      </div>
    </div>
  );
}
