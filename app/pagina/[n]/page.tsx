import type { Metadata } from "next";
import { HomeListing } from "@/components/Listings";
import { getArticles, HOME_PER_PAGE, pageCount } from "@/lib/content";

export function generateStaticParams() {
  const total = pageCount(getArticles().length, HOME_PER_PAGE);
  return Array.from({ length: total - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export const metadata: Metadata = { title: "Apunt - Bages, Berguedà i Solsonès" };

export default async function HomePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  return <HomeListing page={Number(n)} />;
}
