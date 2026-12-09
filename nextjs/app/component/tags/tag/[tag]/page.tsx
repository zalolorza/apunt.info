import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TagListing } from "@/components/Listings";
import { getTags } from "@/lib/content";

type Params = { params: Promise<{ tag: string }> };

export function generateStaticParams() {
  return Object.values(getTags())
    .filter((t) => !t.menu)
    .map((t) => ({ tag: t.key }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { tag } = await params;
  return { title: getTags()[tag]?.name ?? "Apunt" };
}

export default async function TagPage({ params }: Params) {
  const { tag } = await params;
  const t = getTags()[tag];
  if (!t || t.menu) notFound();
  return <TagListing tag={tag} />;
}
