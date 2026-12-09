import type { Metadata } from "next";
import { CategoryListing } from "@/components/Listings";
import { articlesInCategory, getCategories, pageCount, SECTION_KEYS, SECTION_PER_PAGE } from "@/lib/content";

export function generateStaticParams() {
  return SECTION_KEYS.flatMap((cat) => {
    const total = pageCount(articlesInCategory(cat).length, SECTION_PER_PAGE);
    return Array.from({ length: total - 1 }, (_, i) => ({ cat, n: String(i + 2) }));
  });
}

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params;
  return { title: getCategories()[cat]?.name ?? "Apunt" };
}

export default async function SectionPagedPage({ params }: { params: Promise<{ cat: string; n: string }> }) {
  const { cat, n } = await params;
  return <CategoryListing category={cat} page={Number(n)} />;
}
