# Publishing on Intelligence Scope

Everything on the site is a file. Drop a file in the right folder and the hub
pages, previews and sitemap update themselves. There is no list to maintain.

There are four kinds of content.

| What you are writing | Folder | Appears on |
|---|---|---|
| An explainer | `src/pages/articles/` | AI Basics or Deep Dives, and the homepage |
| A news piece | `src/pages/news/` | AI News |
| A roundup or listicle | `src/pages/best/` | Best AI |
| A head-to-head comparison | `src/pages/compare/` | Best AI |

**The file name becomes the URL.** `best-ai-writing-tools.md` in `src/pages/best/`
is published at `/best/best-ai-writing-tools`. Use lowercase, hyphens, no spaces.

**Every file has two parts.** The block between the two `---` lines at the top is
the settings. Everything below it is the article, written in plain markdown.

---

## 1. An explainer

For AI Basics and Deep Dives. Create the file in `src/pages/articles/`.

```
---
layout: ../../layouts/Article.astro
title: "How to Write Better AI Prompts"
description: "One or two sentences. This shows on Google and on every listing page, so make it a real summary."
cluster: "AI Basics"
topic: "AI Basics"
date: "2026-08-12"
readingTime: "7 min read"
image: "/img/art/how-to-write-better-ai-prompts.jpg"
keyword: "how to write AI prompts"
keywords: "prompt writing tips, better AI prompts, prompt examples"
takeaways:
  - "One sentence a reader should still remember tomorrow."
  - "Four or five of these. Concrete, no hedging."
faq:
  - q: "A question somebody would actually type into Google?"
    a: "Two to four sentences. Answer first, caveat second."
---

Opening paragraph.

## A section heading

More text.
```

`cluster` must be exactly **"AI Basics"** or **"Deep Dives"**. It decides which
hub the article files itself under. Set `topic` to the same thing.

`takeaways` and `faq` are not optional on this site any more. Every published
piece has both. See "The furniture every article carries" below.

---

## 2. A news piece

Create the file in `src/pages/news/`.

```
---
layout: ../../layouts/News.astro
title: "What the New Model Release Actually Changes"
description: "One or two sentences summarising what happened and why it matters."
topic: "Models"
date: "2026-08-12"
readingTime: "4 min read"
keyword: "model release explained"
keywords: "AI model release, what it means"
source: "https://example.org/the-original-announcement"
sourceName: "The announcement itself"
---

## What happened

## What it changes

## What it does not change
```

`topic` is the small label on the card — Models, Policy, Research, Business,
Safety, or whatever fits. Keep it to one or two words.

`source` and `sourceName` are optional but strongly recommended. They render a
box at the foot of the piece linking the primary source, which is the single
biggest difference between this and a rewritten press release.

`image` is optional here. A news piece without artwork still looks right.

Add `updated: "2026-08-14"` if you revise a piece after publishing — it shows an
"Updated" stamp.

---

## 3. A roundup or listicle

Create the file in `src/pages/best/`. Most of this one is filling in fields
rather than writing markup — the layout builds the comparison table, the
numbered list and the schema markup from what you enter.

```
---
layout: ../../layouts/Roundup.astro
title: "Best AI Tools for Summarising Long PDFs"
description: "One or two sentences on what this list covers and who it is for."
topic: "Tools"
date: "2026-08-12"
checked: "2026-08-12"
readingTime: "9 min read"
image: "/img/best/pdf-tools.jpg"
keyword: "best AI tools for PDFs"
keywords: "AI PDF summariser, summarise long documents with AI"

handsOn: true
method: "One paragraph on how the list was made. What you did, with what."
criteria:
  - "Handles documents over 100 pages without truncating them"
  - "Cites the page a claim came from"
  - "Costs less than the time it saves"

excluded:
  - name: "A Well-Known Tool"
    why: "Caps uploads at 25 pages, which rules out the job this list is about."

entries:
  - name: "First Option"
    bestFor: "long contracts"
    price: "$20 / month"
    what: "One line on what it actually is."
    good: "The one job it does better than anything else here."
    bad: "The thing it gets wrong, stated plainly."
    skip: "Who should not bother with it."

revisit: "What would make you rewrite this list."
---

Any extra commentary goes here, below the structured part. This is optional.
```

**The fields that matter most**

- `checked` — the date the facts were verified. It is shown at the top of the
  page and again at the bottom. If you change nothing else when you revisit a
  piece, change this.
- `handsOn` — `true` if you used the tools yourself, `false` if you worked from
  documentation. The page states which, honestly, either way. Do not set it to
  `true` unless it is true.
- `bad` and `skip` — every entry needs them. A list where nothing has a downside
  reads as an advert, and readers can tell.
- `excluded` — naming what you left out, and why, does more for trust than
  anything you write about what you included.

You can rename any of the section headings per article:
`methodHeading: "What we judged them on"`, `excludedHeading: "Why some obvious
names are missing"`, `revisitHeading: "When this gets updated"`.

---

## 4. A head-to-head comparison

Create the file in `src/pages/compare/`.

```
---
layout: ../../layouts/Comparison.astro
title: "Claude vs ChatGPT for Spreadsheet Analysis"
description: "One or two sentences on what is being compared and on what basis."
topic: "Models"
date: "2026-08-12"
checked: "2026-08-12"
readingTime: "7 min read"
keyword: "claude vs chatgpt spreadsheets"
keywords: "AI spreadsheet analysis, compare AI models"

verdict: "The answer, in one or two sentences, before any of the detail."
handsOn: true
method: "How the comparison was run. Same task, same input, judged on what."
criteria:
  - "Accuracy on the same source data"
  - "Whether the working can be checked"

contenders:
  - name: "Claude"
  - name: "ChatGPT"

rows:
  - label: "Price"
    values: ["$20 / month", "$20 / month"]
  - label: "Context limit"
    values: ["200k tokens", "128k tokens"]

revisit: "A new release from either side would change this."
---

The longer argument goes here.
```

`values` must have one entry per contender, in the same order.

`verdict` renders as a dark box directly under the headline. Readers who want
the answer and nothing else get it in three seconds, which is what they came
for.

---

## Writing the body

Plain markdown, below the settings block. Do not add a `#` heading at the top —
your `title` already becomes the page heading. Start sections at `##`.

```
Normal paragraph.

## A section heading

**Bold text**, *italic text*, and [a link](/articles/what-is-a-large-language-model).

- a bullet
- another bullet

1. a numbered step
2. another step

> A pull quote.
```

---

## The furniture every article carries

Four things appear on every piece on this site, whatever section it is in. Three
of them build themselves.

**The contents list.** Built automatically from your `##` headings. It appears
once a piece has more than two of them, and there is nothing to maintain.

**The short version.** A box above the article, from `takeaways:` in the
settings block. Four or five sentences, each one complete on its own. A reader
who reads only this box should still have learned something true. Do not write
"this article explains"; write the thing the article explains.

**A table.** Every article has at least one. Use it where a comparison is doing
work that prose does badly: two things people confuse, the stages of a process,
what a tool is and is not good at. Three to six rows. Plain markdown:

```
| Thing | What it does | What it does not do |
|---|---|---|
| Row label | Short cell | Short cell |
```

Tables scroll sideways on a phone rather than squashing, so a wide one is fine.

**Frequently asked questions.** From `faq:` in the settings block. Four or five
questions, phrased the way somebody would type them into a search box, each
answer complete without the article around it. These also become FAQ structured
data, which is how they can appear directly in search results.

---

## Charts

Charts live in `public/img/charts/` as SVG and are generated by a script, so
every chart on the site shares one look: 680 wide, transparent background, navy
text, one blue accent, and a source line inside the image itself.

Drop one into an article like this:

```
<figure class="chart">
  <img src="/img/charts/your-chart.svg" alt="Describe what the chart shows, not that it is a chart" width="680" height="300" loading="lazy" />
  <figcaption>Say something the chart cannot say for itself.</figcaption>
</figure>
```

Three rules, and they matter more than the styling:

1. **Never chart a number you have not read at its source.** If the only place a
   figure appears is somebody's blog post, it does not go in a chart.
2. **The caption adds, it does not repeat.** The source is already inside the
   image. Use the caption for the thing a reader should notice.
3. **Say when a bar is your own calculation** rather than a published figure.
   There is an example of this on the large language models roundup.

Charts are for real data. If you want to explain a concept rather than show a
measurement, that is what the article artwork is for.

---

## Images

Put the file in `public/img/` and reference it with a path starting `/img/`.

- Explainers: `public/img/art/`, 16:9, 1200 x 675
- Roundups and comparisons: `public/img/best/`
- News: `public/img/news/`
- Charts: `public/img/charts/`

If you leave `image` out, the page still works; it falls back to the site's
default image for social sharing.

---

## Checking it, then publishing

With `npm run dev` running, open the page at `localhost:4321` and the section it
belongs to. Then:

```
git add -A
git commit -m "Add: best AI tools for PDFs"
git push
```

Netlify rebuilds automatically.

---

## House rules that are built into the templates

These are stated on the pages themselves, so the writing has to match them.

1. **Anything perishable carries its date.** Prices, model capabilities and
   benchmark scores change monthly. That is what `checked` is for.
2. **No affiliate links.** Every roundup and comparison says so on the page. If
   this ever changes, the templates and the editorial policy both need updating
   first.
3. **Nothing is published without a person reading it.** The editorial policy
   commits to this. It is a promise to readers, so keep it.
4. **News is explained, not announced.** Link the primary source and say what
   changed, rather than repeating a press release.
5. **No detail goes in that you have not checked.** If you cannot find a figure
   at its source, write around it. An article that says "we could not confirm
   this" is worth more than one that guesses, and the roundup templates have a
   section built in for exactly that.
6. **No em dashes.** The house style uses commas and full stops. A quick check
   before you commit: search the file for the character and replace any you
   find.

---

## Common mistakes

**The page 404s.** The settings block needs `---` on its own line at the very
top and again at the end, and the file must be in the right folder.

**The page renders but looks wrong.** A value with a colon in it needs quotes:
`title: "Claude vs ChatGPT: which one"` — without the quotes, YAML reads that
colon as a new field.

**A list item is ignored.** Indentation in the settings block is two spaces, and
it has to be spaces rather than tabs.

**The article does not appear on its hub.** Check `cluster` is spelled exactly
`"AI Basics"` or `"Deep Dives"`, and that `date` is in `YYYY-MM-DD` form.

**You want to work on something without publishing it.** Add `draft: true` to
the settings block. It stays out of every listing until you remove it.
