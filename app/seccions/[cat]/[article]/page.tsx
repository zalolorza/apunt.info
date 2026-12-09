import type { Metadata } from "next";
import ArticlePage, { articleMetadata, findArticle } from "@/components/ArticlePage";
import { getArticle, getArticles } from "@/lib/content";

type Params = { params: Promise<{ cat: string; article: string }> };

export function generateStaticParams() {
  return getArticles()
    .filter((a) => a.category !== "general")
    .map((a) => ({ cat: a.category, article: `${a.id}-${a.slug}` }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { cat, article } = await params;
  return articleMetadata(getArticle(cat, article));
}

export default async function SectionArticle({ params }: Params) {
  const { cat, article } = await params;
  return <ArticlePage article={findArticle(cat, article)} />;
}
