import { getCategories, latestArticles, SECTION_KEYS } from "@/lib/content";

export type NavKey =
  | "home"
  | "quisom"
  | "noticiesapunt"
  | "reportatges"
  | "opinio"
  | "entrevistes"
  | (typeof SECTION_KEYS)[number]
  | null;

export type Crumb = { label: string; href?: string };

const MENU: { key: NavKey; label: string; href: string }[] = [
  { key: "home", label: "INICI", href: "/" },
  { key: "quisom", label: "QUI SOM", href: "/quisom" },
  { key: "noticiesapunt", label: "NOTÍCIES", href: "/noticiesapunt" },
  { key: "reportatges", label: "REPORTATGES", href: "/reportatges" },
  { key: "opinio", label: "OPINIÓ", href: "/opinio" },
  { key: "entrevistes", label: "ENTREVISTES", href: "/entrevistes" },
];

const SEARCH_OPTIONS =
  "{'source': '/api/search', 'param': 'searchword', 'method': 'get', 'msgResultsHeader': 'Resultats de la cerca', 'msgMoreResults': 'Més resultats', 'msgNoResults': 'No s\\'han trobat resultats', flipDropdown: 1}";

function cls(active: boolean, base?: string) {
  const c = [base, active ? "uk-active" : null].filter(Boolean).join(" ");
  return c || undefined;
}

function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <ul className="uk-breadcrumb">
      {items.map((c, i) =>
        i === items.length - 1 ? (
          <li key={i} className="uk-active">
            <span>{c.label}</span>
          </li>
        ) : (
          <li key={i}>{c.href ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}</li>
        ),
      )}
    </ul>
  );
}

function Sidebar() {
  return (
    <aside className="tm-sidebar-a uk-width-medium-3-10">
      <div className="uk-panel uk-panel-box uk-panel-box-primary">
        <h3 className="uk-panel-title">DARRERES PUBLICACIONS</h3>
        <ul className="uk-list uk-list-line">
          {latestArticles(6).map((a) => (
            <li key={a.id}>
              <a href={a.url}>{a.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function SiteShell({
  nav,
  breadcrumb,
  sidebar = false,
  children,
}: {
  nav: NavKey;
  breadcrumb: Crumb[];
  sidebar?: boolean;
  children: React.ReactNode;
}) {
  const sections = SECTION_KEYS.map((k) => getCategories()[k]);
  const inSection = (SECTION_KEYS as readonly string[]).includes(nav ?? "");

  return (
    <>
      <div className="tm-toolbar uk-clearfix">
        <div className="uk-container uk-container-center">
          <div className="uk-panel uk-panel-blank">
            <h5 style={{ textAlign: "center", color: "#999999" }}>
              <strong>
                Portal de comunicació del Bages, Berguedà i Solsonès
                <br />
              </strong>
            </h5>
          </div>
        </div>
      </div>

      <nav className="tm-navbar">
        <div className="uk-container uk-container-center">
          <div className="tm-navbar-center">
            <div className="tm-nav-logo uk-hidden-small">
              <a className="tm-logo uk-hidden-small" href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/apuntLOGO_inici.png" alt="" width={378} height={103} />
              </a>
            </div>

            <div className="tm-nav uk-hidden-small">
              <div className="tm-nav-wrapper">
                <ul className="uk-navbar-nav uk-hidden-small">
                  {MENU.map((m) => (
                    <li key={m.href} className={cls(nav === m.key)}>
                      <a href={m.href}>{m.label}</a>
                    </li>
                  ))}
                  <li
                    className={cls(inSection, "uk-parent")}
                    data-uk-dropdown="{}"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    <a href="#">SECCIONS</a>
                    <div className="uk-dropdown uk-dropdown-navbar uk-dropdown-width-1">
                      <div className="uk-grid uk-dropdown-grid">
                        <div className="uk-width-1-1">
                          <ul className="uk-nav uk-nav-navbar">
                            {sections.map((s) => (
                              <li key={s.key} className={cls(nav === s.key)}>
                                <a href={s.path}>{s.name}</a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>

                <ul className="uk-navbar-nav uk-hidden-small">
                  <li className="uk-parent" data-uk-dropdown="">
                    <a href="#">Cercar</a>
                    <div className="uk-dropdown uk-dropdown-navbar">
                      <div className="module">
                        <div>
                          <div>
                            <div>
                              <h3>Cercar</h3>
                              <form
                                id="search-40"
                                className="uk-search"
                                action="/cercar"
                                method="get"
                                role="search"
                                data-uk-search={SEARCH_OPTIONS}
                              >
                                <input
                                  className="uk-search-field"
                                  type="search"
                                  name="searchword"
                                  placeholder="cercar..."
                                  autoComplete="off"
                                />
                              </form>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <a
              href="#offcanvas"
              className="uk-navbar-toggle uk-visible-small uk-vertical-align-middle"
              data-uk-offcanvas=""
            ></a>

            <div className="uk-navbar-content uk-navbar-center uk-visible-small">
              <a className="tm-logo-small" href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/apuntLOGO_inici.png" alt="" width={438} height={119} />
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="tm-wrapper">
        <div className="tm-block-top-main tm-block-padding">
          <div className="uk-container uk-container-center">
            <div className="tm-middle uk-grid" data-uk-grid-match="" data-uk-grid-margin="">
              <div className={`tm-main ${sidebar ? "uk-width-medium-7-10" : "uk-width-medium-1-1"}`}>
                <main className="tm-content">
                  <Breadcrumb items={breadcrumb} />
                  <div id="system-message-container"></div>
                  {children}
                </main>
              </div>
              {sidebar && <Sidebar />}
            </div>
          </div>
        </div>

        <div className="tm-block-footer">
          <div className="uk-container uk-container-center">
            <footer className="tm-footer tm-link-muted">
              <a className="tm-totop-scroller" data-uk-smooth-scroll="" href="#"></a>
              <div className="uk-panel">
                <p>apunt.info</p>
                <p style={{ textAlign: "right" }}>
                  <a href="/avis-legal">Avís legal</a>
                </p>
              </div>
            </footer>
          </div>
        </div>
      </div>

      <div id="offcanvas" className="uk-offcanvas">
        <div className="uk-offcanvas-bar">
          <ul className="uk-nav uk-nav-offcanvas">
            {MENU.map((m) => (
              <li key={m.href} className={cls(nav === m.key)}>
                <a href={m.href}>{m.label}</a>
              </li>
            ))}
            <li className={cls(inSection, "uk-parent")}>
              <a href="#">SECCIONS</a>
              <ul className="uk-nav-sub">
                {sections.map((s) => (
                  <li key={s.key} className={cls(nav === s.key)}>
                    <a href={s.path}>{s.name}</a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
