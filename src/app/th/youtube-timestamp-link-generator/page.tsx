import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TimestampGenerator } from "@/components/tools/TimestampGenerator";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "สร้างลิงก์ YouTube ระบุเวลาเริ่ม (Timestamp) & โค้ดฝังเว็บ Responsive",
  description:
    "สร้างลิงก์แชร์คลิป YouTube ที่เปิดตรงวินาทีที่ต้องการทั้งแบบลิงก์สั้น youtu.be และลิงก์เต็ม พร้อมโค้ด HTML ฝังคลิปแบบ Responsive (youtube-nocookie) ฟรี",
  keywords: [
    "สร้างลิงก์ youtube ระบุเวลา",
    "ลิงก์ youtube เริ่มนาทีที่ต้องการ",
    "youtube timestamp link ภาษาไทย",
    "โค้ดฝัง youtube responsive",
  ],
  alternates: {
    canonical: `${SITE_URL}/th/youtube-timestamp-link-generator`,
    languages: {
      en: `${SITE_URL}/youtube-timestamp-link-generator`,
      th: `${SITE_URL}/th/youtube-timestamp-link-generator`,
      "x-default": `${SITE_URL}/youtube-timestamp-link-generator`,
    },
  },
};

const TH_FAQS = [
  {
    question: "สร้างลิงก์ YouTube ให้เปิดตรงนาทีและวินาทีที่ต้องการได้ยังไง?",
    answer:
      "เพียงวางลิงก์คลิป YouTube ด้านบน แล้วกรอกชั่วโมง นาที และวินาทีที่ต้องการ จากนั้นกดคัดลอกลิงก์สั้น (youtu.be/?t=...) หรือลิงก์เต็ม (watch?v=...&t=...s) ไปแชร์ได้ทันที",
  },
  {
    question: "ทำไมโค้ดฝังคลิปถึงใช้โดเมน youtube-nocookie.com?",
    answer:
      "โหมด Privacy-Enhanced (youtube-nocookie.com) ช่วยป้องกันไม่ให้ YouTube เก็บคุกกี้ติดตามผู้เข้าชมเว็บไซต์ของคุณจนกว่าผู้ใช้จะกดเล่นวิดีโอ เหมาะกับเว็บที่ใส่ใจความเป็นส่วนตัวและรองรับ PDPA/GDPR",
  },
];

export default function ThaiTimestampGeneratorPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} สร้างลิงก์ระบุเวลาและโค้ดฝัง YouTube`,
    url: `${SITE_URL}/th/youtube-timestamp-link-generator`,
    inLanguage: "th",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "THB" },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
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
            สร้างลิงก์ระบุเวลา (Timestamp)
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          ลิงก์ระบุเวลา · โค้ดฝังแบบ Responsive
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          สร้างลิงก์ระบุเวลา (Timestamp) &amp; โค้ดฝัง YouTube
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          สร้างลิงก์แชร์คลิป YouTube ที่กระโดดไปเริ่มตรงวินาทีที่ต้องการได้ทันที พร้อมโค้ด HTML ฝังวิดีโอแบบ Responsive ที่ปรับขนาดตามหน้าจออัตโนมัติ
        </p>
      </header>

      <section className="mt-8">
        <TimestampGenerator locale="th" />
      </section>

      <FaqSection title="คำถามที่พบบ่อย" items={TH_FAQS} />
    </div>
  );
}
