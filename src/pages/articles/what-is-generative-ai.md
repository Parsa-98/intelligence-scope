---
layout: ../../layouts/Article.astro
title: "What Is Generative AI? How Models Create Text and Images"
short: "What is generative AI"
description: "Sorting things and making things are completely different jobs. Here is what generative AI actually does, the three families you will meet, and why it invents things."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-07-29"
updated: "2026-08-09"
readingTime: "9 min read"
image: "/img/illustrations/articles/generative-ai-pencil-drawing-the-sea.webp"
keyword: "what is generative AI"
keywords: "generative AI explained, diffusion models, generative vs discriminative, AI hallucination"
takeaways:
  - "Generative AI produces new artefacts, such as text or images, instead of choosing from a fixed list of labels the way older machine learning systems did."
  - "A discriminative model learns the boundary between categories, while a generative model learns the whole distribution of the data, which is why generative models need far more data and compute."
  - "Language models, diffusion models and multimodal models are the three families in common use, each suited to a different kind of output."
  - "Fabrication is not a bug that better engineering removes, because a plausible invented answer is, by the model's own objective, a highly likely one."
  - "Generative AI is most useful where a fast imperfect draft that a human then checks is worth more than a slow perfect one."
faq:
  - q: "What is the difference between generative AI and traditional AI?"
    a: "Traditional machine learning systems typically choose an answer from a fixed, predefined set of labels, such as marking an email as spam or not spam. Generative AI produces new content, such as an image, a paragraph or a piece of code, that did not exist before. The underlying difference is that generative models learn the overall pattern of the data well enough to produce fresh examples from it, not just to sort things into categories."
  - q: "Why does generative AI make things up?"
    a: "A generative model is trained to produce text or images that are statistically plausible given what it has seen, not to produce only verified facts. A confident, well-formed but invented answer can be just as plausible to the model as a true one, so fabrication follows directly from how the system works. Connecting the model to real sources through retrieval reduces this a great deal but does not remove it entirely."
  - q: "How do diffusion models generate images?"
    a: "During training, a diffusion model watches images being progressively covered in noise and learns to reverse each step of that process. To generate a new image, it starts from pure noise and removes it gradually across many steps, with a text prompt steering which direction each step takes. The result is an image built up from noise rather than assembled from existing pictures."
  - q: "Is generative AI just copying training data?"
    a: "A generative model is not retrieving stored files and is not usually reproducing its training examples word for word or pixel for pixel. What it holds is a compressed statistical account of patterns across a large corpus, and it samples new outputs consistent with those patterns. Whether that constitutes genuine creativity is a philosophical question, but technically the output is always constrained by what the model was trained on."
  - q: "What can generative AI not do well?"
    a: "It struggles wherever an unverified output goes straight into something consequential, because it has no reliable way to separate a true statement from a merely plausible one. It also tends to produce competent but average results unless a person deliberately pushes for something distinctive, since sampling from the middle of a learned distribution is the default behaviour. Copyright status of training data is also unresolved and varies by jurisdiction."
---

For most of machine learning's history, models answered closed questions. Is this email spam? Is this X-ray abnormal? Which of these ten categories does this photograph belong to? The output was a label, picked from a list somebody had defined in advance.

Generative AI hands you the thing itself.

<figure class="chart">
  <img src="/img/illustrations/charts/discriminative-vs-generative.svg" alt="Diagram contrasting a model that takes a photo and outputs the label cat with a model that takes the words a cat in watercolour and outputs a new image" width="680" height="262" loading="lazy" />
  <figcaption>Two models can learn from the same pile of pictures and end up able to do completely different things.</figcaption>
</figure>

Not "this is a picture of a lighthouse" but a picture of a lighthouse that did not exist before. Not "this text is about photosynthesis" but a paragraph explaining photosynthesis. The output space is open rather than closed, and that one change accounts for nearly everything that feels different about the current wave.

## Why one is so much harder than the other

The technical distinction is worth having, because it explains what each kind of model can and cannot do.

A **discriminative** model learns the boundary between categories. Given an input, it estimates which label is most likely. It never needs to know what a cat looks like in general, only what separates cats from dogs in the data it saw.

A **generative** model learns the shape of the data itself. It builds an internal account of what typical examples look like, which is what lets it be asked for new ones.

Learning a boundary is far easier than learning the whole distribution. That is why generative models arrived later and why they need so much more data and compute to train. [What machine learning is](/articles/what-is-machine-learning/) covers the training process both kinds share.

## The three families you will encounter

**Language models** predict the next token in a sequence. Trained on enormous quantities of text, they can continue any prompt, which turns out to cover summarising, translating, drafting, answering and coding. All of it is the same operation underneath. [What a large language model is](/articles/what-is-a-large-language-model/) takes that apart.

**Diffusion models** generate images, by an unusual route. During training the model watches images being progressively destroyed by added noise, and learns to reverse each step. To generate, you hand it pure noise and let it undo the damage repeatedly until an image appears. The prompt steers which direction the undoing takes.

**Multimodal models** handle more than one kind of data in a shared representation, so text can describe an image or an image can be reasoned about in words. [How multimodal AI works](/articles/how-multimodal-ai-works/) explains how three unrelated kinds of input end up in the same space.

| Family | Produces | Trained by |
| --- | --- | --- |
| Language models | Text, code | Predicting the next token in a sequence |
| Diffusion models | Images, and increasingly audio and video | Learning to reverse a noise-adding process |
| Multimodal models | Text and images in a shared space | Combining both kinds of data during training |

## It stopped being an experiment quite quickly

Whatever you make of the technology, the adoption curve is not ambiguous.

<figure class="chart">
  <img src="/img/illustrations/charts/org-ai-adoption.svg" alt="Grouped bar chart showing organisations using any AI rising from 78 to 88 per cent and generative AI specifically rising from 71 to 79 per cent between 2024 and 2025" width="680" height="338" loading="lazy" />
  <figcaption>Generative AI moved from novelty to standard business software in about three years, which is faster than almost any workplace technology before it.</figcaption>
</figure>

Those figures come from [Stanford's 2026 AI Index](https://hai.stanford.edu/ai-index/2026-ai-index-report), reporting a global survey of organisations. Four in five now use generative AI somewhere in the business. That is worth holding next to the limitations below, because both are true at once.

## What "creating" does and does not mean

A generative model is not retrieving a stored file, and it is not usually reproducing training examples word for word. What it has is a compressed statistical account of patterns across an enormous body of material, and a way of sampling new things consistent with those patterns.

Whether that counts as creativity is a philosophical question, not a technical one. What is technically clear is that the output is bounded by what the model saw. It recombines and interpolates inside a learned space. Ask for something genuinely outside that space and you tend to get a confident imitation of the nearest thing inside it.

> A generative system produces what is plausible given its training. Plausible is not the same as correct, original, or safe.

## Every famous problem comes from the mechanism

None of these are bugs somebody forgot to fix. They follow from how the thing works.

- **Fabrication.** A well-formed but invented citation is a highly probable continuation. Nothing in the training objective separates true from likely.
- **Bias.** The model reproduces patterns in its training data, including the ones nobody wanted.
- **Sameness.** Sampling from the middle of a distribution produces competent, average output. Distinctive results take deliberate effort.
- **Copyright.** Training material includes copyrighted work, and the legal position varies by country and is still being argued.

Retrieval is the main practical answer to the first one: give the model the actual source text at the moment of asking, rather than relying on what it absorbed in training. [Retrieval augmented generation](/articles/retrieval-augmented-generation/) explains how that works.

## Where it genuinely helps

The pattern across successful deployments is consistent. Generative AI works best where **a fast imperfect draft that a person then judges** beats a slow perfect one.

First drafts. Summaries of documents you will still skim. Code you will review and test. Several variations to choose between. It works badly wherever an unchecked output goes straight into something that matters, which is the same boundary in every industry.

---

For the mechanics underneath the text side, read [how large language models actually work](/articles/how-language-models-work/). If you would rather start using it, the [creative guide](/use-ai/create/) is written for exactly that.
