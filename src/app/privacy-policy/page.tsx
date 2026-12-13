import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME}. Learn how we handle data, local browser processing, and third-party requests.`,
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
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
          <li className="font-medium text-slate-800">Privacy Policy</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        Last updated: December 13, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-bold text-slate-950">
            1. Information We Do Not Collect
          </h2>
          <p className="mt-2">
            {SITE_NAME} does not require user registration, accounts, or logins.
            We do not collect personal information such as your name, email
            address, or payment details.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            2. Local Browser Processing
          </h2>
          <p className="mt-2">
            Files you upload to our Thumbnail Previewer or Color Palette
            Analyzer are processed entirely within your web browser using
            standard HTML5 Canvas and FileReader APIs. Your uploaded images are
            never transmitted to or stored on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            3. YouTube Thumbnail &amp; Metadata Proxy
          </h2>
          <p className="mt-2">
            When you enter a public YouTube video URL, our server proxies public
            thumbnail images from YouTube&apos;s CDN (<code>i.ytimg.com</code>)
            and public oEmbed metadata from <code>youtube.com/oembed</code> so
            your browser can download, convert, or analyze them without CORS
            errors. We do not log or build user profiles from the video IDs you
            inspect.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            4. Cookies, Analytics &amp; Advertising
          </h2>
          <p className="mt-2">
            We may use privacy-friendly analytics or third-party advertising
            networks (such as Google AdSense) in the future to keep {SITE_NAME}{" "}
            free. Third-party vendors may use cookies to serve ads based on
            prior visits to this or other websites. You can manage or opt out of
            personalized advertising through your browser settings or Google Ads
            Settings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-950">
            5. Changes to This Policy
          </h2>
          <p className="mt-2">
            We may update this Privacy Policy from time to time. Any changes
            will be reflected on this page with an updated revision date.
          </p>
        </section>
      </div>
    </div>
  );
}
