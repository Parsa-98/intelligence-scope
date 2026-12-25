---
layout: ../../layouts/Article.astro
title: "What Is a Large Language Model? A Plain-English Guide"
short: "What is a large language model"
description: "A large language model does one thing: guess what comes next. Here is what that looks like from the inside, what it is not, and the four limits that follow from the mechanism."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-08-02"
updated: "2026-08-09"
readingTime: "10 min read"
image: "/img/illustrations/articles/large-language-model-city-from-a-book.webp"
keyword: "what is a large language model"
keywords: "LLM meaning, large language model explained, LLM vs search engine, context window, AI chatbot"
takeaways:
  - "A large language model generates new text by predicting what should come next, rather than retrieving documents like a search engine or looking up rows in a database."
  - "It fabricates confidently because a well-formed invented answer can be just as statistically likely as a true one, and this pressure never fully goes away."
  - "It has no memory between conversations, so anything that looks like memory is a separate system storing and re-inserting text into the prompt."
  - "Its knowledge has a cut-off date from training, and without a connected search tool it cannot reliably know about anything after that point."
  - "The context window is the finite amount of text, counting the prompt, attachments and its own reply, that the model can consider at once."
faq:
  - q: "What is a large language model in simple terms?"
    a: "It is a program that has read an enormous amount of text and learned to continue any piece of writing in a plausible way. Every task you see one perform, from answering questions to writing code, is that single ability of predicting the next piece of text pointed in a different direction. It is not searching a database or retrieving stored documents."
  - q: "How is an LLM different from a search engine?"
    a: "A search engine finds documents that already exist and shows them to you, with a link you can check. A large language model generates new text based on statistical patterns learned during training, and if you ask it for a source it may produce something that looks exactly like a citation but refers to nothing real, unless it has been connected to an actual retrieval system. The two tools answer different kinds of questions well."
  - q: "Why does an LLM make things up?"
    a: "The model is trained to produce likely, well-formed continuations of text, not to only state verified facts, so a fluent invented answer can be just as probable to it as a correct one. Grounding its answers in real sources through retrieval reduces this a great deal but does not remove it, because the underlying pressure toward fluent plausibility is built into how the model works. This is often called hallucination or fabrication."
  - q: "Does a large language model remember previous conversations?"
    a: "No, each request is processed fresh with no built-in memory of earlier sessions. If an assistant appears to remember something you said before, that is a separate system storing your earlier text and inserting relevant parts back into the current prompt. The model itself has no persistent state between conversations."
  - q: "What is a context window?"
    a: "The context window is the maximum amount of text a model can take into account at one time, including your prompt, any documents you attach and the model's own reply so far. Once a conversation or document exceeds that limit, older content gets dropped or summarised, which is why very long conversations can start to drift or lose track of earlier details."
---

A large language model is a program that has read an enormous quantity of text and, from that reading, learned to continue any piece of writing plausibly.

That is the whole product. Everything you have seen one do, answering questions, drafting emails, writing code, translating, summarising, is that single ability pointed in different directions.

## Taking the name apart, one word at a time

**Large** refers to scale in three senses at once: the volume of text it trained on, the number of internal numbers it uses, and the computing power the training consumed. All three are enormous, and all three matter to the result.

**Language** describes what it operates on. Modern versions also handle images and audio, but text is the native medium and the training signal.

**Model** means a mathematical function whose behaviour was fitted to data rather than written by a programmer. Nobody wrote rules of grammar into it. The regularities were absorbed from examples.

## What it actually does, in one picture

The mechanism is simpler than the results suggest, and seeing it once makes the rest of this page obvious.

<figure class="chart">
  <img src="/img/illustrations/charts/tokens.svg" alt="Diagram showing a sentence split into seven tokens with a rare place name broken into three pieces, and a set of candidate next words with probability bars beside them" width="680" height="312" loading="lazy" />
  <figcaption>Text goes in as tokens. A ranked set of candidates comes out. One is chosen, added to the end, and the whole thing runs again.</figcaption>
</figure>

Two things in that picture explain a great deal.

**It does not read words.** It reads **tokens**, which are word fragments. Common words are one token; a rare name might be three. This is why models sometimes miscount letters in a word, and why two providers charging the same price per token can still produce different bills for the same text.

**It never plans the sentence.** It produces one token, then reconsiders everything, then produces the next. The apparent coherence of a long answer is the accumulated effect of many local decisions, not a plan being executed. [How large language models actually work](/articles/how-language-models-work/) covers the attention mechanism that makes those local decisions so well informed.

The architecture underneath is the transformer, introduced in the 2017 paper [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Nearly every model you have heard of descends from it.

## What it is not

Three comparisons clear up most of the remaining confusion.

**It is not a search engine.** A search engine finds documents that exist and shows them to you. A language model generates new text from statistical patterns. Ask a search engine for a source and it returns a link. Ask a model, and unless it has been connected to a retrieval system, it may produce something that looks exactly like a citation and refers to nothing.

**It is not a database.** There is no table inside it holding facts. Information is smeared across billions of numbers in a form nobody can read directly. It cannot be updated by editing a record, and it has no reliable way to tell you whether it knows something or is improvising.

**It is not thinking, in any sense you would recognise.** Whether that will always be true is a real argument. What is not in dispute is the mechanism.

| | Large language model | Search engine | Database |
| --- | --- | --- | --- |
| What it does | Generates new text from learned patterns | Finds and returns documents that already exist | Stores and retrieves specific records |
| Can it show you a real source | Only if connected to a retrieval tool | Yes, that is its purpose | Yes, that is its purpose |
| How a wrong answer gets fixed | Usually needs retraining or added grounding | Correct or remove the indexed page | Edit the record directly |

## Four limits that follow from the mechanism

**It makes things up, and the mechanism guarantees it.** The model produces likely text. A well-formed fabricated citation is extremely likely text. Grounding it in real sources through [retrieval](/articles/retrieval-augmented-generation/) helps a great deal, and the pull toward fluent plausibility never entirely goes away.

**Its knowledge has an end date.** Training finished at a point in time. Anything after that is unknown unless the system can search. Ask about last week and a model without search access will either say so or guess confidently.

**It has no memory between conversations.** Each request is processed fresh. Anything that behaves like memory is a separate system storing text and putting it back into the prompt.

**Confidence carries no information.** Tone is a property of the writing style it learned, not of how well supported a claim is. It states a wrong answer in exactly the register it uses for a right one.

> Treat the output as a competent draft from somebody well read, fast, and occasionally wrong in ways they cannot detect. That framing gets almost every practical decision right.

## Where it earns its place

The consistent pattern across successful deployments is that a language model is most valuable when **a fast imperfect draft that a person then judges** beats a slow perfect one.

- Drafting something you were going to edit anyway
- Summarising a document you will still skim
- Explaining a concept you can sanity check
- Rewriting between formats, registers or languages
- Writing code you will review and test

It is a poor fit wherever an unchecked output goes straight into something consequential, or where being wrong is expensive and hard to notice.

## The context window, and what it costs

The **context window** is how much text the model can hold at once, counting your prompt, any attached documents, and its own reply. It is finite.

This is why very long conversations start to drift, and why feeding a model an entire book sometimes works and sometimes quietly drops the middle.

Context is also how these models are billed. Providers charge per token, separately for what goes in and what comes out, and the gap between cheapest and most expensive is far wider than most people expect.

<figure class="chart">
  <img src="/img/illustrations/charts/llm-output-pricing.svg" alt="Horizontal bar chart of the price per million output tokens for ten large language models, ranging from twenty eight cents to fifty dollars" width="680" height="430" loading="lazy" />
  <figcaption>From twenty eight cents to fifty dollars for the same million tokens. The capability gap between the top and the bottom is real, and it is nowhere near that wide.</figcaption>
</figure>

If you are choosing between them for real work, [which model to use and what it costs](/best/best-large-language-models/) takes that comparison apart properly.

---

For the mechanism underneath, read [how large language models actually work](/articles/how-language-models-work/). If you want to know why some models now pause and work through a problem before answering, [reasoning models](/articles/how-reasoning-models-work/) are a separate development worth understanding.
