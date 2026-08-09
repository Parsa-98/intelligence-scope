---
layout: ../../layouts/Article.astro
title: "What Is Generative AI? How Models Create Text and Images"
description: "Generative AI produces new text, images and audio instead of sorting existing data. Here is how that works, where it helps, and why it invents things."
cluster: "AI Basics"
topic: "AI Basics"
date: "2026-07-29"
readingTime: "8 min read"
image: "/img/art/what-is-generative-ai.svg"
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

For most of machine learning's history, models answered closed questions. Is this email spam? Is this X-ray abnormal? Which of these ten categories does this photograph belong to? The output was a label, chosen from a list someone had defined in advance.

Generative AI produces the artefact itself. Not "this is a picture of a lighthouse" but an actual picture of a lighthouse that did not exist before. Not "this text is about photosynthesis" but a paragraph explaining photosynthesis. The output space is open rather than closed, and that single change accounts for nearly everything that feels different about the current wave.

## Discriminative and generative, stated plainly

The technical distinction is worth having, because it explains what each kind of model can and cannot do.

A **discriminative** model learns the boundary between categories. Given an input, it estimates which label is most likely. It never needs to know what a cat looks like in general, only what separates cats from dogs in the data it saw.

A **generative** model learns the distribution of the data itself. It builds an internal account of what typical examples look like, which means it can be asked to produce new samples from that distribution.

Learning the boundary is much easier than learning the whole distribution. This is why generative models arrived later and demand vastly more data and compute.

## The three families you will encounter

**Language models** predict the next token in a sequence. Trained on enormous quantities of text, they can continue any prompt, which turns out to cover summarising, translating, drafting, answering and coding. All of it is the same operation.

**Diffusion models** generate images, and work by an unusual route. During training the model watches images being progressively destroyed by added noise, and learns to reverse each step. To generate, you hand it pure noise and let it denoise repeatedly until an image emerges. The prompt steers which direction the denoising takes.

**Multimodal models** handle more than one kind of data in a shared representation, so text can describe an image or an image can be reasoned about in words.

Each family is built around a different kind of output and a different training method, which is worth having in one place.

| Family | Produces | Trained by |
| --- | --- | --- |
| Language models | Text, code | Predicting the next token in a sequence |
| Diffusion models | Images, and increasingly audio and video | Learning to reverse a noise-adding process |
| Multimodal models | Text and images in a shared space | Combining both kinds of data during training |

## What "creating" does and does not mean

A generative model is not retrieving a stored file, and it is not usually reproducing training examples verbatim. What it has is a compressed statistical account of patterns across an enormous corpus, and a sampling process for drawing new things consistent with those patterns.

Whether that counts as creativity is a philosophical question, not a technical one. What is technically clear is that the output is constrained by what the model saw. It recombines and interpolates within a learned space. Asking for something genuinely outside that space tends to produce a confident imitation of the nearest thing inside it.

> This is the single most useful mental model. A generative system produces what is *plausible* given its training, and plausible is not the same as correct, original, or safe.

## Where the practical problems come from

Almost every well-known limitation follows from the mechanism rather than from sloppy engineering.

- **Fabrication.** A well-formed but invented citation is a highly probable continuation. Nothing in the objective distinguishes true from likely.
- **Bias.** The model reproduces patterns in its training data, including the ones nobody wanted.
- **Sameness.** Sampling from the middle of a distribution produces competent, average output. Getting distinctive results takes deliberate work.
- **Copyright.** Training corpora contain copyrighted material, and the legal position on that varies by jurisdiction and remains contested.

## Where it genuinely helps

The pattern in successful deployments is consistent: generative AI works best where a **fast imperfect draft that a human then judges** is more valuable than a slow perfect one.

First drafts, summaries of documents you will still skim, code you will review and test, and variations to choose between. It works badly wherever an unverified output goes straight into something consequential.

---

If you want the mechanics underneath the text side of this, the next thing to read is how large language models actually work. The image side follows a different route to a similar place.
