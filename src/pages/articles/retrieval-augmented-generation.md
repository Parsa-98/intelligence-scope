---
layout: ../../layouts/Article.astro
title: "Retrieval-Augmented Generation (RAG), Explained"
short: "Retrieval-augmented generation"
description: "RAG gives a language model source documents to answer from. Here is the pipeline, the four places it usually fails, and what it does and does not fix."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-07-20"
readingTime: "9 min read"
image: "/img/illustrations/articles/retrieval-augmented-generation-library-book.webp"
keyword: "what is retrieval augmented generation"
keywords: "RAG explained, vector database, embeddings search, grounding LLM answers, chunking strategy"
takeaways:
  - "RAG works by retrieving relevant passages from a document collection and placing them in the model's prompt before it answers, rather than relying only on what it learned during training."
  - "The pipeline has four stages: indexing happens once ahead of time, while retrieval, augmentation and generation happen for every question."
  - "In most failing RAG systems the problem is retrieval, not generation, because the correct passage was simply never placed in the prompt."
  - "RAG substantially lowers hallucination by grounding answers in real text, but it does not reduce it to zero and it does not fix multi-step reasoning across scattered documents."
  - "RAG, fine-tuning and a longer context window solve different problems: changing knowledge, changing behaviour, and including material that fits wholesale."
faq:
  - q: "What does RAG actually stand for and mean?"
    a: "RAG stands for retrieval-augmented generation. Before the model answers, a search step finds relevant passages from a document collection and places them in the prompt, so the model answers from text it can actually see rather than only from what it absorbed during training. Structurally it is simple: look things up, then answer with the notes in front of you."
  - q: "Does RAG stop a language model from hallucinating?"
    a: "No, it reduces hallucination but does not eliminate it. A model handed relevant passages still generates text, and it can misread a passage, over-generalise from it, or blend a retrieved fact with something it remembers incorrectly from training. Grounding the answer in real source text lowers the rate substantially, which is genuinely useful, but any deployment that assumes it reaches zero will be caught out."
  - q: "What is the difference between RAG and fine-tuning?"
    a: "RAG is for knowledge that changes, needs citing, or is too large to fit in a prompt, and it works by retrieving relevant text at answer time. Fine-tuning is for behaviour, such as format, tone or task-specific conventions, and it is a poor and expensive way to install new facts into a model. Many production systems use both, for the problems each is actually suited to."
  - q: "Why does chunking matter so much in a RAG system?"
    a: "Splitting a document at a fixed character count can cut a sentence in half, separate a table from its caption, or drop the word a chunk depends on to make sense. A chunk that just says a figure rose without naming what rose is close to useless on its own. Chunking on real structure, such as headings and sections, generally produces far better retrieval than chunking purely on length."
  - q: "What is reranking in a RAG pipeline?"
    a: "Reranking is a second pass, after an initial retrieval step, where a slower and more accurate model reorders a larger set of candidate chunks to put the genuinely useful ones first. Plain retrieval with a fixed number of results, often called top-k, will sometimes include irrelevant chunks and sometimes miss relevant ones. Reranking is usually the single highest-value improvement teams can make to a retrieval system."
---

A language model answers from what it absorbed during training. That has two consequences: it cannot know anything published after training finished, and it cannot cite a source, because it is generating text rather than retrieving it.

Retrieval-augmented generation is the standard fix. Before the model answers, a search step finds relevant passages from a document collection and places them in the prompt. The model then answers from text it can actually see.

The acronym makes it sound more exotic than it is. Structurally it is: look things up, then answer with the notes in front of you.

## The pipeline, stage by stage

**Indexing** happens once, ahead of time. Documents are split into chunks, each chunk is converted into an **embedding** (a vector of numbers positioning it in semantic space), and those vectors are stored in a database built for similarity search.

**Retrieval** happens per question. The question is embedded the same way, and the system finds the chunks whose vectors sit nearest to it. Nearness in that space approximates relatedness in meaning, which is why this beats keyword matching for questions phrased differently from the source.

**Augmentation** assembles the prompt: the retrieved chunks, the user's question, and an instruction to answer from the supplied material and say so when it is insufficient.

**Generation** is the model doing what it always does, except the likely continuation is now anchored to real text.

Set out stage by stage, it is clear how little of the pipeline runs only once and how much of it happens on every single question.

| Stage | When it runs | Takes in | Produces |
|---|---|---|---|
| Indexing | Once, ahead of time | Source documents | Chunked embeddings stored in a vector database |
| Retrieval | Per question | The user's question, embedded | A ranked set of candidate chunks |
| Augmentation | Per question | Retrieved chunks plus the question | An assembled prompt |
| Generation | Per question | The assembled prompt | An answer grounded in the retrieved text |

## Where it actually breaks

Teams usually discover that the model is not the problem. Retrieval is.

**Chunking destroys context.** Split a document at a fixed character count and you will cut sentences in half, orphan a table from its caption, and separate a pronoun from what it refers to. A chunk that reads "this rose 12% year on year" is worse than useless without the paragraph naming what "this" is. Chunking on real structure, headings and sections, is nearly always better than chunking on length.

**Semantic search misses exact terms.** Embeddings capture meaning, which makes them poor at part numbers, error codes, surnames and version strings, where you need the literal string. The usual remedy is **hybrid search**: run keyword search alongside vector search and merge the results.

**Top-k is a blunt instrument.** Retrieving a fixed number of chunks means sometimes taking irrelevant ones and sometimes missing relevant ones. A **reranking** pass, using a slower and more accurate model to reorder a larger candidate set, is the standard improvement and usually the highest-value one.

**Position inside the prompt matters.** Models attend unevenly across a long context. Material placed in the middle of a large prompt is measurably more likely to be overlooked than the same material at the start or end. Stuffing in more context is not automatically better.

> If a RAG system answers badly, inspect what it retrieved before blaming the model. In most failures the correct passage was never in the prompt.

## What it fixes and what it does not

**It fixes** stale knowledge, source attribution, private and proprietary data, and the ability to update information by editing a document rather than retraining anything.

**It does not fix** hallucination outright. A model handed relevant passages still generates text, and it can still misread, over-generalise, or blend a retrieved fact with a remembered one. Grounding lowers the rate substantially. It does not take it to zero, and any deployment plan that assumes otherwise will be unpleasantly surprised.

It also does not fix reasoning. If a question needs several inferential steps across scattered documents, retrieving all of them does not guarantee the model connects them correctly.

## RAG, fine-tuning, or a longer context?

These get treated as competitors and are better understood as answers to different questions.

- **RAG** is for knowledge that changes, needs citing, or is too large to fit anywhere. It is the right default for factual grounding.
- **Fine-tuning** is for behaviour: format, tone, task-specific conventions. It is a poor and expensive way to install facts.
- **A long context window** is for when the relevant material is small enough to include wholesale. Simpler than RAG when it fits, but the cost rises with every token and attention still degrades over very long inputs.

Plenty of production systems use all three.

## Evaluating one honestly

Two measurements, kept separate, tell you almost everything.

**Retrieval quality.** For a set of realistic questions, was the passage containing the answer actually retrieved? This is measurable without involving the model at all, and it is where most of the improvement is available.

**Answer faithfulness.** Given what was retrieved, is the answer supported by it? Checking this catches the cases where retrieval succeeded and generation still went wrong.

Reporting only end-to-end accuracy hides which half is failing, and therefore hides what to fix.

---

For the generation half of the pipeline, how large language models work covers why an ungrounded model invents citations. For systems that decide *when* to retrieve rather than always retrieving, AI agents are the next step.
