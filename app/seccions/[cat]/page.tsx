import type { Metadata } from "next";
import { CategoryListing } from "@/components/Listings";
import { getCategories, SECTION_KEYS } from "@/lib/content";

export function generateStaticParams() {
  return SECTION_KEYS.map((cat) => ({ cat }));
}

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params;
  return { title: getCategories()[cat]?.name ?? "Apunt" };
}

export default async function SectionPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  return <CategoryListing category={cat} page={1} />;
}
