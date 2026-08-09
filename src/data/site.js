// Single source of truth for navigation and footer links.

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "AI Basics", href: "/ai-basics" },
  { label: "Deep Dives", href: "/deep-dives" },
  { label: "Best AI", href: "/best" },
  { label: "Guides", href: "/use-ai" },
  { label: "AI News", href: "/news" },
];

export const footerSections = [
  {
    heading: "Explore",
    links: [
      { label: "AI Basics", href: "/ai-basics" },
      { label: "Deep Dives", href: "/deep-dives" },
      { label: "Best AI", href: "/best" },
      { label: "Guides", href: "/use-ai" },
      { label: "AI News", href: "/news" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Write for Us", href: "/write-for-us" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

// Social profiles. Empty until the accounts exist — the footer simply omits the
// row rather than showing links that go nowhere. Add entries like
// { label: "LinkedIn", href: "https://...", icon: "linkedin" } when you have them.
// Available icons: twitter, linkedin, youtube, mail.
export const social = [];

export const siteDescription =
  "Clear, accessible coverage of artificial intelligence and practical guidance for using it effectively.";
