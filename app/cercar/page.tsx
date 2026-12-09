import type { Metadata } from "next";
import { Suspense } from "react";
import SiteShell from "@/components/SiteShell";
import { formatDate } from "@/components/Articles";
import { search, terms } from "@/lib/search";

export const metadata: Metadata = { title: "Cercar" };

const PER_PAGE = 20;

type SP = Promise<{ [key: string]: string | string[] | undefined }>;

function one(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Wrap the searched words in <mark>, ignoring accents. */
function Highlight({ text, words }: { text: string; words: string[] }) {
  if (words.length === 0) return <>{text}</>;
  const folded = text.normalize("NFD");
  const pattern = new RegExp(
    `(${words.map((w) => escapeRe(w).split("").join("[\\u0300-\\u036f]*")).join("|")})`,
    "giu",
  );
  const parts = folded.split(pattern);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? <mark key={i}>{p.normalize("NFC")}</mark> : <span key={i}>{p.normalize("NFC")}</span>,
      )}
    </>
  );
}

async function Results({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = (one(sp.searchword) ?? "").trim();
  const page = Math.max(1, Number(one(sp.pagina)) || 1);
  const hits = q ? search(q) : [];
  const words = terms(q);
  const pages = Math.max(1, Math.ceil(hits.length / PER_PAGE));
  const shown = hits.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const href = (n: number) => `/cercar?searchword=${encodeURIComponent(q)}${n > 1 ? `&pagina=${n}` : ""}`;

  return (
    <>
      <form id="searchForm" className="uk-form uk-margin-bottom" action="/cercar" method="get">
        <fieldset>
          <input type="text" name="searchword" placeholder="cercar..." defaultValue={q} size={30} maxLength={200} />{" "}
          <button className="uk-button" type="submit">
            Cercar
          </button>
        </fieldset>
      </form>

      {q && (
        <p>
          {hits.length === 0
            ? "No s'han trobat resultats."
            : `Total: ${hits.length} ${hits.length === 1 ? "resultat trobat" : "resultats trobats"}.`}
        </p>
      )}
      {q && terms(q).length === 0 && <p>Escriu paraules de com a mínim 2 lletres.</p>}

      {shown.map((h) => {
        const when = h.article.date ?? h.article.created;
        return (
          <article key={h.article.id} className="uk-article">
            <h1 className="uk-article-title">
              <a href={h.article.url}>
                <Highlight text={h.article.title} words={words} />
              </a>
            </h1>
            <p className="uk-article-meta">
              {when && (
                <>
                  <time dateTime={when}>{formatDate(when)}</time>.{" "}
                </>
              )}
              {h.categoryName && h.article.category !== "general" && <>Publicat a {h.categoryName}.</>}
            </p>
            <p>
              <Highlight text={h.snippet} words={words} />
            </p>
          </article>
        );
      })}

      {pages > 1 && (
        <ul className="uk-pagination">
          {page > 1 && (
            <li>
              <a className="previous" href={href(page - 1)} title="Anterior">
                <i className="uk-icon-angle-left"></i>
              </a>
            </li>
          )}
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
            n === page ? (
              <li key={n} className="uk-active">
                <span>{n}</span>
              </li>
            ) : (
              <li key={n}>
                <a href={href(n)}>{n}</a>
              </li>
            ),
          )}
          {page < pages && (
            <li>
              <a className="next" href={href(page + 1)} title="Següent">
                <i className="uk-icon-angle-right"></i>
              </a>
            </li>
          )}
        </ul>
      )}
    </>
  );
}

export default function SearchPage({ searchParams }: { searchParams: SP }) {
  return (
    <SiteShell nav={null} breadcrumb={[{ label: "APUNT", href: "/" }, { label: "CERCAR" }]}>
      <h1 className="uk-article-title">Cercar</h1>
      <Suspense fallback={null}>
        <Results searchParams={searchParams} />
      </Suspense>
    </SiteShell>
  );
}
