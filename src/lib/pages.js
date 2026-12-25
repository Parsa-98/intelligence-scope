// Title, summary and picture for any page on the site, found by its address.
// Used by the end-of-page links and by Read next, so a link to a guide, a Best
// Picks page or an article always shows that page's real name.
import { departments, practical } from "../data/workflow.js";
import { guideCovers } from "../data/illustrations.js";

export async function pageInfo(href) {
  const { posts, picks } = await import("./posts.js");
  const page = [...posts, ...picks].find((p) => p.url === href);
  if (page) return { title: page.title, summary: page.description, image: page.image, href, category: page.topic };
  const d = departments.find((x) => x.hub === href);
  if (d) return { title: d.hubTitle, summary: d.hubBlurb, image: guideCovers[d.id], href, category: "Use AI" };
  const p = practical.find((x) => x.href === href);
  if (p) {
    // the Use AI page shows these as "Work Smarter"; the guide itself is "Work Smarter With AI"
    return { title: `${p.title} With AI`, summary: p.desc, image: guideCovers[p.id], href, category: "Use AI" };
  }
  throw new Error(`No page found at ${href}`);
}
