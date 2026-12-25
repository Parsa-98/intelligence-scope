---
layout: ../../layouts/Article.astro
title: "What Is AGI? The Definition Problem Nobody Has Solved"
short: "What is AGI"
description: "Nobody agrees what artificial general intelligence means, which is why nobody can agree when it arrives. Here are the competing definitions, the three camps, and what would actually count as evidence."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-07-22"
updated: "2026-08-09"
readingTime: "9 min read"
image: "/img/illustrations/articles/what-is-agi-crossroads-to-the-mountains.webp"
keyword: "what is AGI"
keywords: "artificial general intelligence, AGI definition, narrow AI vs AGI, AGI timeline debate"
takeaways:
  - "There is no agreed definition or test for AGI, so predictions about when it will arrive are often about different things even when they use the same word."
  - "The Turing test measures convincing conversation, not general capability, and versions of it have been passed by systems that still fail at tasks a child manages."
  - "Benchmark saturation and training data contamination make it hard to design any new AGI test whose high score would reliably prove general capability."
  - "Researchers hold at least three distinct positions: that scaling current methods gets there, that something fundamental such as grounding or continual learning is missing, or that the question itself is malformed."
  - "The clearest evidence to watch for is genuine transfer, sample efficiency, reliable self-assessment and long-horizon coherence, capabilities current systems clearly lack, rather than another benchmark record."
faq:
  - q: "What does AGI stand for?"
    a: "AGI stands for artificial general intelligence, a hypothetical system able to handle any intellectual task a person can, transferring competence between domains instead of being trained separately for each one. No agreed test exists for confirming a system has reached it, which is a large part of why the term gets used more confidently than it is understood."
  - q: "Has AGI already been achieved?"
    a: "No system in deployment today meets even a rough version of the definition, because current systems do not reliably transfer a skill learned in one domain to an unrelated one without retraining. Claims that AGI has arrived usually rely on a narrower, unstated definition than the one most people mean, such as passing a particular exam."
  - q: "Why can’t researchers agree on a test for AGI?"
    a: "Every proposed test runs into one of two problems: benchmark saturation, where models improve until they beat the test without clearly gaining the underlying capability, or contamination, where test material has leaked into training data and inflates the score. Because the test keeps failing, the definition it was meant to operationalise never gets settled either."
  - q: "When will AGI arrive?"
    a: "Nobody can answer this reliably, because predictions about when AGI arrives are downstream of an unresolved disagreement about what AGI actually is. Two people confidently naming different decades are often describing different events, not disagreeing about the timing of the same one."
  - q: "What would count as real evidence that AGI has been reached?"
    a: "Genuine transfer of a skill to an unrelated domain without retraining, learning a new competence from only a few examples and keeping it, reliable self-assessment of what the system does and does not know, and coherent pursuit of a goal over long stretches without drifting. Current systems clearly lack all four, which is why progress on them matters more than another benchmark record."
---

Artificial general intelligence describes a system that could handle any intellectual task a person can, carrying competence between domains instead of being trained separately for each.

That is the standard one-line definition, and it falls apart the moment you press on it. Which people? Any task, or most tasks? Handled how well?

The vagueness is not sloppiness on the part of whoever wrote the sentence. There is genuinely no agreed definition, and that absence shapes every argument you will ever read about it.

## The disagreement starts with the people closest to it

Before getting into definitions, it helps to see how differently this technology looks depending on where you stand.

<figure class="chart">
  <img src="/img/illustrations/charts/experts-vs-public.svg" alt="Grouped bar chart comparing AI experts and the US public on excitement, expected personal benefit and expected effect on jobs, with experts far more positive on all three" width="680" height="338" loading="lazy" />
  <figcaption>The same three questions, asked of people who build these systems and of everybody else. The gap is not small.</figcaption>
</figure>

Those figures come from [Pew Research Center](https://www.pewresearch.org/internet/2025/04/03/how-the-us-public-and-ai-experts-view-artificial-intelligence/), which surveyed 1,013 AI experts and 5,410 US adults. On whether AI will benefit them personally, 76% of experts said yes against 24% of the public.

Keep that gap in mind. Much of the AGI conversation is conducted between people on the left-hand bars, and reported to people living on the right-hand ones.

## What exists today, for contrast

Essentially all deployed AI is **narrow**: capable inside a defined domain and useless outside it. [What artificial intelligence covers](/articles/what-is-artificial-intelligence/) sets out that distinction in full.

The reason it feels blurrier than it used to is that large language models are narrow across an unusually wide range. One system drafts an email, explains a legal concept, writes working code and translates Japanese. That is not general intelligence, and it is not the old picture of narrow either, and honest people disagree about how much that matters.

What is missing is easier to see in the failures. Current systems do not reliably learn a new skill from a handful of examples and keep it. They do not carry knowledge from one session to the next without an external memory bolted on. They do not notice when a problem has quietly changed shape.

## Why nobody can agree on a test

The Turing test was the historical answer and it has aged badly. It measures whether a system can imitate human conversation convincingly, which turned out to be a test of one specific skill rather than of general capability. Systems pass versions of it while failing at things a child manages.

Every replacement proposal hits one of two problems.

**Benchmark saturation.** A test gets defined, models improve until they beat it, and it becomes clear the test measured something narrower than intended. This has happened repeatedly, which should make anyone cautious about the next one. [How AI models are evaluated](/articles/how-ai-models-are-evaluated/) covers the pattern.

**Contamination.** If the test material appeared anywhere in the training data, a high score may reflect memorisation rather than capability. With training sets spanning much of the public internet, guaranteeing a clean test is genuinely hard.

Some researchers propose economic definitions instead: a system counts as general when it can do a substantial fraction of paid human work. That is at least measurable, and it conflates capability with deployment, which depends on regulation, trust, cost and infrastructure as much as on intelligence.

> The disagreement about when AGI will arrive is downstream of a disagreement about what it is. Two people confidently predicting different decades are frequently not predicting the same event.

None of the proposals has become standard, and each is popular with a different audience for a different reason.

| Definition | What it requires | Who tends to use it |
| --- | --- | --- |
| Turing test | Convincing a human it is talking to another human | Popular and historical discussion, now widely seen by researchers as a weak test |
| Transfer across domains | Handling arbitrary intellectual tasks the way a person adapts, without retraining | Most technical definitions used in AI research |
| Economic definition | Performing a substantial fraction of paid human work | Some economists and industry commentators, since it is at least measurable |
| The question is malformed | Rejects a single threshold, treats intelligence as a bundle of separate capabilities | Researchers sceptical that AGI is one thing that gets achieved |

## The three camps, fairly stated

Coverage rarely presents these evenly, so it is worth knowing all three.

**Scaling continues to work.** Capability has improved predictably with more data, more parameters and more compute, and no ceiling has been established. On this view, current methods plus more resources plus incremental architectural work gets there.

**Something is missing.** Language models learn statistical structure in text, and text is a lossy record of the world. On this view, general intelligence needs grounding in the physical world, causal models, or a kind of continual learning that current training does not provide.

**The question is malformed.** Intelligence is not one quantity to be scaled up. It is a bundle of loosely related capabilities, and asking when machines will have it is like asking at what point a vehicle becomes a good vehicle.

All three are held by serious researchers. Anyone presenting one as settled consensus is overstating.

## What would actually be evidence

Rather than tracking predictions, watch for capabilities today's systems clearly lack.

- **Genuine transfer.** Learning a skill in one domain and applying it in an unrelated one, without retraining.
- **Sample efficiency.** Picking up a new competence from a few examples and keeping it.
- **Reliable self-assessment.** Knowing what it does not know, consistently enough that the signal is worth trusting.
- **Long-horizon coherence.** Pursuing a goal over days or weeks without drifting or losing the thread.

Progress on any one of these would tell you more than another benchmark record. [Reasoning models](/articles/how-reasoning-models-work/) are the current attempt at the fourth, and they are worth watching for that reason.

## Why the term needs handling carefully

AGI does commercial work. It justifies enormous investment, attracts talent, and frames regulation. That does not make anybody dishonest, and it does mean the incentive to describe current systems as nearly-there is strong and widely shared.

The practical advice is unglamorous. When you meet a claim about AGI, ask what definition is being used and what evidence is offered. Most of the time one or both will be missing, and that absence is itself the useful finding.

---

For the ground floor of all this, start with [what artificial intelligence actually means](/articles/what-is-artificial-intelligence/). For what today's most capable systems are really doing, [how large language models work](/articles/how-language-models-work/) is the honest answer.
