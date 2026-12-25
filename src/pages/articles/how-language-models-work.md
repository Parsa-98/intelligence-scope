---
layout: ../../layouts/Article.astro
title: "How Large Language Models Actually Work"
short: "How language models work"
description: "Tokens, embeddings, attention, pretraining and post-training, explained without the mathematics. What an LLM really does when it answers you."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-08-01"
readingTime: "11 min read"
image: "/img/illustrations/articles/how-language-models-work-stepping-stones.webp"
keyword: "how do large language models work"
keywords: "transformer architecture, self-attention explained, LLM pretraining, context window"
takeaways:
  - "A language model works by predicting the single most likely next token, appending it, and repeating that step until it stops."
  - "Text is split into tokens, not words or characters, which is why models can struggle with tasks like counting letters or reversing a string."
  - "Self-attention lets every token weigh the relevance of every other token in the context, which is how a model works out what a pronoun refers to."
  - "Pretraining is where a model's knowledge and language ability come from, while post-training shapes tone, format and behaviour without adding new facts."
  - "Hallucination is not a bug introduced by carelessness, it falls directly out of an objective that rewards plausible text rather than true text."
faq:
  - q: "What is a token in a large language model?"
    a: "A token is a chunk of text the model processes, somewhere between a character and a full word. Common words are usually a single token, while rarer words get split into smaller pieces. This is also why the same request can cost different amounts in different languages, since some languages get chopped into more tokens than others by the tokeniser."
  - q: "Why do large language models hallucinate?"
    a: "Because the model is trained to produce a likely continuation of text, not a verified one, and its training objective has no way to tell a true statement from a fluent, plausible one. A confidently formatted fake citation can be just as likely a continuation as a real one. Retrieval and citation requirements reduce the problem by grounding output in real text, but they do not remove the underlying pressure toward plausible-sounding answers."
  - q: "What is the difference between pretraining and post-training?"
    a: "Pretraining is where a model reads a very large amount of text and learns to predict the next token, which is where its knowledge and language ability come from. Post-training uses human-written examples and preference judgements to shape how the model behaves, such as its tone and format, without teaching it new facts. Confusing the two leads to wrong assumptions about what a quick fine-tune can and cannot fix."
  - q: "What is self-attention in simple terms?"
    a: "Self-attention is the mechanism that lets each token in a piece of text weigh how relevant every other token is to interpreting it. It is what allows a model to work out that 'it' refers to 'trophy' rather than 'suitcase' in a sentence, using the surrounding words as context. Stacked across many layers, this produces representations that move from something like syntax toward something that looks more semantic."
  - q: "What is a context window and why does it matter?"
    a: "The context window is the amount of text a model can attend to in a single request, and anything outside it effectively does not exist for that answer. This is why a model can contradict something it said earlier in a long conversation, and why it has no memory between separate sessions unless an external system stores and re-injects information. Each request is processed fresh, from only the text it is given."
---

Ask what a large language model does and the honest answer sounds anticlimactic. It reads a sequence of text and predicts what token is most likely to come next. Then it appends that token and does it again. That is the entire operation, repeated until it stops.

Everything that feels like conversation, reasoning, or style is downstream of that one loop. Understanding why such a simple objective produces such varied behaviour is the actually interesting part.

## Tokens, not words

Text is first broken into **tokens**, chunks that sit somewhere between characters and words. Common words are usually a single token. Rarer words split into pieces: "unbelievable" might become "un", "believ", "able".

This matters more than it sounds. It explains why models historically struggled to count letters in a word or reverse a string. They never saw the letters as separate units in the first place. It also explains why the same request costs more in some languages than others, since languages under-represented in the tokeniser's training get chopped into more pieces.

## Turning meaning into geometry

Each token becomes a vector: a long list of numbers describing a position in a space with thousands of dimensions. These are **embeddings**, and their useful property is that proximity encodes relatedness. Tokens used in similar contexts end up near each other.

This is learned, not designed. Nobody specified that "Paris" should sit near "France". The arrangement emerges from the training objective, because placing them nearby happens to help prediction.

## Attention, the mechanism that changed everything

The 2017 transformer architecture introduced **self-attention**, and it is the reason modern models work.

At every layer, each token asks a question of every other token in the context: how relevant are you to interpreting me? Those relevance scores weight how much each token's information contributes to the next representation.

Consider: *"The trophy did not fit in the suitcase because it was too large."*

What does "it" refer to? Attention lets the model weight "trophy" heavily when processing "it", using the surrounding words to disambiguate. Swap "large" for "small" and the correct referent flips to "suitcase". Attention is what makes that flip possible, because the interpretation of every token is computed in the context of all the others rather than in isolation.

Stack this operation across many layers and representations become progressively more abstract: early layers handle something like syntax, later ones capture relationships that look semantic.

## Training happens in two distinct stages

This distinction explains a lot of model behaviour.

**Pretraining** is the expensive part. The model reads an enormous quantity of text and does nothing but predict the next token, over and over. No human is labelling anything, because the text supplies its own answers. This is where knowledge and linguistic competence come from.

A model at the end of pretraining is not an assistant. It is a text continuer. Ask it a question and it might reasonably produce more questions, because that is a plausible continuation of a document containing a question.

**Post-training** turns that into something useful. Human-written examples of good responses are used for supervised fine-tuning, followed by techniques that optimise against human preference judgements. This stage does not teach new facts. It shapes which of the model's existing capabilities surface, and how.

> Most of what a model *knows* comes from pretraining. Most of how it *behaves* comes from post-training. Confusing the two leads to a lot of bad predictions about what a model can be fixed by fine-tuning.

Laid out stage by stage, it is clearer what changes at each point and what does not.

| Stage | What happens | Signal it learns from | What it changes |
|---|---|---|---|
| Pretraining | Predicts the next token across a huge text corpus | The text itself, no human labelling | Knowledge and general language competence |
| Supervised fine-tuning | Learns from human-written example responses | Human demonstrations of good answers | How the model formats and opens a reply |
| Preference optimisation | Adjusted against judgements of which response is better | Human preference comparisons | Tone, helpfulness, refusal behaviour |
| Inference | Generates one token at a time from the finished model | The prompt and context window | Nothing, the weights stay fixed |

## Why models make things up

Hallucination is not a bug introduced by carelessness. It falls directly out of the objective.

The model is trained to produce likely continuations. A fabricated citation in the correct format is a highly likely continuation. Nothing in the training loop distinguishes "this is true" from "this pattern of text is probable", because the loss function has no access to truth, only to what token actually came next in the training data.

Retrieval systems, tool use, and citation requirements help by putting real source text into the context window, so the likely continuation is also grounded. But the underlying pressure toward fluent plausibility never goes away.

## The context window

The context window is how much text the model can attend to at once. Everything outside it does not exist as far as the model is concerned.

This is why a model can contradict something it said earlier in a very long conversation, and why "remembering" across sessions requires an external system that stores and re-injects information. The model itself has no memory between calls. Each request is processed fresh.

---

None of this requires the model to understand anything, in whatever sense you take that word. It requires only that next-token prediction, applied at sufficient scale to sufficient data, captures a startling amount of the structure in human language. Whether that constitutes understanding is a genuinely open argument, and one worth keeping separate from the mechanics above.
