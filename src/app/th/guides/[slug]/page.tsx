import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { GuideArticleView } from "@/components/GuideArticleView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.th.title,
    description: guide.th.metaDescription,
    alternates: {
      canonical: `${SITE_URL}/th/guides/${guide.slug}`,
      languages: {
        en: `${SITE_URL}/guides/${guide.slug}`,
        th: `${SITE_URL}/th/guides/${guide.slug}`,
        "x-default": `${SITE_URL}/guides/${guide.slug}`,
      },
    },
  };
}

export default async function ThaiGuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return <GuideArticleView guide={guide} locale="th" />;
}
