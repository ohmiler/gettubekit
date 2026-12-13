import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Wrench } from "lucide-react";
import { GuideArticle, GUIDES } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

interface GuideArticleViewProps {
  guide: GuideArticle;
  locale: "en" | "th";
}

export function GuideArticleView({ guide, locale }: GuideArticleViewProps) {
  const isThai = locale === "th";
  const content = guide[locale];
  const baseGuidesPath = isThai ? "/th/guides" : "/guides";
  const toolHref = isThai ? guide.toolThHref : guide.toolHref;
  const pageUrl = `${SITE_URL}${baseGuidesPath}/${guide.slug}`;

  const relatedGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.title,
    description: content.metaDescription,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: isThai ? "th" : "en",
    mainEntityOfPage: pageUrl,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={articleJsonLd} />

      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={isThai ? "/th" : "/"} className="hover:text-rose-600">
              {isThai ? "หน้าแรก" : "Home"}
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href={baseGuidesPath} className="hover:text-rose-600">
              {isThai ? "คู่มือครีเอเตอร์" : "Creator Guides"}
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-slate-800">{content.shortTitle}</li>
        </ol>
      </nav>

      <article>
        <header>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200/80">
            <BookOpen className="h-3.5 w-3.5" />
            {content.category}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {content.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {content.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-zinc-200 py-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {isThai ? "อัปเดตล่าสุด:" : "Updated:"} {guide.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {content.readTime}
            </span>
          </div>
        </header>

        {/* Interactive Tool CTA Box */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50/70 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
              <Wrench className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-950">
                {isThai ? "ลองใช้เครื่องมือจริงฟรี" : "Try the Free Interactive Tool"}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                {content.toolCtaText}
              </p>
            </div>
          </div>
          <Link
            href={toolHref}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700"
          >
            {content.toolLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Article Sections */}
        <div className="mt-10 space-y-10">
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                {section.heading}
              </h2>

              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-7 text-slate-700 sm:text-base"
                >
                  {p}
                </p>
              ))}

              {section.table && (
                <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-zinc-200 bg-zinc-50 text-slate-900">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header} className="px-4 py-3 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 text-slate-700">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0
                                  ? "font-semibold text-slate-900"
                                  : cIdx === 1
                                    ? "font-mono text-xs text-rose-700"
                                    : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.bullets && (
                <ul className="space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-slate-700">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      <FaqSection
        title={isThai ? "คำถามที่พบบ่อย" : "Frequently Asked Questions"}
        items={content.faqs}
      />

      {/* Related Guides */}
      <section className="mt-14 border-t border-zinc-200 pt-10">
        <h2 className="text-lg font-bold text-slate-950">
          {isThai ? "คู่มือครีเอเตอร์อื่น ๆ" : "More Creator Guides"}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {relatedGuides.map((rel) => {
            const relContent = rel[locale];
            return (
              <Link
                key={rel.slug}
                href={`${baseGuidesPath}/${rel.slug}`}
                className="group rounded-2xl border border-zinc-200 bg-white p-4 transition hover:border-rose-300"
              >
                <span className="text-[11px] font-semibold text-rose-600">
                  {relContent.category}
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-slate-950 group-hover:text-rose-600">
                  {relContent.shortTitle}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                  {relContent.summary}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
