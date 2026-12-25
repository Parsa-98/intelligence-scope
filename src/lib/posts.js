// One place that knows about every piece of content on the site.
//
// Four kinds of content live in four folders. Publishing means dropping a .md
// file into the right folder; every hub, listing and preview reads from here,
// so there is no index to update by hand.
//
//   src/pages/articles/   explainers   -> Learn (and Use AI: how-to-check-ai-output)
//   src/pages/news/       news         -> AI News
//   src/pages/best/       roundups     -> Best Picks
//   src/pages/compare/    head-to-head -> Best Picks

const collect = (modules) =>
  Object.values(modules)
    // every address ends with a slash, like the canonical tags and the sitemap
    .map((m) => ({ ...m.frontmatter, url: m.url && m.url.replace(/\/?$/, "/") }))
    .filter((p) => p.title && !p.draft)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

/* ---------------------------------------------------------- explainers */

export const posts = collect(
  import.meta.glob("../pages/articles/*.md", { eager: true })
);

export const byCluster = (cluster) => posts.filter((p) => p.cluster === cluster);
export const bySlug = (slug) => posts.find((p) => p.url?.endsWith("/" + slug + "/"));
export const latest = (n = 6) => posts.slice(0, n);

/** Articles related to `post`: same cluster first, then anything recent. */
export function related(post, n = 3) {
  const same = posts.filter((p) => p.url !== post.url && p.cluster === post.cluster);
  const rest = posts.filter((p) => p.url !== post.url && p.cluster !== post.cluster);
  return [...same, ...rest].slice(0, n);
}

/* ---------------------------------------------------------------- news */

export const news = collect(import.meta.glob("../pages/news/*.md", { eager: true }));

/** News grouped by month, newest first, for the dated hub layout. */
export function newsByMonth(items = news) {
  const groups = [];
  for (const item of items) {
    const d = new Date(item.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const label = d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(item);
    else groups.push({ key, label, items: [item] });
  }
  return groups;
}

/* ------------------------------------------------------------- best ai */

export const roundups = collect(
  import.meta.glob("../pages/best/*.md", { eager: true })
);

export const comparisons = collect(
  import.meta.glob("../pages/compare/*.md", { eager: true })
);

/** Everything in the Best Picks section, newest first. */
export const picks = [...roundups, ...comparisons].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
);

/* --------------------------------------------------------------- dates */

export function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Short form for dense listings: 12 Aug 2026 */
export function shortDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** "3 days ago" style, used on the news hub next to the date. */
export function sinceDate(iso, now = new Date("2026-08-09")) {
  if (!iso) return "";
  const days = Math.round((now - new Date(iso)) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.round(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}
