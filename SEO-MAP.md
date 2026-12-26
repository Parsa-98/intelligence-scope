# Thinking Gravity — keyword map and search intent

One page, one intent, one primary keyword. No two pages target the same query,
so nothing on the site competes with itself.

## Hub pages

| Page | URL | Primary keyword | Secondary keywords | Intent |
|---|---|---|---|---|
| Home | `/` | understand artificial intelligence | how to use AI, learn AI, AI explained, practical AI guides | Orientation. Show what AI is, what it can do, and route to the right depth. |
| Guides | `/use-ai` | how to use AI | practical AI guides, AI for work, AI use cases | Applied. Splits by role and by goal. The nav says Guides; the URL keeps the keyword. |
| AI News | `/news` | AI news | artificial intelligence news, AI developments explained | Current. What changed and what it means, not announcements. |
| Best AI | `/best` | best AI tools | top LLMs, AI comparisons, best AI companies | Commercial investigation. Which one to choose. |
| AI Basics | `/ai-basics` | AI basics | artificial intelligence for beginners, what is AI, machine learning basics, AI terms explained | Beginner informational. Teach the vocabulary in order. |
| Deep Dives | `/deep-dives` | how AI works | transformer architecture, AI agents explained, retrieval augmented generation, AI evaluation | Advanced informational. Mechanism, not metaphor. |

## Article clusters

Each cluster has one hub page that links down to every article, and each article
links back up to its hub plus sideways to two or three siblings.

### Cluster: AI Basics — hub `/ai-basics`

| Article | Primary keyword | Intent |
|---|---|---|
| What Is Artificial Intelligence? | what is artificial intelligence | Definition |
| What Is Machine Learning? | what is machine learning | Definition + mechanism |
| What Is Generative AI? | what is generative AI | Definition + contrast |
| What Is a Large Language Model? | what is a large language model | Definition, non-technical |
| What Are Neural Networks? | what are neural networks | Mechanism, beginner |
| What Is AGI? | what is AGI | Definition + debate |

### Cluster: Deep Dives — hub `/deep-dives`

| Article | Primary keyword | Intent |
|---|---|---|
| How Large Language Models Actually Work | how do large language models work | Mechanism, technical |
| How Reasoning Models Work | how do reasoning models work | Mechanism, technical |
| How AI Agents Work | how do AI agents work | Mechanism + architecture |
| Retrieval-Augmented Generation, Explained | what is retrieval augmented generation | Mechanism + implementation |
| How Multimodal AI Works | how does multimodal AI work | Mechanism, technical |
| How AI Models Are Evaluated | how are AI models evaluated | Methodology + critique |

Two further pieces moved into Deep Dives when Latest was removed, so nothing is
orphaned:

| Article | Primary keyword | Intent |
|---|---|---|
| What "Open Source AI" Actually Means | what is open source AI | Definition dispute |
| How AI Search Engines Work | how do AI search engines work | Mechanism + critique |

### Cluster: AI News, hub `/news`

Perishable by design. Each piece targets a query that spikes and decays, links
its primary source, and links down into the evergreen explainer that survives it.

| Article | Primary keyword | Intent | Evergreen page it feeds |
|---|---|---|---|
| Does the EU AI Act Affect You If You Use AI at Work? | EU AI Act delay | Event + consequence | `/articles/how-ai-models-are-evaluated` |
| What Claude Opus 5 Changes For Developers | Claude Opus 5 | Launch analysis + pricing | `/articles/how-reasoning-models-work` |
| Prompt Injection Still Breaks AI Agents | prompt injection | Research finding + mitigation | `/articles/how-ai-agents-work` |
| The Numbers Behind The 2026 AI Index | AI Index 2026 | Data report read critically | `/articles/what-is-artificial-intelligence` |

### Cluster: Best AI, hub `/best`

Commercial investigation. These are the pages closest to a decision, so they
carry the checked date, the method panel and the "what we left out" section.

| Article | Primary keyword | Secondary | Intent |
|---|---|---|---|
| Best Large Language Models For Real Work | best large language models | best LLMs 2026, LLM pricing comparison, Claude Opus 5 price, Gemini 2.5 Flash cost | Choose a model, with prices read at source |
| Best Ways To Hire AI Development Help | hire AI development company | AI development agency, outsource AI development, AI implementation partner | Choose a supplier type, not a named vendor |

## Avoiding duplicate content

Three pairs sit close together and were written deliberately apart:

- **Best Large Language Models For Real Work** (`/best`) is a buying decision
  with prices and trade-offs. **What Is a Large Language Model?** (`/ai-basics`)
  is a definition with no purchase intent, and **What Claude Opus 5 Changes For
  Developers** (`/news`) is one dated launch. Three intents, three pages, one
  link path running from the explainer to the roundup.

- **What Is a Large Language Model?** (`/ai-basics`) answers *what it is and what
  it is for*, with no mechanism. **How Large Language Models Actually Work**
  (`/deep-dives`) answers *what it computes*, with tokens, attention and the two
  training stages. They target different queries and link to each other.
- **Retrieval-Augmented Generation** covers grounding over your own documents.
  **How AI Search Engines Work** covers the same pipeline over the open web, and
  focuses on citation accuracy. Different intent, different audience.

## What is implemented technically

- Unique `<title>`, meta description and `<h1>` on every page (audited, no duplicates)
- Canonical URL on every page
- Open Graph and Twitter card tags, with the article illustration as the share image
- JSON-LD: `Organization` and `WebSite` sitewide, `Article` on every explainer,
  `NewsArticle` on every news piece, `ItemList` on every roundup, `FAQPage` on
  all twenty published pieces, `CollectionPage` on the hubs, `ContactPage` and
  `AboutPage` where they belong
- A contents list generated from each article's own H2s, which also gives Google
  a set of jump links
- At least one table on every piece, and a chart on every piece where a
  verifiable figure exists
- `sitemap-index.xml` generated at build time by `@astrojs/sitemap`
- `robots.txt` pointing at the sitemap
- `/latest` and `/articles` permanently redirect to `/news`, and `/compare` to
  `/best`, so no old path splits its signals
- `/search` and `/thanks` are `noindex, follow` and filtered out of the sitemap
- Breadcrumb navigation on every article
- Semantic HTML, one `h1` per page, descriptive `alt` text, skip link, visible focus states

## Before you go live

1. Change `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt`
   to your real domain.
2. Switch on the Netlify form notification so contact messages reach your inbox.
3. Have a lawyer review the three legal pages against the rules where you and
   your readers are. They are plain-language templates, not legal advice.
4. Add your real social URLs in `src/data/site.js` and the footer row reappears.
5. Submit the sitemap in Google Search Console and Bing Webmaster Tools.
6. Diary the dated claims. The Best AI roundup names 1 September 2026 as a price
   change and flags a second increase the vendor has announced without a date.
   Both need the page rechecked and the `checked` field moved forward.


## Cluster: Use AI — hub `/use-ai`

This cluster answers "how do I actually use it", which is a different intent from
the explainer clusters. The AI Basics and Deep Dives articles answer *what it is*
and *how it works*; these answer *what to do on Monday morning*. Every guide links
down into the explainers rather than repeating them, so no page restates another.

### By role

| Guide | URL | Primary keyword | Secondary keywords |
|---|---|---|---|
| Use AI for Marketing | `/use-ai/marketing` | how to use AI for marketing | AI marketing research, AI content creation, AI campaign planning, AI marketing analytics |
| Use AI for HR | `/use-ai/hr` | how to use AI in HR | AI job descriptions, AI candidate screening, AI employee communications, HR automation |
| Use AI for Finance | `/use-ai/finance` | how to use AI in finance | analyze spreadsheets with AI, AI financial research, AI document summary, AI forecasting |
| Use AI for Customer Support | `/use-ai/support` | how to use AI for customer support | AI customer service replies, summarize support tickets, AI knowledge assistant, support automation |
| Use AI for Operations | `/use-ai/operations` | how to use AI for operations | AI workflow automation, AI project planning, AI documentation, process improvement with AI |

### By goal

| Guide | URL | Primary keyword | Secondary keywords |
|---|---|---|---|
| Work Smarter With AI | `/use-ai/work` | how to use AI at work | AI for email, AI meeting notes, AI research assistant, AI report writing |
| Learn Faster With AI | `/use-ai/learn` | how to use AI to learn | AI tutor, learning with AI, AI study help, summarize with AI |
| Create More With AI | `/use-ai/create` | how to create with AI | write with AI, AI brainstorming, AI presentations, generate images with AI |
| Organize Your Life With AI | `/use-ai/everyday` | how to use AI in everyday life | AI planning, AI travel planning, AI for personal projects, AI decision making |

### Why this does not cannibalise the explainers

- `/articles/what-is-a-large-language-model` targets **what is** an LLM. `/use-ai/work` targets **how to use** one for email. Different query, different SERP.
- Section anchors inside each guide (`/use-ai/marketing#research`) are used for the deep links shown in the homepage experience, so those sub-topics live inside one strong page rather than across four thin ones.
- Each guide ends by linking to the explainers it depends on. Link equity flows toward the technical cluster, not sideways between competing pages.

## Homepage structure and intent

The homepage carries no article feed. `/latest` owns the browse intent; the
homepage owns the proposition: understand AI, see what it changes across
different kinds of work, then go deeper. Its sections in order are hero, the
rotating AI section, the learning path, the content overview, newsletter and
footer.

The content overview is the homepage's main internal-linking surface. It links
to `/latest`, `/ai-basics` and `/deep-dives` plus nine individual articles, and
the same article is never linked twice on the page. The learning path adds four
more links (`/ai-basics`, `/use-ai`, `/use-ai/operations`, `/deep-dives`), and
the footer's Explore column links `/use-ai`, which keeps the whole applied
cluster one hop from every page on the site.

The rotating section is intentionally not indexed as content: its category words
are swapped by script, so the crawled HTML shows the Marketing state only. It
exists to explain the proposition to a human, not to rank.


## The five sections, and why each exists

Latest was removed. It listed everything newest-first, which duplicated the
cluster pages and answered no question a reader actually has. `/latest` and
`/articles` now redirect to `/news`.

| Section | Reader question | Format |
|---|---|---|
| AI Basics | "What is this?" | Ordered explainers, each building on the last |
| Deep Dives | "How does it work?" | Mechanism, no analogies left standing alone |
| Best AI | "Which one should I use?" | Roundups and head-to-heads, method on the page |
| Guides | "How do I apply it?" | By role and by goal, task-first |
| AI News | "What changed?" | Explanation of a development, with the primary source |

Nav order is deliberate: understand, then go deeper, then choose, then apply,
then keep up. It runs from most evergreen to most perishable.

### Best AI: two URL patterns, one section

- `/best/<slug>` — roundups. Target the "best X for Y" query shape. The
  narrower the Y, the more winnable: "best AI tool for reading long contracts"
  rather than "best AI tools".
- `/compare/<slug>` — head-to-heads. Target "X vs Y" queries. `/compare` on its
  own redirects to `/best`, which is the hub for both.

Both carry a visible `checked` date. This is the most perishable content on the
site and the date is what stops it becoming a liability.

### AI News: why it is not a feed

Breaking news competes with staffed newsrooms for queries that die in 48 hours.
These pages target "what does X mean" rather than "X announced", which is a
different SERP, a slower one, and one this site is actually equipped to win.
Every piece links its primary source rather than another summary.

### Content that would have been orphaned

The two articles previously filed under an "Analysis" cluster had no hub of
their own and were only reachable from Latest. Both moved into Deep Dives, and
the Analysis cluster no longer exists.
