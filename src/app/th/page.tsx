import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Eye,
  Palette,
  Clock,
  LayoutTemplate,
  Zap,
} from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { ThumbnailDownloader } from "@/components/tools/ThumbnailDownloader";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "ดาวน์โหลดปกคลิป YouTube ฟรี & ชุดเครื่องมือครีเอเตอร์",
  description:
    "ดาวน์โหลดรูปปกคลิป YouTube ระดับ HD 1280×720 และ Shorts ฟรี รองรับไฟล์ JPG, PNG, WebP พร้อมเครื่องมือจำลองหน้าฟีด YouTube และดูชุดสีปกคลิป",
  keywords: [
    "ดาวน์โหลดปกคลิป youtube",
    "โหลดรูปปก youtube",
    "ดึงปกคลิป youtube hd",
    "ดาวน์โหลด thumbnail youtube",
    "เครื่องมือ youtuber ฟรี",
  ],
  alternates: {
    canonical: `${SITE_URL}/th`,
    languages: {
      en: SITE_URL,
      th: `${SITE_URL}/th`,
      "x-default": SITE_URL,
    },
  },
};

const TH_FAQS = [
  {
    question: "ดาวน์โหลดรูปปกคลิป YouTube ยังไงให้ได้ภาพชัดสุด (HD)?",
    answer:
      "แค่วางลิงก์คลิป YouTube หรือ Shorts ลงในช่องด้านบนแล้วกด 'ดึงรูปปกคลิป' จากนั้นเลือกไฟล์ที่ต้องการ (JPG, PNG หรือ WebP) แล้วกดดาวน์โหลดที่ขนาด Max Resolution (1280×720) ได้ทันทีครับ",
  },
  {
    question: "รองรับคลิป YouTube Shorts หรือดาวน์โหลดหลายลิงก์พร้อมกันไหม?",
    answer:
      "รองรับครบทั้งลิงก์คลิปปกติ, youtu.be, YouTube Shorts และ Live รวมถึงมีโหมด 'หลายลิงก์พร้อมกัน' สำหรับวางหลายคลิปในครั้งเดียวครับ",
  },
  {
    question: "ใช้งานฟรีไหม ต้องสมัครสมาชิกหรือเปล่า?",
    answer:
      "ใช้งานฟรี 100% ไม่มีลายน้ำ ไม่ต้องสมัครสมาชิก และแปลงไฟล์ PNG/WebP ภายในเบราว์เซอร์ของคุณโดยตรงครับ",
  },
];

export default function ThaiHomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
          <Zap className="h-3.5 w-3.5" />
          ชุดเครื่องมือ YouTube ฟรีสำหรับครีเอเตอร์
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          ดาวน์โหลดปกคลิป YouTube ระดับ HD{" "}
          <span className="text-rose-600">และเช็คปกก่อนลงจริง</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          ดึงรูปปก YouTube และ Shorts ความละเอียดสูงสุด 1280×720 แปลงเป็น JPG,
          PNG หรือ WebP ได้ทันที พร้อมเครื่องมือจำลองหน้าฟีดและดูชุดสีปกคลิป
        </p>
      </section>

      <section className="mx-auto mt-10 max-w-4xl">
        <ThumbnailDownloader locale="th" />
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/th/youtube-thumbnail-downloader"
          className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300"
        >
          <Download className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
            ดาวน์โหลดปกคลิป YouTube
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            ดึงภาพปก HD / SD / Shorts พร้อมแปลงไฟล์ JPG, PNG, WebP
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
            เปิดใช้งาน <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/th/youtube-thumbnail-preview"
          className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300"
        >
          <Eye className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
            จำลองหน้าฟีด YouTube
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            ลองอัปโหลดปกและชื่อคลิปเทียบคู่แข่งทั้งมือถือ คอม และ Dark Mode
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
            เปิดใช้งาน <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/th/youtube-thumbnail-palette"
          className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300"
        >
          <Palette className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
            ดูชุดสีจากปกคลิป
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            ดึงโค้ดสี HEX / RGB และ CSS จากปกคลิปยอดวิวสูงในคลิกเดียว
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
            เปิดใช้งาน <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/th/youtube-timestamp-link-generator"
          className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300"
        >
          <Clock className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
            สร้างลิงก์ระบุเวลา (Timestamp)
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            สร้างลิงก์เปิดคลิปตรงวินาทีที่ต้องการ พร้อมโค้ดฝังเว็บแบบ Responsive
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
            เปิดใช้งาน <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/th/youtube-banner-preview"
          className="group rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-rose-300"
        >
          <LayoutTemplate className="h-5 w-5 text-rose-600" />
          <h2 className="mt-3 text-sm font-bold text-slate-950 group-hover:text-rose-600">
            เช็กกรอบปกช่อง YouTube
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            ทดสอบปกช่อง 2560×1440 ทั้งมือถือ คอม TV พร้อมดาวน์โหลดเทมเพลต PNG
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-rose-600">
            เปิดใช้งาน <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </section>

      <FaqSection title="คำถามที่พบบ่อย" items={TH_FAQS} />
    </div>
  );
}
