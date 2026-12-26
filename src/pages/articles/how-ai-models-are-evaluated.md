---
layout: ../../layouts/Article.astro
title: "How AI Models Are Evaluated, and Why Benchmarks Mislead"
short: "How AI models are evaluated"
description: "Benchmark scores decide funding, coverage and adoption. Here is what they measure, the four ways they break, and how to read a results table properly."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-07-13"
readingTime: "9 min read"
image: "/img/illustrations/articles/how-ai-models-are-evaluated-paper-planes.webp"
keyword: "how are AI models evaluated"
keywords: "AI benchmarks explained, benchmark contamination, LLM evaluation, model leaderboards, eval methodology"
takeaways:
  - "A benchmark score measures performance on that specific test, not general capability, and treating the two as the same thing is the single most common error in AI coverage."
  - "Benchmarks break in four distinct ways: contamination from training data, saturation once scores near the ceiling, construct mismatch between what is tested and what is claimed, and prompt sensitivity that can shift scores by several points."
  - "Code benchmarks are more trustworthy than most others because correctness is checked by running the program, not by another model's opinion."
  - "Human preference evaluation rewards answers that are longer and more confidently phrased, somewhat independently of whether they are actually correct."
  - "A private test set of a few hundred realistic examples, kept off the public internet, tells you more about a model's fit for your task than any public leaderboard."
faq:
  - q: "What is benchmark contamination?"
    a: "Contamination happens when the questions in a test appeared somewhere in a model's training data, so a high score partly reflects memorisation rather than genuine capability. Training corpora now span much of the public web, so this is a real risk for openly published benchmarks, and few labs check for it thoroughly."
  - q: "Why do AI benchmark scores not match real-world performance?"
    a: "A benchmark tests a specific, narrow skill, such as answering multiple-choice science questions, and that is not the same as the broader competence the headline number implies. Scores can also be inflated by contamination or narrowed by saturation, so the gap between the claimed capability and what the test actually measured is often where overclaiming lives."
  - q: "What does it mean when a benchmark is saturated?"
    a: "Saturation is when scores across leading models cluster near the ceiling, so the test stops discriminating between them. At that point the remaining gap is often dominated by ambiguous or mislabelled questions, meaning a model can lose points for giving a defensibly correct answer."
  - q: "Are AI leaderboards reliable?"
    a: "They are useful as a rough filter, not as a final answer, because self-reported numbers from a model's own lab deserve more scepticism than independently reproduced ones, and a difference smaller than the run-to-run variation is not a real difference. Whether the evaluation code is public and whether contamination was checked matter more than the score itself."
  - q: "How should I test an AI model before using it for real work?"
    a: "Build a small private set of realistic cases from your own data, ideally fifty to a couple of hundred, with answers you agree on, and keep it off the internet so it cannot leak into future training runs. Run every candidate model against it under identical conditions and measure the failures you actually care about, such as fabrication rate or cost per resolved case, rather than relying on published leaderboards alone."
---

Every model release arrives with a table of numbers. The numbers move markets, direct research funding and decide what gets adopted. They are also, taken at face value, one of the least reliable artefacts in the field.

This is not because anyone is necessarily cheating. It is because measuring a general-purpose system is a genuinely hard problem, and the standard methods have known failure modes that rarely appear in the announcement.

## What a benchmark actually is

A benchmark is a fixed set of questions with known answers, plus a scoring rule. Run the model, compare outputs, report the percentage.

The categories you will meet most often:

- **Knowledge and reasoning**. Multiple-choice questions across academic subjects.
- **Mathematics**. From school-level word problems to competition papers.
- **Code**. Write a function, run the test suite, count passes.
- **Long context**. Bury a fact in a very long document and ask for it back.
- **Safety**. Attempt to elicit harmful output and measure refusals.

Code benchmarks are the most trustworthy of these, for a simple reason: correctness is checked by running the program, not by another model's opinion.

The shared percentage format hides how differently these categories fail. The table below sets out what each one actually checks, against what it leaves unexamined.

| Benchmark type | What it tests | What it does not tell you |
| --- | --- | --- |
| Knowledge and reasoning | Whether the model selects the correct answer among academic-style multiple-choice questions | Whether it can explain the reasoning, or apply the knowledge outside a multiple-choice format |
| Mathematics | Whether the model reaches the correct final answer | Whether the working shown to get there is valid, since a right answer can follow flawed steps |
| Code | Whether generated code passes a given test suite | Whether the code is safe, maintainable or efficient beyond satisfying those specific tests |
| Long context | Whether a single fact can be retrieved from a long document | Whether the model can reason across several facts spread through that document at once |
| Safety | Whether the model refuses a fixed set of harmful prompts | Whether it resists prompts phrased differently, or refuses so broadly that it becomes unhelpful |

## The four ways they break

**Contamination.** If the test questions appeared anywhere in the training data, the score partly measures memorisation. With training corpora spanning much of the public web and benchmarks published openly, this is not a hypothetical risk. Some labs now report contamination checks; many do not, and the checks that exist are imperfect.

**Saturation.** Once scores approach the ceiling, a benchmark stops discriminating. The remaining gap is often dominated by ambiguous or incorrectly labelled questions, so a model can lose points for being right. Several widely quoted benchmarks are known to contain a meaningful share of flawed items.

**Construct mismatch.** A test measures something narrower than its name suggests. Scoring well on multiple-choice science questions demonstrates a specific skill, not scientific competence. The gap between the two is where most overclaiming lives.

**Prompt sensitivity.** The same model on the same benchmark can vary by several points depending on formatting, example selection and decoding settings. When two models are separated by less than that, the ranking is noise.

> A benchmark number is a measurement of performance on that benchmark. Treating it as a measurement of capability is the single most common error in AI coverage.

## Human preference, and its own problem

Because automated benchmarks miss so much, human evaluation is used alongside them, most visibly through arena-style comparisons where people vote between two anonymous answers.

This captures things a fixed test cannot: helpfulness, tone, whether the answer actually addressed the question. It has a well-documented weakness. Raters reward answers that are longer, more confidently phrased and better formatted, somewhat independently of whether they are correct. Optimising hard against human preference can therefore produce a model that is more pleasant and no more accurate.

Using a strong model as the judge, now common because it is cheap and scales, inherits these biases and adds a preference for output resembling its own style.

## How to read a results table properly

A published set of scores usually looks something like this.

<figure class="chart">
  <img src="/img/illustrations/charts/opus-5-benchmarks.svg" alt="Grouped bar chart comparing two versions of the same model across four benchmarks, with large gains on three of them" width="680" height="338" loading="lazy" />
  <figcaption>Scores published by a model's own developer at launch, July 2026. Presented here as an example of the format, not as an independent result. Note that the benchmarks chosen are the ones where the gain is largest.</figcaption>
</figure>

Nothing in that chart is false. It is still an argument rather than a measurement, because somebody chose which four benchmarks to draw.

Six questions, in rough order of usefulness.

1. **Who ran the evaluation?** Self-reported numbers from the model's own lab deserve more scepticism than independent replication.
2. **Is the evaluation code public?** If nobody can reproduce it, the number is a claim, not a result.
3. **Are error bars given?** A difference smaller than the variation across runs is not a difference.
4. **What settings were used?** Temperature, prompt template and whether the model was allowed multiple attempts change scores substantially.
5. **Was contamination checked?** Absence of a statement is not evidence of absence.
6. **Does the benchmark resemble your task?** This matters more than every other question combined.

## What good evaluation looks like in practice

If you are [choosing a model for real work](/best/best-large-language-models/), public benchmarks are a filter for the shortlist, not the decision.

Build a small private test set from your own data, fifty to a couple of hundred realistic cases with answers you agree on. Keep it off the internet so it cannot leak into anyone's training corpus. Run every candidate against it under identical conditions, and measure the failure modes you actually care about, whether that is fabrication rate, format compliance, or cost per resolved case.

A private evaluation of two hundred real examples will tell you more than any leaderboard, and it will keep telling you the truth after the leaderboard saturates.

---

For why a fluent answer and a correct one are different things, how large language models work explains the mechanism. For grounding answers in sources you control, retrieval-augmented generation is the standard approach.
