---
layout: ../../layouts/Article.astro
title: "How Reasoning Models Work and Why They Matter"
short: "How reasoning models work"
description: "Reasoning models spend compute at answer time instead of only at training time. What that changes, where it helps, and where it is a waste of money."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-07-25"
readingTime: "10 min read"
image: "/img/illustrations/articles/how-reasoning-models-work-chess-paths.webp"
keyword: "how do reasoning models work"
keywords: "test-time compute, chain of thought, AI reasoning models, inference scaling"
takeaways:
  - "Reasoning models are trained to spend more computation at answer time, known as test-time compute, rather than relying only on training time compute."
  - "Chain-of-thought prompting was a manual trick of asking a model to think step by step; reasoning models bake an extended working-out step into the model itself through training."
  - "Reasoning models are trained with reinforcement learning against verifiable outcomes, in domains like mathematics and code where a correct answer can be checked automatically."
  - "Extra reasoning helps most on problems with a checkable, multi-step answer, and helps little on creative writing, casual conversation or simple factual lookup."
  - "The visible chain of reasoning a model shows is not a guaranteed record of how it actually reached its answer."
faq:
  - q: "What is test-time compute?"
    a: "Test-time compute is computation the model spends while generating an answer, rather than only during training. Reasoning models turn this into a dial you can adjust, spending more tokens working through a hard problem for better accuracy, or answering quickly for an easy one. It is a genuinely new lever, because previously the only way to improve a model's output was to train a better model."
  - q: "What is the difference between chain-of-thought prompting and a reasoning model?"
    a: "Chain-of-thought prompting is a technique where you ask any model to reason step by step in its answer, added at the prompt level with no retraining needed. A reasoning model has an extended working-out step trained directly into it, using reinforcement learning that rewards reaching a correct answer rather than resembling a human explanation. The result is a model that automatically writes more or less working depending on how hard the problem looks, without being asked to."
  - q: "Are reasoning models always better than standard language models?"
    a: "No. They tend to help on problems with multiple dependent steps and a verifiable answer, such as mathematics, code and formal logic. They help far less, and cost more in latency and money, on creative writing, summarising, casual conversation or any question where the model simply does not know the underlying fact."
  - q: "Can I trust a reasoning model’s visible chain of thought?"
    a: "Treat it as a useful artefact rather than a reliable audit trail. Some systems show only a summarised version of the internal working, and even where the raw chain is shown, there is active research suggesting it does not always reflect the actual computation behind the final answer. It is worth reading for a sense of the approach taken, not relied on as proof of how the answer was produced."
  - q: "Why are reasoning models slower and more expensive to run?"
    a: "Because they generate a longer sequence of internal working-out tokens before producing a final answer, and each token is another pass through the network. Latency can go from a second or two to potentially minutes on hard problems, and cost rises with the number of tokens generated, which makes per-query cost far less predictable than with a standard model."
---

For several years the recipe for a better language model was straightforward: more parameters, more data, more training compute. Capability rose fairly predictably with all three, which is why the industry poured money into ever larger training runs.

Reasoning models point at a different lever. Instead of asking what happens when you train longer, they ask what happens when the model **thinks longer before answering**. That turns out to matter a great deal for a specific class of problem, and not much at all for the rest.

## The problem with answering immediately

A standard language model produces its answer token by token, left to right, with a fixed amount of computation per token. Ask it a hard multi-step arithmetic or logic problem and it must commit to the first token of the answer before working anything out.

That is a strange constraint. A person given a difficult problem does not begin speaking the answer immediately. They work on scrap paper first.

The early version of this insight was **chain-of-thought prompting**: asking the model to reason step by step before answering measurably improved accuracy on multi-step problems. The reason is mechanical rather than mystical. Each generated token is another pass through the network, so writing out intermediate steps gives the model more computation to spend, and lets later steps condition on earlier conclusions.

## What reasoning models change

Chain-of-thought was a prompting trick. Reasoning models bake the behaviour in through training.

The model is trained to produce an extended internal working-out before its final answer, and crucially it is trained on whether that working-out **led to a correct answer**, not on whether it resembles how a human would write it. Reinforcement learning against verifiable outcomes, in domains like mathematics and code where correctness can be checked automatically, is what shapes the behaviour.

The result is a model that will spend hundreds or thousands of tokens on a hard problem, and comparatively few on an easy one. Several observable behaviours emerge from this training rather than being programmed:

- **Backtracking.** Reaching a dead end and explicitly trying another approach.
- **Verification.** Checking a result before committing to it.
- **Decomposition.** Splitting a problem into parts and solving them separately.

It helps to keep three things separate that get talked about as if they were one, since only one of them involves any actual training.

| Approach | What it is | How it is produced | Typical cost |
|---|---|---|---|
| Standard prompting | The model answers immediately, token by token | Baked in during pretraining and post-training | Low, fixed per token |
| Chain-of-thought prompting | A prompting trick asking any model to reason step by step | Added by the user's prompt, no retraining | Slightly higher, no training needed |
| Reasoning model | An extended internal working-out trained into the model itself | Reinforcement learning against verifiable outcomes | Variable, can run to thousands of tokens |

## Test-time compute as a scaling axis

The conceptual shift is that **inference compute becomes a dial you can turn**. Historically, a trained model had a fixed capability and the only way to improve it was to train a better one. Reasoning models let you trade money and latency at answer time for accuracy, on the same model.

This has practical consequences that are easy to miss:

- Cost per query becomes variable and much harder to predict.
- Latency goes from a second or two to potentially minutes.
- The same model can serve cheap fast requests and expensive careful ones.

> The honest summary is that reasoning models are not uniformly better. They are better at problems with a verifiable answer and multiple dependent steps, and they are slower and more expensive at everything else.

## Where it helps and where it does not

Reasoning tends to pay off for competition mathematics, algorithmic and debugging work, formal logic, scientific problems with checkable structure, and multi-constraint planning.

It pays off much less for creative writing, summarising a document, casual conversation, straightforward factual lookup, and anything where the bottleneck is knowledge rather than working-out. Thinking longer does not help if the model simply does not know the fact.

## Two things worth being careful about

**The visible reasoning may not be the real reasoning.** Some systems show a summarised version of the internal working. Even where the raw chain is shown, there is active research suggesting the stated reasoning does not always reflect the computation that actually produced the answer. Treat it as a useful artefact, not as an audit trail.

**Longer is not automatically better.** Beyond a point, extra reasoning yields diminishing returns and can talk a model out of a correct answer. The relationship between thinking time and accuracy flattens, and occasionally reverses.

---

The broader significance is about direction rather than any single model. For most of the field's recent history, capability came from training scale alone. There is now a second axis, and it behaves differently: cheaper to explore, variable per query, and useful in a narrower but important band of problems.
