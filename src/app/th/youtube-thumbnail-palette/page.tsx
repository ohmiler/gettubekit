import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ColorPaletteAnalyzer } from "@/components/tools/ColorPaletteAnalyzer";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "ดูชุดสีจากปกคลิป YouTube — ดึงโค้ดสี HEX, RGB และ CSS ฟรี",
  description:
    "วิเคราะห์และดึงชุดสีเด่น (HEX, RGB, CSS Variables) จากปกคลิป YouTube หรือรูปภาพของคุณได้ในคลิกเดียว เพื่อศึกษาคู่สีที่ดึงดูดยอดคลิก",
  keywords: [
    "ดูชุดสีจากปกคลิป youtube",
    "ดึงโค้ดสีจากรูป youtube",
    "วิเคราะห์สีปกคลิป",
    "hex color picker youtube thumbnail",
  ],
  alternates: {
    canonical: `${SITE_URL}/th/youtube-thumbnail-palette`,
    languages: {
      en: `${SITE_URL}/youtube-thumbnail-palette`,
      th: `${SITE_URL}/th/youtube-thumbnail-palette`,
      "x-default": `${SITE_URL}/youtube-thumbnail-palette`,
    },
  },
};

const TH_FAQS = [
  {
    question: "เครื่องมือวิเคราะห์ชุดสีปกคลิปทำงานอย่างไร?",
    answer:
      "ระบบจะอ่านค่าสีของพิกเซลในรูปปกผ่าน HTML5 Canvas ภายในเบราว์เซอร์ของคุณ จัดกลุ่มโทนสีที่ใกล้เคียงกัน แล้วสรุปสีเด่น 6 อันดับแรกพร้อมโค้ด HEX, RGB และ CSS Variables ให้คัดลอกได้ทันที",
  },
  {
    question: "ทำไมครีเอเตอร์มืออาชีพถึงศึกษาชุดสีของปกคลิปยอดวิวสูง?",
    answer:
      "ปกคลิปที่มีอัตราคลิก (CTR) สูงมักใช้คู่สีที่มีคอนทราสต์ชัดเจน เช่น สีเหลืองหรือแดงสว่างตัดกับพื้นหลังสีเข้ม เพื่อให้ตัวแบบและข้อความเด้งสะดุดตาทันทีทั้งบนโหมดสว่างและโหมดมืด",
  },
];

export default function ThaiThumbnailPalettePage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} วิเคราะห์ชุดสีปกคลิป YouTube`,
    url: `${SITE_URL}/th/youtube-thumbnail-palette`,
    inLanguage: "th",
    applicationCategory: "DesignApplication",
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
            ดูชุดสีจากปกคลิป YouTube
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          เครื่องมือออกแบบ · HEX / RGB / CSS
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          ดูชุดสีจากปกคลิป YouTube
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          วางลิงก์คลิป YouTube หรืออัปโหลดรูปปกที่ออกแบบไว้เพื่อดึงชุดสีเด่นแบบ HEX, RGB และโค้ด CSS ได้ในคลิกเดียว
        </p>
      </header>

      <section className="mt-8">
        <Suspense
          fallback={
            <div className="h-64 animate-pulse rounded-2xl border border-zinc-200 bg-white" />
          }
        >
          <ColorPaletteAnalyzer locale="th" />
        </Suspense>
      </section>

      <FaqSection title="คำถามที่พบบ่อย" items={TH_FAQS} />
    </div>
  );
}
