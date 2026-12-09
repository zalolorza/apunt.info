import type { Metadata } from "next";
import { CategoryListing } from "@/components/Listings";
import { articlesInCategory, pageCount, SECTION_PER_PAGE } from "@/lib/content";

export function generateStaticParams() {
  const total = pageCount(articlesInCategory("general").length, SECTION_PER_PAGE);
  return Array.from({ length: Math.max(1, total - 1) }, (_, i) => ({ n: String(i + 2) }));
}

export const metadata: Metadata = { title: "General" };

export default async function GeneralPagedPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  return <CategoryListing category="general" page={Number(n)} />;
}
