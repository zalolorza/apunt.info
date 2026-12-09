// Writes lib/generated/article-urls.json: { "<id>": "<canonical url>" }, used by proxy.ts
// to redirect the old Joomla URLs of an article (other sections, tags...) to its page.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "articles");
const map = {};
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const fm = fs.readFileSync(path.join(dir, file), "utf8").split(/^---$/m)[1] ?? "";
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*'?([^'\\n]+)'?$`, "m"))?.[1]?.trim();
  const id = get("id");
  const category = get("category");
  const slug = get("slug");
  if (!id || !category || !slug) continue;
  map[id] = category === "general" ? `/42-general/${id}-${slug}` : `/seccions/${category}/${id}-${slug}`;
}
fs.mkdirSync(path.join(process.cwd(), "lib", "generated"), { recursive: true });
fs.writeFileSync(path.join(process.cwd(), "lib", "generated", "article-urls.json"), JSON.stringify(map) + "\n");
console.log(`article-urls.json: ${Object.keys(map).length} articles`);
