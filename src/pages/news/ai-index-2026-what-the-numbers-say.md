---
layout: ../../layouts/News.astro
title: "The Numbers Behind The 2026 AI Index"
description: "Private investment more than doubled to $581 billion, Europe produced two notable models to America's fifty, and compute is growing threefold a year. What the figures support, and what they do not."
topic: "Research"
date: "2026-07-07"
readingTime: "7 min read"
image: "/img/news/ai-index.svg"
keyword: "AI Index 2026"
keywords: "Stanford AI Index, AI investment 2025, notable model releases, AI compute growth"
source: "https://hai.stanford.edu/ai-index/2026-ai-index-report"
sourceName: "Stanford HAI, the 2026 AI Index Report"
takeaways:
  - "Global private AI investment passed $581 billion in 2025, more than double the $253 billion of 2024."
  - "The United States produced 50 notable models in 2025. China produced 30. Europe produced 2."
  - "Industry now accounts for over 90% of notable models, up from just under 50% in 2015."
  - "Training compute has grown more than threefold every year since 2022, and 30 fold since 2021."
faq:
  - q: "What is the AI Index?"
    a: "An annual report from the Stanford Institute for Human-Centered AI that collects measurements of the field across research, technical performance, economy, policy and public opinion. It is the closest thing the field has to an agreed set of numbers."
  - q: "Does more investment mean the technology is working?"
    a: "It measures belief, not results. Investment is a forecast made with money. It tells you what a large number of well informed people expect, which is worth knowing and is not the same as evidence of return."
  - q: "Why did Europe produce only two notable models?"
    a: "The Index counts notable models by a specific definition, and the count is dominated by organisations with the capital to train frontier systems. Europe has strong research output and comparatively little frontier scale compute, and the figure reflects the second of those more than the first."
  - q: "What does the energy comparison mean in practice?"
    a: "The report cites roughly 23 watts for a DeepSeek V3 inference against about 5 watts for Claude 4 Opus. That is a per query figure and it varies enormously by model, prompt length and hardware. It is a useful order of magnitude, not a number to build a cost model on."
---

Stanford's Human-Centered AI institute published the 2026 edition of its AI Index. It is the least exciting document in the field and the most useful, because it is one of the few places where the numbers are gathered in one place with their definitions attached.

Here is what stands out, and what each figure will and will not support.

## Money moved first

Global private investment in AI passed $581 billion in 2025. The 2024 figure was $253 billion. The United States accounted for over $344 billion of the 2025 total.

<figure class="chart">
  <img src="/img/charts/ai-index-investment.svg" alt="Bar chart of global private AI investment showing 253 billion dollars in 2024 rising to 581 billion in 2025, with 344 billion from the United States" width="680" height="164" loading="lazy" />
  <figcaption>Global private investment in AI. Source: Stanford HAI AI Index 2026, as reported by IEEE Spectrum.</figcaption>
</figure>

A doubling in one year is the sort of number that gets quoted without its meaning attached. Investment is a forecast expressed in money. It measures what a large number of well capitalised people expect to happen, which is genuinely informative, and it is not evidence that the expectation is correct. The same measure doubled for several things in the last two decades that did not work out.

What it does support is a statement about attention. Whatever else is true, this field is being resourced at a scale that makes the next two years different from the last two.

## Where the models come from

The concentration is the story.

<figure class="chart">
  <img src="/img/charts/ai-index-models-region.svg" alt="Bar chart of notable AI model releases in 2025 by region, showing 50 from the United States, 30 from China and 2 from Europe" width="680" height="180" loading="lazy" />
  <figcaption>Notable model releases in 2025 by region. Source: Stanford HAI AI Index 2026, as reported by IEEE Spectrum.</figcaption>
</figure>

Fifty from the United States, thirty from China, two from Europe.

The European number is the one that provokes, and it needs handling carefully. It is not a measure of research quality, of published papers, or of the researchers working in European institutions. It counts notable models, and training a notable model in 2025 required capital and compute at a scale that very few European organisations command. The figure describes an industrial position, not an intellectual one.

The second concentration is sharper still. Industry produced 87 notable models in 2025 against seven from everywhere else combined, and now accounts for over 90% of notable models against just under 50% in 2015.

That has a consequence people underrate. When almost all frontier systems come from companies, almost all evaluation of frontier systems is done by the organisations that built them. It is the same reason we treat vendor benchmarks the way we do in our coverage of model launches.

## Compute, and what it costs

Training compute has grown more than threefold every year since 2022, and thirty fold since 2021. Nvidia supplies over 60% of total AI compute capacity.

The report also puts numbers on energy that are worth quoting carefully. It cites over 72,000 tons of carbon equivalent emissions associated with Grok 4, and per inference figures of around 23 watts for DeepSeek V3 against about 5 watts for Claude 4 Opus.

Per query energy varies with prompt length, model size, batching and hardware, so treat those as an order of magnitude rather than a specification. The direction is what matters: a single query is small, the aggregate is not, and the aggregate is growing faster than efficiency is improving.

## The public is not where either camp assumes

| Measure | Figure |
|---|---|
| Believe benefits outweigh drawbacks | 59%, up from 55% in 2024 |
| Say they understand AI well | 68% |
| Say AI products make them nervous | 52% |
| Trust regulation, Singapore | 81% |
| Trust regulation, United States | 31% |

The two most quoted numbers here contradict each other only if you assume people hold a single view. A majority think the benefits win and a majority are nervous. Both can be true of the same person, and usually are.

The trust gap between Singapore at 81% and the United States at 31% is the figure with the most practical consequence. Regulation gets built where people believe regulators are competent, and the same rule lands very differently in the two places.

## What the Index is actually good for

Not for settling arguments about whether AI is overhyped. It contains numbers that support both cases and it is honest about that.

It is good for calibration. When somebody tells you the field is slowing down, the compute curve is a fact they have to account for. When somebody tells you Europe is a frontier player, the number two is a fact they have to account for. When somebody quotes a benchmark, the fact that over 90% of notable models come from industry is a reason to ask who ran it.

If you want to understand why those benchmarks behave the way they do, [how AI models are evaluated](/articles/how-ai-models-are-evaluated) covers the mechanics. For the underlying question of what is actually being measured when a model improves, start with [what machine learning is](/articles/what-is-machine-learning).
