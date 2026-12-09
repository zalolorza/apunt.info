import { search } from "@/lib/search";

/**
 * JSON for the template's UIkit search dropdown (data-uk-search in the navbar):
 * `{ results: [{ title, url, text }] }`, the format Joomla's search returned.
 */
const MAX_RESULTS = 5;

function respond(query: string) {
  const hits = search(query).slice(0, MAX_RESULTS);
  return Response.json({
    results: hits.map((h) => ({
      title: escapeHtml(h.article.title),
      url: h.article.url,
      text: escapeHtml(h.snippet.length > 120 ? h.snippet.slice(0, 120).replace(/\s\S*$/, "") + "…" : h.snippet),
    })),
  });
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("searchword") ?? "";
  return respond(q);
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  return respond(String(form?.get("searchword") ?? ""));
}
