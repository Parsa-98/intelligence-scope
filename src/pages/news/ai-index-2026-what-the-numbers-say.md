---
layout: ../../layouts/News.astro
title: "The Numbers Behind The 2026 AI Index"
short: "The 2026 AI Index in numbers"
description: "Private investment more than doubled to $344.66 billion, the United States shipped 59 notable models to China's 35, and industry built 93 of them against academia's two. What the figures support, and what they do not."
topic: "Research"
date: "2026-07-07"
updated: "2026-08-09"
readingTime: "7 min read"
image: "/img/illustrations/news/ai-index-2026-bar-chart-city.webp"
keyword: "AI Index 2026"
keywords: "Stanford AI Index, AI investment 2025, notable model releases, AI compute growth"
source: "https://hai.stanford.edu/ai-index/2026-ai-index-report"
sourceName: "Stanford HAI, the 2026 AI Index Report"
takeaways:
  - "Global private AI investment reached $344.66 billion in 2025, more than double the $151.48 billion of 2024."
  - "The United States produced 59 notable models in 2025, China 35 and South Korea 8."
  - "Industry built 93 notable models in 2025. Academia built two."
  - "Global AI compute capacity has grown 3.3 times a year since 2022, reaching 17.1 million H100 equivalents."
  - "Only 31% of Americans trust their own government to regulate AI effectively, the lowest figure among the countries surveyed."
faq:
  - q: "What is the AI Index?"
    a: "An annual report from the Stanford Institute for Human-Centered AI that gathers measurements of the field across research, technical performance, economy, policy and public opinion. It is the closest thing the field has to an agreed set of numbers, and every figure comes with its definition attached."
  - q: "Does more investment mean the technology is working?"
    a: "It measures belief, not results. Investment is a forecast made with money. It tells you what a large number of well informed people expect, which is worth knowing, and it is not the same as evidence of a return."
  - q: "Why does the United States produce so many more notable models?"
    a: "The Index counts notable models by a specific definition, and that count is dominated by organisations with the capital to train frontier systems. The gap describes an industrial position rather than a difference in research quality, and it tracks where the compute is rather than where the researchers are."
  - q: "How much energy does one AI query use?"
    a: "The report gives per-query figures for a medium-length prompt of roughly 1,000 input and output tokens: about 23 watt hours for DeepSeek V3.2 and about 5 watt hours for Claude 4 Opus. Those vary enormously with prompt length, model size, batching and hardware, so treat them as an order of magnitude rather than a specification."
  - q: "Are these figures independent?"
    a: "The Index compiles them from named sources and states its methods, which is more than most published AI statistics manage. Some of the underlying data comes from industry surveys and some from vendors, so the Index inherits whatever limitations those carry. It is the best available starting point, not a final word."
---

Stanford's Human-Centered AI institute published the 2026 edition of its AI Index. It is the least exciting document in the field and the most useful, because it is one of the few places where the numbers are gathered together with their definitions attached.

Here is what stands out, and what each figure will and will not support.

## Money moved first

Global private investment in AI reached $344.66 billion in 2025. The 2024 figure was $151.48 billion. The United States accounted for $285.88 billion of the 2025 total.

<figure class="chart">
  <img src="/img/illustrations/charts/ai-index-investment.svg" alt="Bar chart of global private AI investment showing 151 billion dollars in 2024 rising to 345 billion in 2025, with 286 billion from the United States" width="680" height="164" loading="lazy" />
  <figcaption>A 127% rise in a single year, and one country holding most of it. Figures 4.2.2 and 4.2.11 of the report.</figcaption>
</figure>

A doubling in one year is the sort of number that gets quoted without its meaning attached. Investment is a forecast expressed in money. It measures what a large number of well capitalised people expect to happen, which is genuinely informative, and it is not evidence that the expectation is correct. The same measure doubled for several things in the last two decades that did not work out.

What it does support is a statement about attention. Whatever else is true, this field is being resourced at a scale that makes the next two years different from the last two.

## Where the models come from

The concentration is the story.

<figure class="chart">
  <img src="/img/illustrations/charts/ai-index-models-region.svg" alt="Bar chart of notable AI model releases in 2025 by country, showing 59 from the United States, 35 from China and 8 from South Korea" width="680" height="180" loading="lazy" />
  <figcaption>Notable model releases in 2025, by country. Figure 1.1.1 of the report.</figcaption>
</figure>

Fifty nine from the United States, thirty five from China, eight from South Korea. Everywhere else trails.

Those counts need handling carefully. They are not a measure of research quality, of published papers, or of where the good researchers are. They count notable models, and training a notable model in 2025 required capital and compute at a scale very few organisations command. The figure describes an industrial position, not an intellectual one.

The second concentration is sharper still.

<figure class="chart">
  <img src="/img/illustrations/charts/ai-index-industry-vs-academia.svg" alt="Bar chart showing 93 notable AI models released by industry in 2025 against 2 from academia" width="680" height="146" loading="lazy" />
  <figcaption>Ninety three against two. Figure 1.1.4 of the report.</figcaption>
</figure>

That has a consequence people underrate. When almost every frontier system comes from a company, almost every evaluation of a frontier system is run by the organisation that built it. It is the same reason we treat vendor benchmarks the way we do in [our coverage of model launches](/news/claude-opus-5-thinking-by-default/).

## Compute, and what it costs

Global AI compute capacity has grown 3.3 times a year since 2022, reaching 17.1 million H100 equivalents. Nvidia accounts for over 60% of it.

The report also puts numbers on energy that are worth quoting precisely. For a medium-length prompt of roughly 1,000 input and output tokens, it gives about 23 watt hours per query for DeepSeek V3.2, 21.9 for GPT-5 at high effort, and around 5 for Claude 4 Opus, with the DeepSeek figure carrying roughly 14 grams of carbon dioxide equivalent against 1.6 grams for Claude.

Per query energy varies with prompt length, model size, batching and hardware, so treat those as an order of magnitude rather than a specification. The direction is what matters. A single query is small. The aggregate is not, and the aggregate is growing faster than efficiency is improving.

## The trust gap is the political finding

Only 31% of Americans trust their own government to regulate AI effectively, the lowest figure among the countries surveyed. The report also notes that the European Union is trusted more than either the United States or China to regulate AI well.

Alongside that sits the expectations gap between the people building this technology and everybody else.

| Measure | Figure |
|---|---|
| Americans who trust their government to regulate AI effectively | 31%, the lowest of the countries surveyed |
| Experts expecting a positive effect on jobs | 73% |
| The public expecting a positive effect on jobs | 23% |
| Global AI compute capacity, 2025 | 17.1 million H100 equivalents |
| Nvidia's share of that capacity | over 60% |

On the effect of AI on jobs the gap is fifty points, on the same question, asked the same way.

Regulation gets built where people believe regulators are competent. A rule that works in one jurisdiction lands very differently in another, and that is a fact about trust rather than about drafting.

## What the Index is actually good for

Not for settling arguments about whether AI is overhyped. It contains numbers supporting both cases and it is honest about that.

It is good for calibration. When somebody tells you the field is slowing down, the compute curve is a fact they have to account for. When somebody quotes a benchmark, the ninety three against two is a reason to ask who ran it. When somebody predicts a regulatory response, the 31% is a reason to doubt it will look the same everywhere.

If you want to understand why those benchmarks behave the way they do, [how AI models are evaluated](/articles/how-ai-models-are-evaluated/) covers the mechanics. For the underlying question of what is actually being measured when a model improves, start with [what machine learning is](/articles/what-is-machine-learning/).
