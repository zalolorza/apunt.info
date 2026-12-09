import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { getPage } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

export const metadata: Metadata = { title: "Avís legal" };

export default function AvisLegal() {
  const page = getPage("avis-legal")!;
  return (
    <SiteShell nav={null} breadcrumb={[{ label: "APUNT", href: "/" }, { label: page.breadcrumb }]}>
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
