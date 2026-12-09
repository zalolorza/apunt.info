import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { load as loadYaml } from "js-yaml";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type ArchiveState = "full" | "intro" | "title";

export interface Article {
  id: number;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  author?: string;
  date?: string;
  created?: string;
  createdBy?: string;
  image?: string;
  fullImage?: string;
  justify: boolean;
  intro?: string;
  introJustify: boolean;
  archived: ArchiveState;
  originalUrl?: string;
  body: string;
  url: string;
}

export interface Category {
  key: string;
  name: string;
  path: string;
}

export interface Tag {
  key: string;
  name: string;
  path: string;
  /** Label of the top menu entry when the tag has its own menu item (NOTÍCIES...) */
  menu?: string;
}

export interface Page {
  key: string;
  title: string;
  breadcrumb: string;
  justify: boolean;
  body: string;
}

export const MENU_TAGS = ["noticiesapunt", "reportatges", "opinio", "entrevistes"] as const;
export const SECTION_KEYS = [
  "seccioeconomia",
  "secciolluitesidrets",
  "seccioterritori",
  "secciollibertats",
  "seccioinstitucions",
  "seccioexpressions",
] as const;

/** Articles per page in the blog layouts, as configured in the original Joomla site. */
export const HOME_PER_PAGE = 12;
export const SECTION_PER_PAGE = 5;
export const MORE_LINKS = 4;

export function articleUrl(category: string, id: number, slug: string): string {
  return category === "general" ? `/42-general/${id}-${slug}` : `/seccions/${category}/${id}-${slug}`;
}

export function categoryPath(key: string): string {
  return key === "general" ? "/42-general" : `/seccions/${key}`;
}

function str(v: unknown): string | undefined {
  if (v === undefined || v === null || v === "") return undefined;
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return String(v);
}

let articlesCache: Article[] | null = null;

/** All articles, newest first (Joomla ordered by creation, which follows the article id). */
export function getArticles(): Article[] {
  if (articlesCache) return articlesCache;
  const dir = path.join(CONTENT_DIR, "articles");
  const list: Article[] = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      const id = Number(data.id);
      const category = String(data.category);
      const slug = String(data.slug);
      return {
        id,
        title: String(data.title ?? ""),
        slug,
        category,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        author: str(data.author),
        date: str(data.date),
        created: str(data.created),
        createdBy: str(data.created_by),
        image: str(data.image),
        fullImage: str(data.full_image),
        justify: Boolean(data.justify),
        intro: str(data.intro),
        introJustify: Boolean(data.intro_justify),
        archived: (data.archived ?? "full") as ArchiveState,
        originalUrl: str(data.original_url),
        body: content,
        url: articleUrl(category, id, slug),
      };
    });
  list.sort((a, b) => b.id - a.id);
  articlesCache = list;
  return list;
}

export function getArticle(category: string, idSlug: string): Article | undefined {
  const id = Number.parseInt(idSlug, 10);
  return getArticles().find((a) => a.id === id && a.category === category);
}

export function getArticleById(id: number): Article | undefined {
  return getArticles().find((a) => a.id === id);
}

let categoriesCache: Record<string, Category> | null = null;
export function getCategories(): Record<string, Category> {
  if (categoriesCache) return categoriesCache;
  const raw = loadYaml(fs.readFileSync(path.join(CONTENT_DIR, "categories.yml"), "utf8")) as Record<
    string,
    { name: string }
  >;
  categoriesCache = Object.fromEntries(
    Object.entries(raw).map(([key, v]) => [key, { key, name: v.name, path: categoryPath(key) }]),
  );
  return categoriesCache;
}

let tagsCache: Record<string, Tag> | null = null;
export function getTags(): Record<string, Tag> {
  if (tagsCache) return tagsCache;
  const raw = loadYaml(fs.readFileSync(path.join(CONTENT_DIR, "tags.yml"), "utf8")) as Record<
    string,
    { name: string; path: string; menu?: string }
  >;
  tagsCache = Object.fromEntries(Object.entries(raw).map(([key, v]) => [key, { key, ...v }]));
  return tagsCache;
}

export function articlesInCategory(key: string): Article[] {
  return getArticles().filter((a) => a.category === key);
}

/** Tag listings were ordered by creation date, newest first. */
export function articlesWithTag(key: string): Article[] {
  const sortKey = (a: Article) => a.created ?? a.date ?? "";
  return getArticles()
    .filter((a) => a.tags.includes(key))
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)) || b.id - a.id);
}

export function latestArticles(n = 6): Article[] {
  return getArticles().slice(0, n);
}

export function getPage(key: string): Page | undefined {
  const file = path.join(CONTENT_DIR, "pages", `${key}.md`);
  if (!fs.existsSync(file)) return undefined;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    key,
    title: String(data.title ?? key),
    breadcrumb: String(data.breadcrumb ?? data.title ?? key),
    justify: Boolean(data.justify),
    body: content,
  };
}

export function pageCount(total: number, perPage: number): number {
  return Math.max(1, Math.ceil(total / perPage));
}
