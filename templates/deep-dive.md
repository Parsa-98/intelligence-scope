---
layout: ../../layouts/Article.astro
title: "How Something Actually Works, In Plain Terms"
description: "One or two sentences. This is what shows on Google and on every listing page, so make it a real summary rather than a teaser. Keep it under about 170 characters."
cluster: "Deep Dives"
topic: "Deep Dives"
date: "2026-08-15"
readingTime: "9 min read"
image: "/img/art/your-file-name.svg"
keyword: "the one phrase this page is for"
keywords: "four to eight related phrases, separated by commas, that a reader might type"
takeaways:
  - "Four or five sentences. Each one complete on its own, with no hedging."
  - "Somebody who reads only this box should still have learned something true."
  - "Do not write 'this article explains'. Write the thing the article explains."
  - "Concrete beats general. A number or a name beats an adjective."
faq:
  - q: "A question somebody would actually type into a search box?"
    a: "Two to four sentences. Direct answer in the first one, caveat in the second. It has to make sense to somebody who has not read the article."
  - q: "Another question, not overlapping the first?"
    a: "Four or five of these in total. They also become FAQ structured data, which is how they can appear directly in search results."
---

Open with the thing itself. No throat clearing, no "in this article we will look at".

One idea per paragraph. Paragraphs are allowed to be one line long when the line earns it.

## The first section, phrased as a statement rather than a topic

Deep Dives readers already have the basics, so you can use the vocabulary without stopping to define it. Link back to the AI Basics page instead, like [what a large language model is](/articles/what-is-a-large-language-model), and keep moving.

Aim for four to six of these H2 sections. The contents list at the side builds itself from them.

## A section where a table does the work

Introduce it with a sentence, then let it carry the comparison.

| Thing | What it does | What it does not do |
| --- | --- | --- |
| First row | Short cell | Short cell |
| Second row | Short cell | Short cell |
| Third row | Short cell | Short cell |

Three to six rows. Every article on the site has at least one table.

## A section with a chart, if you have a figure worth charting

Only chart a number you have read at its source. If the only place it appears is
somebody's blog post, leave it out. To add one, generate the SVG into
`public/img/charts/` and drop this in:

<figure class="chart">
  <img src="/img/charts/your-chart.svg" alt="Describe what the chart shows, not that it is a chart" width="680" height="300" loading="lazy" />
  <figcaption>Say something the chart cannot say for itself. The source is already inside the image.</figcaption>
</figure>

If there is no real figure, use no chart. An honest page with one table beats a padded one.

## What it is bad at

Say it plainly. This is the section that makes the rest of the page credible, and
it is the one most publications skip.

> A pull quote, for the one sentence you want somebody to remember.

## Where this leaves you

Close with the practical consequence rather than a summary. The reader can
scroll up.

Two or three external links across the whole piece, in sentences, pointing at
primary sources only: a paper on arxiv.org, a report from hai.stanford.edu, a
survey from pewresearch.org, a regulator, or a vendor's own documentation.
Never a content farm or a competitor's blog post.

---

Close with one or two internal links that are a genuine next step, such as
[how AI models are evaluated](/articles/how-ai-models-are-evaluated).
