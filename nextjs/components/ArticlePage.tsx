import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell, { type NavKey } from "@/components/SiteShell";
import { FullArticle } from "@/components/Articles";
import { type Article, getArticle, getCategories } from "@/lib/content";
import { markdownToText } from "@/lib/markdown";

export function articleMetadata(a: Article | undefined): Metadata {
  if (!a) return {};
  const text = markdownToText(a.intro ?? a.body);
  return {
    title: a.title,
    description: text.slice(0, 200) || undefined,
    openGraph: a.image ? { images: [a.image] } : undefined,
  };
}

export function findArticle(category: string, idSlug: string): Article {
  const a = getArticle(category, idSlug);
  if (!a) notFound();
  return a;
}

export default function ArticlePage({ article: a }: { article: Article }) {
  const cat = getCategories()[a.category];
  const breadcrumb =
    a.category === "general"
      ? [{ label: "APUNT", href: "/" }, { label: "GENERAL", href: "/42-general" }, { label: a.title }]
      : [
          { label: "APUNT", href: "/" },
          { label: "SECCIONS" },
          { label: cat?.name ?? a.category, href: cat?.path },
          { label: a.title },
        ];
  return (
    <SiteShell nav={a.category === "general" ? null : (a.category as NavKey)} breadcrumb={breadcrumb} sidebar={a.category !== "general"}>
      <FullArticle article={a} />
    </SiteShell>
  );
}
