import type { Metadata } from "next";
import { CategoryListing } from "@/components/Listings";

export const metadata: Metadata = { title: "General" };

export default function GeneralPage() {
  return <CategoryListing category="general" page={1} />;
}
