import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ThumbnailDownloader } from "@/components/tools/ThumbnailDownloader";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "ดาวน์โหลดปกคลิป YouTube HD ฟรี (JPG, PNG, WebP) — รองรับ Shorts",
  description:
    "เครื่องมือดาวน์โหลดรูปปกคลิป YouTube ความละเอียดสูง 1280×720 ฟรี ไม่ติดลายน้ำ รองรับคลิปปกติ, Shorts และโหลดหลายลิงก์พร้อมกัน แปลงไฟล์ JPG, PNG, WebP ได้ทันที",
  keywords: [
    "ดาวน์โหลดปกคลิป youtube",
    "โหลดปกคลิป youtube hd",
    "ดึงรูปปก youtube",
    "โหลดปก youtube shorts",
    "youtube thumbnail downloader ภาษาไทย",
  ],
  alternates: {
    canonical: `${SITE_URL}/th/youtube-thumbnail-downloader`,
    languages: {
      en: `${SITE_URL}/youtube-thumbnail-downloader`,
      th: `${SITE_URL}/th/youtube-thumbnail-downloader`,
      "x-default": `${SITE_URL}/youtube-thumbnail-downloader`,
    },
  },
};

const TH_FAQS = [
  {
    question: "ทำไมบางคลิปไม่มีขนาด 1280×720 (MaxRes)?",
    answer:
      "คลิปเก่าหรือคลิปที่อัปโหลดความละเอียดต่ำกว่า 720p อาจไม่ได้สร้างภาพปกขนาด 1280×720 ไว้บนเซิร์ฟเวอร์ YouTube ระบบของเราจะตรวจสอบให้อัตโนมัติและให้คุณโหลดขนาดที่ชัดที่สุดที่มีจริง (เช่น SD 640×480 หรือ HQ 480×360)",
  },
  {
    question: "แปลงปกคลิปเป็นไฟล์ PNG หรือ WebP ได้ไหม?",
    answer:
      "ได้ครับ เพียงเลือกปุ่ม PNG หรือ WebP ใต้ช่องวางลิงก์ก่อนกดดาวน์โหลด ระบบจะแปลงไฟล์ให้ทันทีในเบราว์เซอร์โดยไม่ลดคุณภาพ",
  },
];

export default function ThaiThumbnailDownloaderPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} ดาวน์โหลดปกคลิป YouTube`,
    url: `${SITE_URL}/th/youtube-thumbnail-downloader`,
    inLanguage: "th",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "THB" },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={appJsonLd} />

      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/th" className="hover:text-rose-600">
              หน้าแรก
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-slate-800">
            ดาวน์โหลดปกคลิป YouTube
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          ฟรี 100% · ไม่ติดลายน้ำ · JPG / PNG / WebP
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          ดาวน์โหลดปกคลิป YouTube (HD 1280×720)
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          วางลิงก์วิดีโอ YouTube หรือ Shorts เพื่อดึงรูปปกทุกขนาดตั้งแต่ HD
          1280×720 จนถึงภาพเฟรมจากในคลิป พร้อมแปลงเป็นไฟล์ JPG, PNG หรือ WebP
          ได้ทันที
        </p>
      </header>

      <section className="mt-8">
        <ThumbnailDownloader locale="th" />
      </section>

      <FaqSection title="คำถามที่พบบ่อย" items={TH_FAQS} />
    </div>
  );
}
