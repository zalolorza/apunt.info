import { notFound } from "next/navigation";
import SiteShell, { type NavKey } from "@/components/SiteShell";
import { BlogItem, MoreLinks, Pagination, TagItem } from "@/components/Articles";
import {
  articlesInCategory,
  articlesWithTag,
  getArticles,
  getCategories,
  getTags,
  HOME_PER_PAGE,
  MORE_LINKS,
  pageCount,
  SECTION_PER_PAGE,
} from "@/lib/content";

/** Home page: two columns, articles placed across (1st left, 2nd right, ...). */
export function HomeListing({ page }: { page: number }) {
  const all = getArticles();
  const total = pageCount(all.length, HOME_PER_PAGE);
  if (page < 1 || page > total) notFound();
  const items = all.slice((page - 1) * HOME_PER_PAGE, page * HOME_PER_PAGE);
  const more = all.slice(page * HOME_PER_PAGE, page * HOME_PER_PAGE + MORE_LINKS);
  const cols = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
  return (
    <SiteShell nav="home" breadcrumb={[{ label: "APUNT" }]}>
      <div className="uk-grid" data-uk-grid-match="" data-uk-grid-margin="">
        {cols.map((col, i) => (
          <div key={i} className="uk-width-medium-1-2">
            {col.map((a) => (
              <BlogItem key={a.id} article={a} />
            ))}
          </div>
        ))}
      </div>
      <MoreLinks articles={more} panel={false} />
      <Pagination base="/" page={page} total={total} />
    </SiteShell>
  );
}

/** Section page: one leading article, then the rest in a single column. */
export function CategoryListing({ category, page }: { category: string; page: number }) {
  const cat = getCategories()[category];
  if (!cat) notFound();
  const all = articlesInCategory(category);
  const total = pageCount(all.length, SECTION_PER_PAGE);
  if (page < 1 || page > total) notFound();
  const items = all.slice((page - 1) * SECTION_PER_PAGE, page * SECTION_PER_PAGE);
  const more = all.slice(page * SECTION_PER_PAGE, page * SECTION_PER_PAGE + MORE_LINKS);
  const [leading, ...rest] = items;
  const breadcrumb =
    category === "general"
      ? [{ label: "APUNT", href: "/" }, { label: "GENERAL" }]
      : [{ label: "APUNT", href: "/" }, { label: "SECCIONS" }, { label: cat.name }];
  return (
    <SiteShell nav={category === "general" ? null : (category as NavKey)} breadcrumb={breadcrumb} sidebar={category !== "general"}>
      {leading && (
        <div className="uk-grid tm-leading-article">
          <div className="uk-width-1-1">
            <BlogItem article={leading} />
          </div>
        </div>
      )}
      {rest.length > 0 && (
        <div className="uk-grid" data-uk-grid-match="" data-uk-grid-margin="">
          <div className="uk-width-medium-1-1">
            {rest.map((a) => (
              <BlogItem key={a.id} article={a} />
            ))}
          </div>
        </div>
      )}
      <MoreLinks articles={more} panel />
      <Pagination base={cat.path} page={page} total={total} />
    </SiteShell>
  );
}

/** Tag listing: every article with the tag on one page, as the original did. */
export function TagListing({ tag }: { tag: string }) {
  const t = getTags()[tag];
  if (!t) notFound();
  const items = articlesWithTag(tag);
  const isMenu = Boolean(t.menu);
  return (
    <SiteShell
      nav={isMenu ? (tag as NavKey) : null}
      breadcrumb={isMenu ? [{ label: "APUNT", href: "/" }, { label: t.menu! }] : [{ label: "APUNT" }]}
      sidebar={isMenu}
    >
      <div className="uk-clearfix uk-margin"></div>
      {items.map((a) => (
        <TagItem key={a.id} article={a} />
      ))}
    </SiteShell>
  );
}
