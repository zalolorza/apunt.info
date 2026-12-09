import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { getPage } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

export const metadata: Metadata = { title: "Qui som" };

export default function QuiSom() {
  const page = getPage("quisom")!;
  return (
    <SiteShell nav="quisom" breadcrumb={[{ label: "APUNT", href: "/" }, { label: page.breadcrumb }]}>
      <article className="uk-article">
        <h1 className="uk-article-title">{page.title}</h1>
        <div
          className={page.justify ? "apunt-justify" : undefined}
          dangerouslySetInnerHTML={{ __html: renderMarkdown(page.body) }}
        />
      </article>
    </SiteShell>
  );
}
