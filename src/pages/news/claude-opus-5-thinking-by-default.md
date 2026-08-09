---
layout: ../../layouts/News.astro
title: "What Claude Opus 5 Changes For Developers"
description: "Anthropic turned extended thinking on by default and left the price alone. The benchmark jumps are real, the API change is a breaking one, and the interesting number is not the one on the scoreboard."
topic: "Models"
date: "2026-07-28"
readingTime: "7 min read"
image: "/img/news/opus-5.svg"
keyword: "Claude Opus 5"
keywords: "Claude Opus 5 pricing, extended thinking default, Anthropic agentic coding, SWE-bench Verified"
source: "https://www.marktechpost.com/2026/07/24/meet-the-new-claude-opus-5-frontier-class-agentic-coding-and-computer-use-at-unchanged-opus-pricing/"
sourceName: "MarkTechPost, reporting Anthropic's launch figures for Claude Opus 5"
takeaways:
  - "Released 24 July 2026 at $5 per million input tokens and $25 per million output, unchanged from Opus 4.8."
  - "Thinking is now on by default. Previously it had to be enabled explicitly."
  - "The largest reported jumps are on agentic benchmarks, not on knowledge tests."
  - "Disabling thinking above high effort now returns a 400 error, which is a breaking change for existing code."
faq:
  - q: "How much does Claude Opus 5 cost?"
    a: "$5 per million input tokens and $25 per million output tokens, the same as Opus 4.8. Because thinking is on by default and thinking tokens are billed as output, the same request can cost more than it did before even though the rate card did not change."
  - q: "What is different about thinking being on by default?"
    a: "Previously a request ran without extended thinking unless you enabled it. Now it runs with thinking unless you turn it down, and above high effort you cannot turn it off at all. The effort parameter controls depth, and max_tokens caps thinking and visible output together."
  - q: "Are the benchmark scores independent?"
    a: "No. These are vendor reported figures published by Anthropic at launch. They are useful as a signal of where the work went, and they are not the same thing as an independent evaluation."
  - q: "Should I upgrade immediately?"
    a: "If your product is agentic, meaning it uses tools in a loop over many steps, the reported gains are in exactly that area and worth testing. If you mostly do single turn text generation, the change to default thinking may raise your costs without changing your output much."
---

Anthropic released Claude Opus 5 on 24 July 2026. The rate card did not move. The default behaviour did, and that is the part that will show up in your invoice.

## The change nobody is talking about

Extended thinking used to be opt in. A request ran normally unless you explicitly turned reasoning on.

That is reversed. Thinking is on by default, an `effort` parameter controls how much of it happens, and `max_tokens` now caps thinking and visible output together rather than just the answer.

There is a hard edge to this. Above `high` effort you cannot disable thinking at all. The API returns a 400 error if you try. If you have code that switches thinking off to keep responses fast, that code breaks.

The pricing consequence follows from how thinking is billed. Reasoning tokens are output tokens. At $25 per million output, a model that now thinks before answering by default will produce a larger bill for the same prompt, on an unchanged rate card. Nobody raised the price. The average request just got bigger.

## Where the gains actually are

Anthropic published a set of scores at launch comparing Opus 5 with Opus 4.8. The pattern in them is more interesting than any single number.

<figure class="chart">
  <img src="/img/charts/opus-5-benchmarks.svg" alt="Grouped bar chart comparing Claude Opus 4.8 and Claude Opus 5 on FrontierBench, OSWorld, Zapier AutomationBench and ARC-AGI-3" width="680" height="338" loading="lazy" />
  <figcaption>Vendor reported scores at launch, 24 July 2026. Benchmarks run by the model's developer are a signal of intent, not an independent result.</figcaption>
</figure>

The jumps cluster in one place. FrontierBench went from 18.7% to 43.3%. ARC-AGI-3 went from 1.52% to 30.16%. OSWorld, which measures a model operating a computer, went from 55.7% to 70.57%.

Those are agentic benchmarks. They measure a model doing a task over many steps with tools, rather than answering a question in one turn.

| Benchmark | What it measures | Opus 4.8 | Opus 5 |
|---|---|---|---|
| FrontierBench v0.1 | Hard multi step problems | 18.7% | 43.3% |
| OSWorld 2.0 | Operating a computer | 55.7% | 70.57% |
| Zapier AutomationBench | Real workflow automation | 17.0% | 26.0% |
| ARC-AGI-3 | Abstract reasoning | 1.52% | 30.16% |
| SWE-bench Verified | Fixing real software issues | not stated | 96.0% |
| Humanity's Last Exam | Expert knowledge, no tools | not stated | 56.3% |

## Reading these numbers properly

Two things are worth holding on to.

**These are vendor benchmarks.** Anthropic ran them, Anthropic published them, and Anthropic chose which ones to publish. That is not an accusation, it is how every model launch works. It means the numbers tell you where the company put its engineering effort, which is genuinely useful, and it does not tell you what will happen on your workload.

**A 96% on SWE-bench Verified does not mean 96% of your bugs.** Benchmark suites are curated. The tasks are well specified, the repositories are public, and the evaluation is automated. Your codebase is none of those things. Treat the score as evidence that a category of work got easier, not as a completion rate you can plan against.

The number that should get more attention is Zapier AutomationBench at 26.0%. That benchmark is closer to what a business actually wants from an agent, and the best available model gets roughly a quarter of it right. Read alongside the headline scores, that is a useful corrective. For more on why these evaluations behave this way, our explainer on [how AI models are evaluated](/articles/how-ai-models-are-evaluated) covers what benchmark scores can and cannot support.

## What to do about it

If you run anything agentic, test it. The reported gains are concentrated exactly where agent products live, and a 15 point jump on computer use is the difference between a demo and a feature. [How AI agents work](/articles/how-ai-agents-work) explains the loop these benchmarks are exercising.

If you run single turn generation, check your costs before and after. Default thinking is a sensible default for hard problems and a waste on "rewrite this paragraph". The `effort` parameter exists for that reason and it is now the parameter that decides your unit economics.

And if you have code that disables thinking, find it before it finds you. A 400 error in production at 2am is a poor way to learn about a breaking change.
