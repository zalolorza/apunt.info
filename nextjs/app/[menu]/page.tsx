import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TagListing } from "@/components/Listings";
import { getTags, MENU_TAGS } from "@/lib/content";

type Params = { params: Promise<{ menu: string }> };

export function generateStaticParams() {
  return MENU_TAGS.map((menu) => ({ menu }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { menu } = await params;
  const t = getTags()[menu];
  return { title: t?.menu ? t.menu.charAt(0) + t.menu.slice(1).toLowerCase() : "Apunt" };
}

export default async function MenuTagPage({ params }: Params) {
  const { menu } = await params;
  if (!(MENU_TAGS as readonly string[]).includes(menu)) notFound();
  return <TagListing tag={menu} />;
}
