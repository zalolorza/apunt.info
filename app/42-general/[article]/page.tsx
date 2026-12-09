import type { Metadata } from "next";
import ArticlePage, { articleMetadata, findArticle } from "@/components/ArticlePage";
import { getArticle, getArticles } from "@/lib/content";

type Params = { params: Promise<{ article: string }> };

export function generateStaticParams() {
  return getArticles()
    .filter((a) => a.category === "general")
    .map((a) => ({ article: `${a.id}-${a.slug}` }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { article } = await params;
  return articleMetadata(getArticle("general", article));
}

export default async function GeneralArticle({ params }: Params) {
  const { article } = await params;
  return <ArticlePage article={findArticle("general", article)} />;
}
