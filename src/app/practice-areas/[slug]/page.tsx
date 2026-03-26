import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRACTICE_AREAS } from "@/lib/constants";
import {
  getPracticeAreaContent,
  getAllPracticeAreaSlugs,
} from "@/lib/practice-area-content";
import { PracticeAreaPageContent } from "./practice-area-content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPracticeAreaSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = getPracticeAreaContent(slug);

  if (!content) {
    return {
      title: "Practice Area | Pacheco Couceiro",
    };
  }

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: `https://pcinjury.com/practice-areas/${slug}`,
    },
  };
}

export default async function PracticeAreaPage({ params }: PageProps) {
  const { slug } = await params;
  const content = getPracticeAreaContent(slug);
  const practiceArea = PRACTICE_AREAS.find((pa) => pa.slug === slug);

  if (!content || !practiceArea) {
    notFound();
  }

  return <PracticeAreaPageContent content={content} practiceArea={practiceArea} />;
}
