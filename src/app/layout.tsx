import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Free YouTube Thumbnail Downloader & Creator Toolkit`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Download HD/4K YouTube thumbnails in JPG, PNG, or WebP, preview thumbnails on live YouTube feeds, extract color palettes, and build timestamp links — 100% free.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} — Free YouTube Thumbnail Downloader & Creator Toolkit`,
    description:
      "Fast, free YouTube creator tools: HD thumbnail downloader, live YouTube feed previewer, color palette analyzer, and timestamp link generator.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Free YouTube Thumbnail Downloader & Creator Toolkit`,
    description:
      "Download HD YouTube thumbnails in JPG/PNG/WebP, preview CTR on real feeds, and extract color palettes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Free YouTube creator toolkit for downloading HD thumbnails, previewing thumbnails on YouTube feeds, analyzing colors, and generating timestamp links.",
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-slate-900">
        <JsonLd data={websiteJsonLd} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
