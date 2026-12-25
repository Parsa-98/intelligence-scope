---
layout: ../../layouts/Article.astro
title: "What \"Open Source AI\" Actually Means"
short: "What open source AI means"
description: "Open weights, open data and open source are not the same thing. Four questions that tell you what you can really do with a model that calls itself open."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-07-18"
readingTime: "7 min read"
image: "/img/illustrations/articles/open-source-ai-open-toolbox.webp"
keyword: "what is open source AI"
keywords: "open weights vs open source, AI model licences, open source AI definition"
takeaways:
  - "A model release can include up to four separate components, weights, architecture and inference code, training data, and training code and recipe, and any of them can be withheld while the release is still called open."
  - "Open weights is the accurate term for the common case where you can download and run a model but cannot rebuild it from scratch or audit what went into it."
  - "A licence that restricts particular uses, sets a scale threshold for commercial use, or forbids training competing models fails the Open Source Initiative's definition, whatever the release calls itself."
  - "Training data is the component least likely to be released, largely because of copyright exposure and because data curation is a significant competitive advantage."
  - "Four questions settle what a release actually gives you: can you download the weights, what the licence permits, whether the training data was disclosed, and whether the post-training recipe was published."
faq:
  - q: "What is the difference between open weights and open source AI?"
    a: "Open weights means the trained model's parameters are public and can be downloaded and run on your own hardware. Open source, in the sense established by decades of software use, would additionally mean the training data and procedure are public enough that the model could be rebuilt from scratch, which is far rarer than the label suggests."
  - q: "Can I use an open weights model commercially?"
    a: "It depends entirely on the licence, not on the fact that the weights are downloadable. Many releases attach acceptable use policies, scale thresholds that require a separate commercial agreement, or restrictions on using the model's output to train competing models, any one of which limits commercial use even though the weights themselves are free to download."
  - q: "Why don't AI companies release their training data?"
    a: "Mainly for two reasons. Legal exposure over copyrighted material used in training is significant, and the specific mix and cleaning of data is a large part of what makes one model behave differently from another, so it tends to be treated as a competitive asset. This is why weights are shared far more often than the data behind them."
  - q: "Is a model still open source if the licence restricts how I can use it?"
    a: "Not in the sense defined by the Open Source Initiative, which requires that a licence not discriminate against particular fields of use. A restriction on certain applications or on the scale of usage may be a reasonable business decision, but it means the accurate term is something other than open source, typically open weights under a custom licence."
  - q: "What should I check before using a model that calls itself open source?"
    a: "Whether you can actually download the weights, what the licence permits when you read it rather than the announcement post, whether the training data was disclosed, and whether the post-training recipe was published. Those four answers tell you more about what you can legally and technically do than the label on the release ever will."
---

In traditional software, open source has a settled meaning. You get the source code, you can read it, modify it, and redistribute it, subject to a licence. The term is precise enough that disputes are rare.

Applied to AI models, it fractures. Two systems both described as open source can differ so much that the label tells you almost nothing useful. It is worth knowing what the components actually are, because which ones you receive determines what you can genuinely do.

## The four things that could be released

A trained model is not one artefact. It is several, and any of them can be withheld.

**Weights.** The billions of learned numbers that constitute the trained model. Without these you cannot run the model at all. This is what most "open" releases mean, and it is the component most commonly shared.

**Architecture and inference code.** The program describing how the weights are used to produce output. Almost always released, and rarely the bottleneck, since architectures are usually published in papers anyway.

**Training data.** The corpus the model learned from. Very rarely released. Legal exposure over copyrighted material is one reason. Competitive advantage is another, since data curation is a large part of what separates similar models.

**Training code and recipe.** The pipeline, hyperparameters, data cleaning steps and post-training procedure. Occasionally released in part, seldom completely.

Set side by side, the pattern becomes clear: the components easiest to release are not the ones that matter most for actually reproducing a model.

| Component | How often it is released | What having it lets you do |
| --- | --- | --- |
| Weights | Most common, this is what "open" usually refers to | Run the model on your own hardware and fine-tune it |
| Architecture and inference code | Almost always, and rarely a bottleneck | Understand and reproduce how the weights turn into output |
| Training data | Rare | Audit what the model actually learned from |
| Training code and recipe | Occasional, seldom complete | Rebuild the model from scratch or fully reproduce its behaviour |

## Open weights is not open source

The common case is a model where weights and inference code are public, and data and training procedure are not.

This is genuinely valuable. You can run it on your own hardware, keep your data local, fine-tune it, study its behaviour, and build products without depending on someone else's uptime or pricing. Those are real freedoms and they matter.

But it is not reproducibility. You cannot rebuild the model from scratch, verify what went into it, or audit it for the presence of particular material. Given the weights alone, you can observe what a model does but not why it came to do it.

The clearer term is **open weights**, and it is worth using, because it describes what you actually got.

> If you can download it and run it, that is open weights. If you could rebuild it from published ingredients, that would be open source. The second is much rarer than the marketing implies.

## Then there are the licences

Even where weights are public, the licence often is not an open source licence in the established sense. Common restrictions include:

- **Acceptable use policies** prohibiting particular applications
- **Scale thresholds** requiring a separate commercial agreement above some level of usage
- **Output restrictions** forbidding use of the model's outputs to train competing models
- **Naming requirements** governing how derivatives must be labelled

Any one of these means the licence fails the Open Source Initiative's definition, which prohibits discrimination against fields of endeavour. That does not make such licences unreasonable. It does mean "open source" is the wrong word for them, and the distinction becomes concrete the moment a lawyer reviews your deployment.

## How to evaluate a release in practice

When you encounter a model described as open, four questions settle what you are dealing with:

1. **Can I download the weights?** If no, "open" refers to something else entirely, perhaps just an API.
2. **What does the licence actually permit?** Read it rather than the announcement post. Look specifically for use restrictions and scale thresholds.
3. **Was the training data disclosed?** Determines whether you can audit or reproduce anything.
4. **Is the post-training recipe published?** Determines how far you can meaningfully modify behaviour rather than just fine-tune around the edges.

## Why the ambiguity persists

Partly it is marketing. "Open source" carries thirty years of accumulated goodwill and costs nothing to claim.

But partly the concept genuinely does not transfer. Source code is the complete, human-readable specification of a program's behaviour. Model weights are not readable in any comparable sense, and the thing that would be analogous to source code, the training data plus procedure, is precisely what is legally and commercially hardest to release.

The vocabulary is still settling. In the meantime, the specific questions above will tell you more than the label ever will.
