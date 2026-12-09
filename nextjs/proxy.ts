import { NextResponse, type NextRequest } from "next/server";
import articleUrls from "@/lib/generated/article-urls.json";

/**
 * Keeps the old Joomla URLs of apunt.info working:
 *  - /index.php/...                → same path without /index.php
 *  - ?start=N / ?limitstart=N      → /pagina/<n> of that listing
 *  - an article under another path → its canonical URL (/seccions/<section>/<id>-<slug>)
 *  - ?searchword=...               → the search results page
 */
const urls = articleUrls as Record<string, string>;
const HOME_PER_PAGE = 12;
const SECTION_PER_PAGE = 5;

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  let path = url.pathname;
  let changed = false;

  if (path === "/index.php" || path.startsWith("/index.php/")) {
    path = path.slice("/index.php".length) || "/";
    changed = true;
  }
  path = path.replace(/\/+$/, "") || "/";

  const params = new URLSearchParams(url.search);

  const searchword = params.get("searchword");
  if (searchword !== null && path !== "/cercar") {
    return NextResponse.redirect(new URL(`/cercar?searchword=${encodeURIComponent(searchword)}`, url), 301);
  }

  const start = params.get("start") ?? params.get("limitstart");
  if (start !== null) {
    params.delete("start");
    params.delete("limitstart");
    const n = Number.parseInt(start, 10) || 0;
    const isHome = path === "/";
    const isSection = /^\/(seccions\/[a-z]+|42-general)$/.test(path);
    if (isHome || isSection) {
      const page = Math.floor(n / (isHome ? HOME_PER_PAGE : SECTION_PER_PAGE)) + 1;
      if (page > 1) path = `${isHome ? "" : path}/pagina/${page}`;
    }
    changed = true;
  }

  const article = path.match(/\/(\d+)-[^/]+$/);
  if (article) {
    const canonical = urls[article[1]];
    if (canonical && canonical !== path) {
      path = canonical;
      changed = true;
    }
  }

  if (!changed) return NextResponse.next();
  const target = new URL(path, url);
  target.search = params.toString();
  return NextResponse.redirect(target, 301);
}

export const config = {
  matcher: ["/((?!_next/|api/|images/|templates/|media/|favicon.ico).*)"],
};
