import { type Article, getTags } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

const MONTHS = [
  "Gener", "Febrer", "Març", "Abril", "Maig", "Juny",
  "Juliol", "Agost", "Setembre", "Octubre", "Novembre", "Desembre",
];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** The teaser shown in listings: the separate intro text, or the archived text itself. */
function introOf(a: Article): { html: string; justify: boolean } {
  if (a.intro) return { html: renderMarkdown(a.intro), justify: a.introJustify };
  if (a.archived === "intro") return { html: renderMarkdown(a.body), justify: a.justify };
  return { html: "", justify: false };
}

function Html({ html, justify }: { html: string; justify: boolean }) {
  return <div className={justify ? "apunt-justify" : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Article as shown in the blog layouts (home page and sections). */
export function BlogItem({ article: a }: { article: Article }) {
  const intro = introOf(a);
  return (
    <article className="uk-article" data-permalink={a.url}>
      {a.image && (
        <a href={a.url} title="">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.image} alt="" />
        </a>
      )}
      <h1 className="uk-article-title">
        <a href={a.url} title={a.title}>
          {a.title}
        </a>
      </h1>
      <Html {...intro} />
    </article>
  );
}

/** Article as shown in the tag listings (Notícies, Opinió, tags...). */
export function TagItem({ article: a }: { article: Article }) {
  const intro = introOf(a);
  const when = a.created ?? a.date;
  return (
    <article className="uk-article">
      <h1 className="uk-article-title">
        <a href={a.url} title={a.title}>
          {a.title}
        </a>
      </h1>
      {a.image && (
        <a className="uk-align-" href={a.url} title="">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.image} alt="" />
        </a>
      )}
      <Html {...intro} />
      {when && (
        <p className="uk-article-meta">
          Escrit per {a.createdBy ?? "Apunt"} a{" "}
          <time dateTime={when}>{formatDate(when)}</time>.
        </p>
      )}
    </article>
  );
}

function NotArchived({ article: a }: { article: Article }) {
  const what =
    a.archived === "intro"
      ? "La Wayback Machine no va desar el text complet d'aquest article; només se'n conserva el títol i l'entradeta que apareixien als llistats."
      : "La Wayback Machine no va desar aquest article.";
  const wayback = a.originalUrl
    ? `https://web.archive.org/web/*/${a.originalUrl.replace(/^https?:\/\//, "")}*`
    : undefined;
  return (
    <div className="uk-alert uk-alert-warning">
      <strong>Article no arxivat.</strong> {what}{" "}
      {wayback && <a href={wayback}>Comprova-ho a la Wayback Machine</a>}
    </div>
  );
}

/** Full article page. */
export function FullArticle({ article: a }: { article: Article }) {
  const tags = getTags();
  const tagLinks = a.tags.map((k) => tags[k]).filter(Boolean);
  return (
    <article className="uk-article" data-permalink={a.url}>
      {a.fullImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={a.fullImage} alt="" />
      )}
      <h1 className="uk-article-title">{a.title}</h1>
      {a.archived === "full" ? (
        <Html html={renderMarkdown(a.body)} justify={a.justify} />
      ) : (
        <>
          {a.archived === "intro" && a.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={a.image} alt="" />
          )}
          <Html html={renderMarkdown(a.body)} justify={a.justify} />
          <NotArchived article={a} />
        </>
      )}
      {tagLinks.length > 0 && (
        <p>
          Etiquetes:{" "}
          {tagLinks.map((t, i) => (
            <span key={t.key}>
              {i > 0 && ", "}
              <a href={t.path}>{t.name}</a>
            </span>
          ))}
        </p>
      )}
    </article>
  );
}

/** "Més articles..." links after a blog listing. */
export function MoreLinks({ articles, panel }: { articles: Article[]; panel: boolean }) {
  if (articles.length === 0) return null;
  const list = (
    <ul className="uk-list">
      {articles.map((a) => (
        <li key={a.id}>
          <a href={a.url}>{a.title}</a>
        </li>
      ))}
    </ul>
  );
  if (!panel)
    return (
      <>
        <h3>Més articles...</h3>
        {list}
      </>
    );
  return (
    <div className="uk-grid">
      <div className="uk-width-1-1">
        <div className="uk-panel uk-panel-header">
          <h3 className="uk-panel-title">Més articles...</h3>
          {list}
        </div>
      </div>
    </div>
  );
}

/** Joomla's pagination (10 page numbers around the current page). */
export function Pagination({ base, page, total }: { base: string; page: number; total: number }) {
  if (total <= 1) return null;
  const href = (n: number) => (n <= 1 ? base : `${base === "/" ? "" : base}/pagina/${n}`);
  let start = Math.max(1, page - 5);
  let stop = start + 9;
  if (stop > total) {
    stop = total;
    start = Math.max(1, stop - 9);
  }
  const nums = [];
  for (let n = start; n <= stop; n++) nums.push(n);
  return (
    <ul className="uk-pagination">
      {page > 1 && (
        <>
          <li>
            <a className="first" href={href(1)} title="Inici">
              <i className="uk-icon-angle-double-left"></i>
            </a>
          </li>
          <li>
            <a className="previous" href={href(page - 1)} title="Anterior">
              <i className="uk-icon-angle-left"></i>
            </a>
          </li>
        </>
      )}
      {nums.map((n) =>
        n === page ? (
          <li key={n} className="uk-active">
            <span>{n}</span>
          </li>
        ) : (
          <li key={n}>
            <a className="" href={href(n)} title="">
              {n}
            </a>
          </li>
        ),
      )}
      {page < total && (
        <>
          <li>
            <a className="next" href={href(page + 1)} title="Següent">
              <i className="uk-icon-angle-right"></i>
            </a>
          </li>
          <li>
            <a className="last" href={href(total)} title="Final">
              <i className="uk-icon-angle-double-right"></i>
            </a>
          </li>
        </>
      )}
    </ul>
  );
}
