import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { BannerSafeZonePreviewer } from "@/components/tools/BannerSafeZonePreviewer";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "เช็กกรอบปกช่อง YouTube (Safe Zone 2560×1440) & ดาวน์โหลดเทมเพลต PNG ฟรี",
  description:
    "ทดสอบรูปปกช่อง YouTube (Channel Banner) ขนาด 2560×1440 ว่าโดนตัดขอบไหมทั้งบนมือถือ (1546×423), แท็บเล็ต, คอมพิวเตอร์ และ TV พร้อมดาวน์โหลดเทมเพลตกรอบ Safe Zone PNG ฟรี",
  keywords: [
    "ขนาดปกช่อง youtube",
    "เช็กกรอบปกช่อง youtube",
    "youtube banner safe zone ภาษาไทย",
    "เทมเพลตปกช่อง youtube 2560x1440",
    "ทดสอบปกช่อง youtube",
  ],
  alternates: {
    canonical: `${SITE_URL}/th/youtube-banner-preview`,
    languages: {
      en: `${SITE_URL}/youtube-banner-preview`,
      th: `${SITE_URL}/th/youtube-banner-preview`,
      "x-default": `${SITE_URL}/youtube-banner-preview`,
    },
  },
};

const TH_FAQS = [
  {
    question: "ขนาดปกช่อง YouTube (Channel Banner) ที่ถูกต้องคือเท่าไหร่?",
    answer:
      "YouTube แนะนำให้อัปโหลดภาพขนาด 2560 × 1440 พิกเซล (อัตราส่วน 16:9 ขนาดไฟล์ไม่เกิน 6 MB) โดยมีขนาดขั้นต่ำ 2048 × 1152 พิกเซล และควรวางข้อความหรือโลโก้สำคัญทั้งหมดไว้ตรงกลางภายในกรอบ 1546 × 423 พิกเซล",
  },
  {
    question: "ทำไมปกช่อง YouTube เปิดบนมือถือแล้วโดนตัดขอบซ้ายขวา?",
    answer:
      "YouTube จะครอปภาพปกช่องต่างกันตามอุปกรณ์ครับ: หน้าจอ TV เห็นเต็ม 2560×1440, คอมพิวเตอร์เห็นแถบกลาง 2560×423, แท็บเล็ตเห็น 1855×423 ส่วนมือถือจะเห็นเฉพาะกรอบกลาง 1546×423 เท่านั้น",
  },
  {
    question: "เอาเทมเพลต PNG ที่ดาวน์โหลดไปใช้ใน Canva หรือ Photoshop ได้เลยไหม?",
    answer:
      "ได้เลยครับ กดปุ่ม 'ดาวน์โหลดเทมเพลต PNG (2560×1440)' แล้วนำไฟล์ไปวางเป็นเลเยอร์ไกด์ใน Canva, Photoshop หรือ Figma เพื่อจัดตำแหน่งข้อความให้อยู่ในโซนปลอดภัยสีเขียวได้ทันที",
  },
];

export default function ThaiBannerPreviewPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} เช็กกรอบปกช่อง YouTube (Safe Zone)`,
    url: `${SITE_URL}/th/youtube-banner-preview`,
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
            เช็กกรอบปกช่อง YouTube (Safe Zone)
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          ขนาดมาตรฐาน 2560×1440 · พรีวิวคอม มือถือ และ TV
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          เช็กกรอบปกช่อง YouTube (Banner Safe-Zone)
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          อัปโหลดรูปปกช่อง YouTube เพื่อเช็กก่อนลงจริงว่าข้อความและโลโก้ไม่โดนตัดขอบบนมือถือ แท็บเล็ต คอมพิวเตอร์ และ TV พร้อมดาวน์โหลดเทมเพลตกรอบ Safe Zone ขนาด 2560×1440 ฟรี
        </p>
      </header>

      <section className="mt-8">
        <BannerSafeZonePreviewer locale="th" />
      </section>

      <FaqSection title="คำถามที่พบบ่อย" items={TH_FAQS} />
    </div>
  );
}
