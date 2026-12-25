---
layout: ../../layouts/Article.astro
title: "How AI Search Engines Work, and How They Fail"
short: "How AI search engines work"
description: "AI search retrieves pages, then writes an answer from them. Here is the pipeline, why citations can look right and be wrong, and how to check one properly."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-07-11"
readingTime: "8 min read"
image: "/img/illustrations/articles/ai-search-engines-magnifying-glass.webp"
keyword: "how do AI search engines work"
keywords: "AI search explained, AI overviews, generative search, citation accuracy, answer engines"
takeaways:
  - "AI search differs from traditional search only in the last step, synthesis, since query understanding, retrieval and reranking are largely the same technology conventional search engines already used."
  - "A citation next to a claim in an AI answer confirms the model saw that page, it does not confirm the sentence in front of it actually came from that page."
  - "The most common citation failure is unsupported attribution, where the cited page is real and roughly on topic but does not contain the specific claim attributed to it."
  - "Retrieval ranks pages by popularity and optimisation as well as accuracy, so a widely repeated error can outrank a correct but less-linked source and get stated as fact."
  - "Checking an AI answer takes about thirty seconds: open a citation and search for the specific claim, check the dates, rephrase the question, and treat unsourced precise figures as high risk."
faq:
  - q: "Why does an AI search answer cite a source that doesn’t actually support the claim?"
    a: "Because the citation is generated alongside the answer as likely text, not traced back to where the claim came from. The cited page is often real and on topic, it simply does not contain the specific sentence being attributed to it, which is the most common and hardest to spot failure in AI search."
  - q: "How is AI search different from a regular search engine?"
    a: "Only the final stage differs. Query understanding, retrieval against an index and reranking of candidate pages are largely the same technology conventional search has used for years. The new part is synthesis, where a language model reads the top passages and writes an answer with citations attached, instead of leaving you a list of links to read yourself."
  - q: "How can I tell if an AI-generated answer is accurate?"
    a: "Open at least one citation and search the page for the specific claim rather than the general topic, check the dates on both the answer and its sources, and ask the same question with different phrasing to see whether the answer holds up. Specific figures given without a named source are the highest-risk sentences in any AI answer."
  - q: "What does AI search mean for website traffic?"
    a: "Readers who get a satisfactory answer directly in the results page have less reason to click through to the source, which pressures the traffic-based business model many sites depend on. Publishers are responding by writing for citation rather than clicks, with clear direct statements and unambiguous structure, though whether attribution without traffic sustains a site long term remains an open question."
  - q: "Can AI search get facts wrong even without inventing new information?"
    a: "Yes. Three distinct failures produce wrong answers from real sources: unsupported attribution, where the cited page does not contain the claim, blending, where details from several sources merge into one sentence no single source supports, and confident synthesis, where the system presents a contested point as settled because the format has no way to express disagreement."
---

Traditional search returns a list of documents and leaves the reading to you. AI search returns a written answer, assembled from documents you did not choose, with citations attached.

That is a meaningful change in what a search engine is for. It shifts the work of judging sources from the reader to the system, and it is worth understanding how that judgement is actually made, because it is less discerning than the polished output implies.

## The pipeline

**Query understanding.** Your question is rewritten, often into several separate searches. A question like "is it cheaper to run than the last one" may need earlier conversation turns folded in before it means anything searchable.

**Retrieval.** Those queries run against a conventional index. This part is largely the old technology: crawling, ranking, keyword and semantic matching. The quality ceiling of the whole system sits here.

**Reranking.** A model reorders the candidates by likely usefulness for the specific question, rather than general page quality.

**Synthesis.** The top passages are placed in a language model's context with an instruction to answer from them and cite as it goes.

The important thing to notice: only the last stage is new. AI search is retrieval-augmented generation pointed at the open web, and it inherits every strength and weakness of that pattern.

## Why citations can be wrong even when they look right

A citation in this context is not a record of where a claim came from. The model generates the answer and the citation markers together, both as likely text. Attribution is reconstructed, not traced.

Three distinct failures follow, and they look identical from the outside.

**Unsupported attribution.** The cited page is real and roughly on topic, but does not contain the specific claim. This is the most common failure and the hardest to spot, because everything looks correct until you open the link.

**Blending.** Details from several sources merge into one sentence that no single source supports. Each fragment is defensible; the combined statement is not.

**Confident synthesis of a contested point.** Where sources disagree, the answer often presents one position as settled, because the output format has no natural way to express disagreement.

> The citation tells you the system saw that page. It does not tell you the sentence came from it. Those are different claims, and only the first is guaranteed.

## The failure modes that come from retrieval

Because the retrieval layer is doing the real work, its weaknesses become the system's weaknesses.

**Recency.** Indexes update at different rates. A confident answer about something from last week may be built on pages written before it happened.

**Popularity over accuracy.** Ranking favours well-linked, well-optimised pages. A widely repeated error outranks a correct correction on a small site, and synthesis launders the error into a clean declarative sentence.

**Thin coverage.** For questions where good sources are scarce, the system still produces an answer. Nothing in the interface signals that the underlying evidence was weak.

## How to check an AI answer in thirty seconds

- **Open at least one citation** and search the page for the specific claim, not the general topic.
- **Check the date** on both the answer and the sources.
- **Ask the same question differently.** Answers that shift materially with phrasing were never well grounded.
- **Watch for suspicious precision.** Specific figures without a named source are the highest-risk sentences in any AI answer.

## What it changes for people who publish

The shift from links to answers has consequences that are still working themselves out. Readers who get a satisfactory answer in the results page have less reason to click through, which pressures the business model of the sites the answers are built from.

The shift lands differently depending on which side of the search box you are on.

| Who | What changes | What to do about it |
| --- | --- | --- |
| Searcher | Gets a written answer instead of a list of links, with less visibility into how sources were judged | Open at least one citation before trusting a specific claim |
| Publisher | Readers who get their answer on the results page have less reason to click through | Write clear, directly stated facts that are easy to cite correctly |
| Site owner | Traffic from search may fall even as the site is used and cited as a source | Track citations, not only clicks, as a measure of visibility |

Practically, publishers now optimise for being cited rather than clicked: clear direct statements, unambiguous structure, and facts stated in extractable form. Whether attribution without traffic is a viable exchange remains an open commercial question rather than a settled one.

---

For the retrieval mechanism underneath, retrieval-augmented generation covers the same pipeline in a private-document setting. For why a fluent answer is not a verified one, how large language models work explains where the confidence comes from.
