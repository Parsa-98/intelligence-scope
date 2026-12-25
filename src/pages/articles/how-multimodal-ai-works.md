---
layout: ../../layouts/Article.astro
title: "How Multimodal AI Works: Text, Images and Audio in One Model"
short: "How multimodal AI works"
description: "Multimodal models put different kinds of data into one shared representation. Here is how that is built, what it unlocks, and where it still falls down."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-07-16"
readingTime: "8 min read"
image: "/img/illustrations/articles/multimodal-ai-prism.webp"
keyword: "how does multimodal AI work"
keywords: "multimodal AI explained, vision language models, shared embedding space, image tokens, contrastive training"
takeaways:
  - "A genuinely multimodal model converts every kind of input, text, images and audio, into the same internal representation, rather than stitching together separate specialised models."
  - "Images are cut into a grid of fixed-size patches, each turned into a vector the same shape as a text token, which is what lets one transformer process both."
  - "Contrastive training aligns images and their captions in a shared space by pulling matching pairs together and pushing mismatched pairs apart, across huge numbers of examples."
  - "Multimodal models are reliably good at recognising what is roughly present in an image, and reliably weak at exact positions, counts and small details."
  - "Because language data is more plentiful than paired image data, multimodal models sometimes answer from a linguistic expectation rather than from what is actually in the image."
faq:
  - q: "What makes a model multimodal rather than just several models chained together?"
    a: "A pipeline of separate models, one for images and one for text, still loses information at the handover between them, because each part only understands its own kind of data. A genuinely multimodal model converts every input into the same internal representation, so a picture of something and the words describing it land near each other in one shared space. That shared space is what lets the model reason across the two rather than translate between them."
  - q: "How does an image get turned into something a language model can process?"
    a: "The image is cut into a grid of small patches, commonly around 14 or 16 pixels square, and each patch is flattened and projected into a vector the same size as a text embedding. A single image typically becomes a couple of hundred such vectors. To the transformer underneath, that sequence of vectors looks like an unusual sentence rather than a picture."
  - q: "What is contrastive training?"
    a: "Contrastive training is the main method used to align images and text in a shared space. The model is shown a large number of image and caption pairs and trained to pull each image's representation toward its correct caption while pushing it away from the other captions in the same batch. Done across enough pairs, related concepts end up near each other regardless of whether they arrived as pixels or words, which is also what makes zero-shot image classification possible."
  - q: "Why are multimodal models bad at counting objects in an image?"
    a: "Because the training objective rewards recognising what is present in an image far more than it rewards precisely locating or enumerating it. Cutting an image into a limited number of patches is also lossy, so small or overlapping detail can fail to survive clearly into the representation. Questions about exact counts, positions or left versus right remain one of the more reliable places for a multimodal model to get things wrong."
  - q: "Should I use a multimodal model or plain OCR plus a text model?"
    a: "It depends on what the task actually needs. If the material is mostly text and the question does not depend on layout, tables or figures, OCR followed by a text model is often more accurate and considerably cheaper. A multimodal model earns its cost when layout, visual detail, or the combination of an image and a specific written question genuinely matters to the answer."
---

A text model reads text. An image classifier reads images. Wire the two together and you have a pipeline, not a multimodal model: each part still understands only its own kind of data, and information is lost at every handover.

A genuinely multimodal model does something different. It converts every kind of input into the same internal representation, so that a picture of a lighthouse and the words "a lighthouse" land in nearby positions in the same space. Once that is true, the model can reason across modalities rather than translating between them.

## Everything becomes a token

The trick that made this practical is uniformity. Transformers process sequences of vectors. They are indifferent to where those vectors came from.

**Text** is already handled this way: split into tokens, each mapped to an embedding.

**Images** are cut into a grid of patches, typically 14 or 16 pixels square. Each patch is flattened and projected into a vector of the same size as a text embedding. A 224-pixel image becomes a couple of hundred vectors, and to the transformer that is simply a slightly unusual sentence.

**Audio** is converted to a spectrogram, a picture of frequency over time, then treated much like an image, or encoded directly into a sequence of learned vectors.

Set side by side, the differences are mostly about what the raw input is, not about what it becomes.

| Modality | How it becomes tokens | Typical unit |
|---|---|---|
| Text | Split into subword tokens, each mapped to an embedding | A token, roughly a word fragment |
| Images | Cut into a grid of fixed-size patches, each flattened into a vector | A patch, commonly 14 or 16 pixels square |
| Audio | Converted to a spectrogram and treated like an image, or encoded into learned vectors directly | A time-frequency slice or a learned frame |

Once each modality is a sequence of same-shaped vectors, one architecture handles all of them. That is the whole structural insight.

## Building the shared space

Getting these representations to line up meaningfully is the hard part, and the dominant method is **contrastive training**.

Take a very large collection of images paired with their captions. Show the model many pairs at once and train it on a deceptively simple objective: pull each image's representation towards its own caption, and push it away from every other caption in the batch.

Do that across hundreds of millions of pairs and a genuinely useful geometry emerges. Concepts cluster regardless of the form they arrived in. This is what makes **zero-shot classification** possible: you can ask a model to sort images into categories it was never explicitly trained on, simply by writing the category names as text and finding which is nearest.

Modern systems layer more on top, including joint training where the model generates text conditioned on images, but the aligned space underneath is what makes the rest work.

## What genuinely becomes possible

The interesting capabilities are the ones a pipeline of separate models cannot deliver.

- **Asking questions about an image** and getting answers that depend on details you specified in words.
- **Reading documents as documents**, where layout, tables and figures carry meaning that plain text extraction destroys.
- **Grounded description**, where the model refers to specific regions rather than producing a generic caption.
- **Cross-modal search**, finding video by describing what happens in it.

The common thread is that the query and the content are interpreted together rather than sequentially.

## Where it still falls down

Being specific about the failures is more useful than listing the wins.

**Fine detail gets lost.** Patching an image into a few hundred vectors is lossy. Small text, thin lines and precise measurements often do not survive. Many systems now process images at multiple resolutions specifically to work around this.

**Spatial and counting tasks are weak.** Questions about exact positions, left versus right, or how many of something appears remain unreliable. The training objective rewards recognising what is present far more than precisely locating or enumerating it.

**Text dominates.** Because language data is more plentiful and better curated, models often lean on linguistic priors rather than actually looking. Ask about something the image contradicts and a model will sometimes answer from expectation instead of evidence.

**Grounding is hard to verify.** When a model describes an image, distinguishing genuine perception from a plausible guess about what such an image usually contains is not straightforward.

> The reliable mental model: multimodal systems are strong at *what is roughly here* and weak at *exactly where, how many, and how big*.

## What to check before relying on one

- Test with your own material at realistic resolution and quality, not curated samples.
- Probe the specific failure classes: counting, spatial relations, small text.
- Ask whether the task actually needs multimodal reasoning, or whether OCR plus a text model would be more accurate and far cheaper.

---

For the architecture underneath all of this, how large language models work explains attention and tokens. For systems that decide which tool to reach for, including vision, AI agents are the next layer up.
