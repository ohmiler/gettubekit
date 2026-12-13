import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ThumbnailPreviewer } from "@/components/tools/ThumbnailPreviewer";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "จำลองหน้าฟีด YouTube — ทดสอบปกคลิปและชื่อคลิปก่อนลงจริง",
  description:
    "เครื่องมือจำลองหน้าฟีด YouTube ฟรี ลองอัปโหลดรูปปกคลิปหรือวางลิงก์ YouTube เพื่อเช็กความโดดเด่นเทียบคู่แข่งทั้งบนคอมพิวเตอร์ มือถือ แถบแนะนำ และโหมดมืด (Dark Mode)",
  keywords: [
    "จำลองหน้าฟีด youtube",
    "ทดสอบปกคลิป youtube",
    "เช็กปกคลิป youtube ก่อนลงจริง",
    "พรีวิวปก youtube",
    "youtube thumbnail preview ภาษาไทย",
  ],
  alternates: {
    canonical: `${SITE_URL}/th/youtube-thumbnail-preview`,
    languages: {
      en: `${SITE_URL}/youtube-thumbnail-preview`,
      th: `${SITE_URL}/th/youtube-thumbnail-preview`,
      "x-default": `${SITE_URL}/youtube-thumbnail-preview`,
    },
  },
};

const TH_FAQS = [
  {
    question: "ทำไมควรทดสอบปกคลิป YouTube ก่อนกดเผยแพร่?",
    answer:
      "ผู้ชมส่วนใหญ่เห็นปกคลิปในขนาดเล็กบนหน้าจอมือถือหรือแถบคลิปแนะนำ การลองวางปกเทียบกับคลิปอื่นช่วยให้เช็กได้ว่าข้อความอ่านออกไหม โดนแถบเวลาบังหรือเปล่า และสีสันเด่นพอใน Dark Mode หรือไม่",
  },
  {
    question: "รูปปกที่อัปโหลดเข้ามาจะถูกเก็บบนเซิร์ฟเวอร์ไหม?",
    answer:
      "ไม่เก็บครับ รูปที่อัปโหลดทั้งหมดจะถูกอ่านและแสดงผลภายในเบราว์เซอร์ของคุณโดยตรง ไม่มีการอัปโหลดไฟล์ออกไปยังเซิร์ฟเวอร์ภายนอก",
  },
  {
    question: "ความยาวชื่อคลิป YouTube ที่เหมาะสมควรกี่ตัวอักษร?",
    answer:
      "แนะนำให้อยู่ในช่วง 45–60 ตัวอักษร เพื่อไม่ให้คำสำคัญถูกตัดเป็นจุดไข่ปลา (...) บนหน้าจอมือถือและแถบคลิปแนะนำด้านข้าง",
  },
];

export default function ThaiThumbnailPreviewPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} จำลองหน้าฟีด YouTube`,
    url: `${SITE_URL}/th/youtube-thumbnail-preview`,
    inLanguage: "th",
    applicationCategory: "DesignApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "THB" },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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
            จำลองหน้าฟีด YouTube
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          จำลองฟีดจริง · โหมดสว่าง &amp; โหมดมืด
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          จำลองหน้าฟีด YouTube (ทดสอบปกคลิป &amp; ชื่อคลิป)
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          อัปโหลดรูปปกที่ออกแบบไว้หรือวางลิงก์ YouTube เพื่อดูว่าปกและชื่อคลิปของคุณโดดเด่นแค่ไหนบนหน้าฟีดคอมพิวเตอร์ มือถือ และแถบคลิปแนะนำ ทั้งในโหมดสว่างและโหมดมืด
        </p>
      </header>

      <section className="mt-8">
        <Suspense
          fallback={
            <div className="h-96 animate-pulse rounded-2xl border border-zinc-200 bg-white" />
          }
        >
          <ThumbnailPreviewer locale="th" />
        </Suspense>
      </section>

      <FaqSection title="คำถามที่พบบ่อย" items={TH_FAQS} />
    </div>
  );
}
