// The last changed date of every page, for <lastmod> in the sitemap.
//
// Articles, news and Best Picks: `updated`, then `checked`, then `date` from
// the page's frontmatter, the same date the page shows and puts in its
// structured data. Use AI guides: their "Reviewed" date (`updated`, or the
// Guide layout's default). Every other page: the date its file last changed
// in git. Section pages and the homepage also count the newest page in them.
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, relative } from "node:path";

const root = new URL("../..", import.meta.url).pathname;
const pagesDir = join(root, "src/pages");

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]
  );

const urlFor = (file) =>
  "/" + relative(pagesDir, file).replace(/\.(astro|md)$/, "").replace(/(^|\/)index$/, "") + "/";

const field = (src, name) =>
  (src.match(new RegExp(`^${name}:\\s*"?(\\d{4}-\\d{2}-\\d{2})`, "m")) ?? [])[1];

let shallow = true;
try {
  shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], { cwd: root }).toString().trim() !== "false";
} catch {}
// a shallow copy has no real history, so it can't say when a file changed
const gitDate = (file) => {
  if (shallow) return undefined;
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { cwd: root }).toString().trim() || undefined;
  } catch {
    return undefined;
  }
};

const guideDefault = (readFileSync(join(root, "src/layouts/Guide.astro"), "utf8").match(/updated = "(\d{4}-\d{2}-\d{2})"/) ?? [])[1];

const dates = {};
const latest = (...d) => d.filter(Boolean).sort().pop();

for (const file of files(pagesDir).filter((f) => /\.(md|astro)$/.test(f))) {
  const src = readFileSync(file, "utf8");
  const url = urlFor(file).replace(/\/+$/, "/").replace(/^\/\/$/, "/");
  if (file.endsWith(".md")) {
    dates[url] = field(src, "updated") ?? field(src, "checked") ?? field(src, "date");
  } else if (/<Guide[\s>]/.test(src)) {
    dates[url] = (src.match(/\supdated="(\d{4}-\d{2}-\d{2})"/) ?? [])[1] ?? guideDefault;
  } else {
    dates[url] = gitDate(file);
  }
}

const within = (prefix) => Object.entries(dates).filter(([u]) => u.startsWith(prefix) && u !== prefix).map(([, d]) => d);
for (const hub of ["/learn/", "/use-ai/", "/best/", "/news/"]) {
  const own = hub === "/learn/" ? within("/articles/") : within(hub);
  if (hub === "/use-ai/") own.push(dates["/articles/how-to-check-ai-output/"]);
  dates[hub] = latest(dates[hub], ...own);
}
dates["/"] = latest(...Object.values(dates));

export const lastmodFor = (url) => dates[new URL(url).pathname];
export { dates };
