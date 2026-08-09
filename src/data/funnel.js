// Data for the rotating "AI turns complexity into clarity" section.
//
// Only two things change between categories: the eight input cards on the left
// and the accent colour. The AI node and the three outputs stay put, which is
// the whole point of the section — same engine, different work.
//
// To add or edit a category, edit this array. Nothing else needs touching.

/** Shared icon paths, 24x24, stroked. */
export const icons = {
  users:
    "M16 19v-1.4a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.6V19M9.9 11a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8M20 19v-1.4a3.5 3.5 0 0 0-2.6-3.4",
  doc: "M7 3.5h6l4 4V20.5H7V3.5ZM13 3.5v4h4",
  calendar: "M4.5 6.5h15v13h-15zM8 3.5v4M16 3.5v4M4.5 10.5h15",
  pencil: "M4 20h4L18 10a2.83 2.83 0 1 0-4-4L4 16v4Z",
  search: "M10.5 3.9a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2Zm5 11.7L20.5 21",
  chat: "M20 5.5H4v10h4v3.6l4-3.6h8v-10Z",
  chart: "M4 20V9m5 11V4m5 16v-7m5 7V7",
  code: "M9 7.5 4.5 12 9 16.5M15 7.5 19.5 12 15 16.5",
  bug: "M8 8.5h8v5a4 4 0 0 1-8 0v-5ZM9.6 8.5a2.4 2.4 0 0 1 4.8 0M4.5 11h3M16.5 11h3M5 16.8l3-1.6M19 16.8l-3-1.6M12 18.6V21",
  plug: "M8 4v5M16 4v5M6 9h12v3a6 6 0 0 1-12 0V9ZM12 18v3",
  test: "M4.5 6.5h15v13h-15zM8.5 13l2.5 2.5 4.5-4.5",
  deploy:
    "M12 3c3.4 2 5.4 5.5 5.4 9.4L12 18l-5.4-5.6C6.6 8.5 8.6 5 12 3Zm0 8.4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M9 18l-2 3M15 18l2 3",
  refactor: "M4 7.5h9a4 4 0 0 1 0 8H7m0 0 3-3m-3 3 3 3",
  mail: "M4 6.5h16v11H4v-11Zm0 0 8 5.5 8-5.5",
  phone:
    "M6.6 3.5h2.9l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v2.9a1.5 1.5 0 0 1-1.6 1.5C11.6 19 5 12.4 5 5.1A1.5 1.5 0 0 1 6.6 3.5Z",
  list: "M6 4.5h12v15H6v-15ZM9 9h6M9 12.5h6M9 16h3",
  ticket: "M4 8.5a2 2 0 0 0 0 7v3h16v-3a2 2 0 0 1 0-7v-3H4v3ZM14 5.5v13",
  tag: "M4 4.5h7l9 9-6.5 6.5-9-9v-6.5ZM8.2 8.4h.01",
  shield: "M12 3 5 6v6c0 4.2 3 7.9 7 8.8 4-.9 7-4.6 7-8.8V6l-7-3ZM12 8.6v4M12 15.4h.01",
  smile:
    "M12 3.6a8.4 8.4 0 1 1 0 16.8 8.4 8.4 0 0 1 0-16.8ZM8.8 13.4a4 4 0 0 0 6.4 0M9.3 9.6h.01M14.7 9.6h.01",
  bulb: "M9.5 17h5M10 20h4M12 3.6a5.5 5.5 0 0 1 3.3 9.9c-.5.4-.8 1-.8 1.5H9.5c0-.5-.3-1.1-.8-1.5A5.5 5.5 0 0 1 12 3.6Z",
  trend: "M4 17l5-5 3 3 6-7M14 8h5v5",
  megaphone: "M4 10.4v3.2h3L15 18.5v-13L7 10.4H4ZM17.5 9.6a3.4 3.4 0 0 1 0 4.8",
  headset:
    "M5 13.5v-1.6a7 7 0 0 1 14 0v1.6M5 13.5h2v5.5H5.6A1.6 1.6 0 0 1 4 17.4v-2.3a1.6 1.6 0 0 1 1.6-1.6ZM19 13.5h-2v5.5h1.4a1.6 1.6 0 0 0 1.6-1.6v-2.3a1.6 1.6 0 0 0-1.6-1.6Z",
  check: "M12 3.6a8.4 8.4 0 1 1 0 16.8 8.4 8.4 0 0 1 0-16.8ZM8.5 12l2.5 2.5 4.6-5",
};

/**
 * Where the eight input cards sit, as percentages of the stage. Shared by every
 * category so nothing jumps when the set changes, and reused to draw the wires.
 */
export const slots = [
  { x: 5, y: 9 },
  { x: 14, y: 21 },
  { x: 1, y: 33 },
  { x: 15, y: 45 },
  { x: 3, y: 57 },
  { x: 15, y: 69 },
  { x: 2, y: 81 },
  { x: 10, y: 92 },
];

export const outputs = [
  { id: "create", title: "Create", icon: "pencil" },
  { id: "analyze", title: "Analyze", icon: "chart" },
  { id: "decide", title: "Decide", icon: "check" },
];

export const categories = [
  {
    id: "marketing",
    label: "Marketing",
    word: "Marketing",
    icon: "megaphone",
    accent: "#7B5FD6",
    tint: "#F1ECFC",
    sub: "Scattered marketing tasks go in. Clear campaign outputs come out.",
    cards: [
      { t: "Audience Research", i: "users" },
      { t: "Campaign Brief", i: "doc" },
      { t: "Content Calendar", i: "calendar" },
      { t: "Ad Copy", i: "pencil" },
      { t: "SEO Keywords", i: "search" },
      { t: "Competitor Analysis", i: "chart" },
      { t: "Social Posts", i: "chat" },
      { t: "Performance Report", i: "trend" },
    ],
    out: {
      create: "Draft campaigns, content and messaging.",
      analyze: "Spot trends, audiences and opportunities.",
      decide: "Choose the next campaign with clearer insight.",
    },
  },
  {
    id: "programming",
    label: "Programming",
    word: "Programming",
    icon: "code",
    accent: "#0E97A6",
    tint: "#E4F5F7",
    sub: "Scattered engineering tasks go in. Clear, reviewable outputs come out.",
    cards: [
      { t: "Debugging", i: "bug" },
      { t: "API Integration", i: "plug" },
      { t: "Code Review", i: "code" },
      { t: "Documentation", i: "doc" },
      { t: "Refactoring", i: "refactor" },
      { t: "Test Cases", i: "test" },
      { t: "Error Logs", i: "list" },
      { t: "Deployment Notes", i: "deploy" },
    ],
    out: {
      create: "Draft code, tests and documentation.",
      analyze: "Trace errors, patterns and edge cases.",
      decide: "Choose the fix worth shipping first.",
    },
  },
  {
    id: "sales",
    label: "Sales",
    word: "Sales",
    icon: "trend",
    accent: "#BE7C17",
    tint: "#FAF1E1",
    sub: "Scattered sales tasks go in. Clear pipeline outputs come out.",
    cards: [
      { t: "Lead Research", i: "search" },
      { t: "Follow-up Email", i: "mail" },
      { t: "Call Notes", i: "phone" },
      { t: "Objection Summary", i: "chat" },
      { t: "Pipeline Update", i: "chart" },
      { t: "Proposal Draft", i: "doc" },
      { t: "Prospect List", i: "list" },
      { t: "Meeting Recap", i: "calendar" },
    ],
    out: {
      create: "Draft outreach, proposals and recaps.",
      analyze: "Spot intent, objections and stalled deals.",
      decide: "Choose which conversation to have next.",
    },
  },
  {
    id: "support",
    label: "Customer Support",
    word: "Customer Support",
    icon: "headset",
    accent: "#2C9166",
    tint: "#E7F4EE",
    sub: "Scattered support tasks go in. Clear customer answers come out.",
    cards: [
      { t: "Ticket Summary", i: "ticket" },
      { t: "Customer Reply", i: "mail" },
      { t: "Issue Classification", i: "tag" },
      { t: "FAQ Lookup", i: "search" },
      { t: "Escalation Notes", i: "shield" },
      { t: "Resolution Draft", i: "pencil" },
      { t: "Sentiment Review", i: "smile" },
      { t: "Response Suggestions", i: "bulb" },
    ],
    out: {
      create: "Draft replies, articles and resolutions.",
      analyze: "Group repeat issues and read sentiment.",
      decide: "Choose what to answer and what to escalate.",
    },
  },
];
