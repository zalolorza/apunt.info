import { type Article, getArticles, getCategories } from "@/lib/content";
import { markdownToText } from "@/lib/markdown";

export interface SearchHit {
  article: Article;
  categoryName: string;
  snippet: string;
  score: number;
}

interface Doc {
  article: Article;
  title: string;
  text: string;
  foldedTitle: string;
  foldedText: string;
}

/** Lowercase and strip accents, so "economia" finds "Economía" and "opinio" finds "Opinió". */
export function fold(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[·∙]/g, "")
    .toLowerCase();
}

let docs: Doc[] | null = null;
function index(): Doc[] {
  if (docs) return docs;
  docs = getArticles().map((article) => {
    const text = [markdownToText(article.intro), markdownToText(article.body)].filter(Boolean).join(" ");
    return {
      article,
      title: article.title,
      text,
      foldedTitle: fold(article.title),
      foldedText: fold(`${article.author ?? ""} ${text}`),
    };
  });
  return docs;
}

export function terms(query: string): string[] {
  return Array.from(
    new Set(
      fold(query)
        .split(/[^\p{L}\p{N}]+/u)
        .filter((t) => t.length >= 2),
    ),
  );
}

function snippet(doc: Doc, words: string[], length = 200): string {
  const pos = words
    .map((w) => doc.foldedText.indexOf(w))
    .filter((p) => p >= 0)
    .sort((a, b) => a - b)[0];
  // foldedText is prefixed with the author; map back roughly onto the plain text
  const offset = (doc.article.author ?? "").length + 1;
  const at = pos === undefined ? 0 : Math.max(0, pos - offset - 60);
  let s = doc.text.slice(at, at + length);
  if (at > 0) s = "…" + s.replace(/^\S*\s/, "");
  if (at + length < doc.text.length) s = s.replace(/\s\S*$/, "") + "…";
  return s;
}

/**
 * Every word must appear (Joomla's "all words" mode). Title matches rank first,
 * then the number of matches, then the newest article.
 */
export function search(query: string): SearchHit[] {
  const words = terms(query);
  if (words.length === 0) return [];
  const cats = getCategories();
  const hits: SearchHit[] = [];
  for (const doc of index()) {
    let score = 0;
    let all = true;
    for (const w of words) {
      const inTitle = doc.foldedTitle.includes(w);
      const count = doc.foldedText.split(w).length - 1;
      if (!inTitle && count === 0) {
        all = false;
        break;
      }
      score += (inTitle ? 10 : 0) + Math.min(count, 5);
    }
    if (!all) continue;
    if (doc.foldedTitle.includes(fold(query).trim())) score += 20;
    hits.push({
      article: doc.article,
      categoryName: cats[doc.article.category]?.name ?? "",
      snippet: snippet(doc, words),
      score,
    });
  }
  return hits.sort((a, b) => b.score - a.score || b.article.id - a.article.id);
}
