// Single source of truth for navigation and footer links.

// The site's sections. Every page names the one it belongs to (or none), and
// the menu, breadcrumbs and search labels all read their names from here.
export const sections = {
  start: { label: "Start Here", href: "/#start" },
  learn: { label: "Learn", href: "/learn/" },
  "use-ai": { label: "Use AI", href: "/use-ai/" },
  best: { label: "Best Picks", href: "/best/" },
  news: { label: "AI News", href: "/news/" },
  about: { label: "About", href: "/about/" },
};

/** The section an /articles/ page belongs to: Learn, except the checking article. */
export const articleSection = (url = "") =>
  /\/articles\/how-to-check-ai-output\/?$/.test(url) ? "use-ai" : "learn";

/**
 * Breadcrumb trail for a page: Home, then its section (unless the page is the
 * section page itself), then the page's own short name. The last item is the
 * current page and has no link.
 */
export function crumbsFor(section, current) {
  const trail = [{ label: "Home", href: "/" }];
  const s = sections[section];
  if (s && s.label !== current) trail.push({ label: s.label, href: s.href });
  trail.push({ label: current });
  return trail;
}

// Primary menu, in order. The logo links home, and the search icon sits after these.
export const mainNav = ["start", "learn", "use-ai", "best", "about"].map((id) => ({
  id,
  ...sections[id],
}));

export const footerSections = [
  {
    heading: "Explore",
    links: [
      { label: "Start Here", href: "/#start" },
      { label: "AI Skills Test", href: "/ai-skills-test/" },
      { label: "Learn", href: "/learn/" },
      { label: "Use AI", href: "/use-ai/" },
      { label: "Best Picks", href: "/best/" },
      { label: "AI News", href: "/news/" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "About", href: "/about/" },
      { label: "Editorial Policy", href: "/editorial-policy/" },
      { label: "Write for Us", href: "/write-for-us/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms of Use", href: "/terms-of-use/" },
      { label: "Cookie Policy", href: "/cookie-policy/" },
    ],
  },
];

// Social profiles. Empty until the accounts exist; the footer simply omits the
// row rather than showing links that go nowhere. Add entries like
// { label: "LinkedIn", href: "https://...", icon: "linkedin" } when you have them.
// Available icons: twitter, linkedin, youtube, mail.
export const social = [];

export const siteDescription =
  "Clear, accessible coverage of artificial intelligence and practical guidance for using it effectively.";
