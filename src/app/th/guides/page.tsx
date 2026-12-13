import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { GUIDES } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "คู่มือครีเอเตอร์ YouTube — ขนาดปกคลิป ปกช่อง คู่สี และเทคนิคเพิ่ม CTR",
  description: `รวมคู่มือทำช่อง YouTube แบบกระชับและใช้งานได้จริงจาก ${SITE_NAME}: ตารางขนาดปกคลิปและปกช่อง เช็กลิสต์ทดสอบปกก่อนลงจริง การเลือกคู่สี และโค้ดฝังคลิป`,
  alternates: {
    canonical: `${SITE_URL}/th/guides`,
    languages: {
      en: `${SITE_URL}/guides`,
      th: `${SITE_URL}/th/guides`,
      "x-default": `${SITE_URL}/guides`,
    },
  },
};

export default function ThaiGuidesIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/th" className="hover:text-rose-600">
              หน้าแรก
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-slate-800">คู่มือครีเอเตอร์</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
          <BookOpen className="h-3.5 w-3.5" />
          คู่มือใช้งานจริงสำหรับ YouTuber
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          คู่มือครีเอเตอร์ YouTube
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          รวมเทคนิคและตารางอ้างอิงที่ใช้งานได้จริง ทั้งขนาดปกคลิป ปกช่อง Safe
          Zone เช็กลิสต์ทดสอบปกก่อนลงจริง การเลือกคู่สี และวิธีสร้างลิงก์ระบุเวลา
        </p>
      </header>

      <section className="mt-10 grid gap-5 sm:grid-cols-2">
        {GUIDES.map((guide) => {
          const content = guide.th;
          return (
            <Link
              key={guide.slug}
              href={`/th/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition hover:border-rose-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 font-semibold text-rose-700">
                    {content.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {content.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold leading-snug text-slate-950 group-hover:text-rose-600">
                  {content.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {content.summary}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600">
                อ่านคู่มือ
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
