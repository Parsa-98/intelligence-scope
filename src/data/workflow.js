// The "Use AI" content cluster and the homepage learning path.
// Editing this array is all it takes to add another guide to /use-ai.

/**
 * Essential skills: articles that help in every job. They head the Use AI page.
 * To add one, put its slug (the file name in src/pages/articles/) in this list.
 */
export const essentialSkills = ["how-to-check-ai-output"];

/** Guides organised by the kind of work someone does. */
export const departments = [
  {
    id: "marketing",
    hub: "/use-ai/marketing/",
    hubTitle: "Use AI for Marketing",
    hubBlurb:
      "Research, drafting, campaign planning and performance analysis, and where a marketer still has to make the call.",
  },
  {
    id: "hr",
    hub: "/use-ai/hr/",
    hubTitle: "Use AI for HR",
    hubBlurb:
      "Job descriptions, candidate research, employee communication and admin, with the fairness and privacy limits made explicit.",
  },
  {
    id: "finance",
    hub: "/use-ai/finance/",
    hubTitle: "Use AI for Finance",
    hubBlurb:
      "Spreadsheet analysis, document summaries, research and forecasting, with the arithmetic caveats stated plainly.",
  },
  {
    id: "support",
    hub: "/use-ai/support/",
    hubTitle: "Use AI for Customer Support",
    hubBlurb:
      "Drafting replies, summarizing tickets, knowledge assistants and routing, and why a person still signs off.",
  },
  {
    id: "operations",
    hub: "/use-ai/operations/",
    hubTitle: "Use AI for Operations",
    hubBlurb:
      "Project planning, documentation, workflow automation and process analysis, built around steps you can actually check.",
  },
];

/** Guides organised by what someone wants to get done. */
export const practical = [
  {
    id: "work",
    title: "Work Smarter",
    desc: "Use AI for research, emails, meetings, reports, planning and repetitive work.",
    href: "/use-ai/work/",
  },
  {
    id: "learn",
    title: "Learn Faster",
    desc: "Use AI to explain difficult ideas, summarize material, research topics and build new skills.",
    href: "/use-ai/learn/",
  },
  {
    id: "create",
    title: "Create More",
    desc: "Turn ideas into writing, images, presentations, plans and creative projects.",
    href: "/use-ai/create/",
  },
  {
    id: "everyday",
    title: "Organize Your Life",
    desc: "Use AI for planning, decisions, travel, personal projects and everyday administration.",
    href: "/use-ai/everyday/",
  },
];

/** The four-step learning path on the homepage. */
export const journey = [
  {
    n: "01",
    title: "Understand",
    body: "Learn the basics of AI.",
    href: "/learn/",
  },
  {
    n: "02",
    title: "Use",
    body: "Apply AI to real tasks.",
    href: "/use-ai/",
  },
  {
    n: "03",
    title: "Build",
    body: "Connect AI into workflows.",
    href: "/use-ai/operations/",
  },
  {
    n: "04",
    title: "Improve",
    body: "Become more effective with AI in work and life.",
    href: "/learn/#models-and-agents",
  },
];
