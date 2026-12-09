import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";

const processor = unified()
  .use(remarkParse)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeStringify);

const cache = new Map<string, string>();

/** Markdown (with the raw HTML kept from the original articles) to HTML. */
export function renderMarkdown(md: string | undefined): string {
  if (!md) return "";
  const hit = cache.get(md);
  if (hit !== undefined) return hit;
  const html = String(processor.processSync(md));
  cache.set(md, html);
  return html;
}

/** Plain text of a Markdown string (for search and descriptions). */
export function markdownToText(md: string | undefined): string {
  if (!md) return "";
  return renderMarkdown(md)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}
