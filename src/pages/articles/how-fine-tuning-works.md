---
layout: ../../layouts/Article.astro
title: "How Fine Tuning Works And Where It Went"
short: "How fine tuning works"
description: "Fine tuning changes a model's weights rather than its instructions. Here is what that buys you, what it cannot do, and why the largest API vendors quietly stopped offering it."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-08-15"
readingTime: "11 min read"
image: "/img/illustrations/articles/how-fine-tuning-works-violin-peg.webp"
keyword: "how fine tuning works"
keywords: "fine tuning vs RAG, LoRA, supervised fine tuning, when to fine tune an LLM, OpenAI fine tuning deprecation"
takeaways:
  - "Fine tuning changes the model's weights. Prompting changes its instructions and retrieval changes what it can see, and those two solve most problems more cheaply."
  - "It is good at teaching a model how to behave, and unreliable at teaching it new facts."
  - "LoRA made fine tuning affordable by training a small set of extra numbers instead of all of them, reducing trainable parameters by up to ten thousand times."
  - "OpenAI announced on 7 May 2026 that it is retiring its fine tuning platform, and the Gemini API has had no fine tunable model since May 2025."
  - "Fine tuning has not died. It has moved to open weight models and enterprise platforms, which changes who can do it rather than whether it works."
faq:
  - q: "What is fine tuning in simple terms?"
    a: "You take a model that has already been trained, show it a few hundred or a few thousand examples of the behaviour you want, and let training adjust its internal numbers so that behaviour becomes its default. The model is not learning facts so much as learning a habit."
  - q: "Is fine tuning better than RAG?"
    a: "They fix different problems, so the comparison is usually the wrong one. Retrieval gives a model access to information it did not have. Fine tuning changes how a model behaves with information it already has. If your problem is that the model does not know something, retrieval is the answer. If your problem is that it will not answer in the shape you need, fine tuning might be."
  - q: "How much data do you need to fine tune a model?"
    a: "Far less than people expect for behaviour, and more than they hope for anything else. A few hundred well chosen examples can reliably change tone, format and refusal behaviour. Teaching a body of factual knowledge takes vastly more and still works badly, which is why retrieval is preferred for that."
  - q: "Why did OpenAI stop offering fine tuning?"
    a: "The published reason is that the platform is being wound down, with new organisations blocked from 7 May 2026 and existing customers losing the ability to create jobs on 6 January 2027. The practical reason visible in the guidance is that base models improved to the point where prompting and retrieval solve most of what fine tuning used to be bought for."
  - q: "Can I still fine tune a model today?"
    a: "Yes, on open weight models you host or rent, and through enterprise platforms rather than the consumer facing APIs. What changed is not whether fine tuning works, but how much infrastructure you need before you can start."
---

There are exactly three things you can change about a language model's behaviour, and almost every argument about AI engineering is really an argument about which one to reach for.

<figure class="chart">
  <img src="/img/illustrations/charts/three-ways-to-change-a-model.svg" alt="Diagram comparing prompting, retrieval and fine tuning by what each one changes, what it costs, and what it cannot fix" width="680" height="356" loading="lazy" />
  <figcaption>The order matters. Each step to the right costs more, takes longer, and is harder to reverse when it turns out not to have been the problem.</figcaption>
</figure>

Prompting changes the instructions. Retrieval changes what sits in the context window when the model answers. Fine tuning changes the model itself.

This piece is about the third one, which is the least understood and, as of this year, the hardest to get hold of.

## What fine tuning actually changes

A trained model is a very large set of numbers, called weights, that were settled during training and then frozen. When you use the model, nothing about those numbers changes. That is [inference](/articles/what-is-machine-learning/), and it is the same operation every time.

Fine tuning unfreezes them.

You take the finished model, show it a set of examples in the form you want, and run more training. Each example produces an output, the output is compared with your version, and every weight gets nudged slightly in the direction that would have made the model's answer more like yours. Same mechanism as the original training, vastly smaller scale, and starting from a model that already knows how language works.

The result is a new set of weights. Not a new model exactly, but the old one with its habits shifted.

**The important consequence is that fine tuning is not additive.** You are not appending knowledge to a store. You are moving every number a little, which is why fine tuning can quietly degrade abilities you were not touching. Train hard on legal summaries and the model may get worse at casual conversation, because the weights that produced that conversational ability were among the ones you moved.

## The trick that made it affordable

Fine tuning every weight in a large model is expensive enough that for a while only the labs could do it.

The paper that changed this is [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685), published in 2021. Its idea is to leave the original weights frozen and train a small extra set of numbers alongside them, which then get added to the model's behaviour at inference time.

The reported effect is dramatic. Against GPT-3 with 175 billion parameters, the authors report reducing trainable parameters by up to ten thousand times and GPU memory requirement by three times, while performing on par with or better than full fine tuning on the models they tested.

That is why almost everything sold as fine tuning today is some variant of this. You are usually not training a model. You are training a small attachment to one.

## What it is good at, and what it is not

The honest split is narrower than the marketing.

**It is reliable for behaviour.** Tone, format, length, structure, house style, when to refuse, when to ask a clarifying question, how to lay out an answer. A few hundred good examples will change these consistently, because you are reinforcing a pattern the model can already produce and simply making it the default.

**It is unreliable for facts.** Training a model on your documentation does not install that documentation. It shifts probabilities. The model becomes more likely to produce text that sounds like your documentation, which is a different and considerably more dangerous thing, because the failures look authoritative. Nothing in the training objective distinguishes remembering from imitating.

This is the single most common expensive mistake in the field. A team wants the model to know their product, fine tunes it on their help centre, and ships something that confidently invents features in the house style.

For knowledge, [retrieval augmented generation](/articles/retrieval-augmented-generation/) is the correct tool, because it puts the actual text in front of the model at the moment of answering rather than hoping it absorbed it months ago.

| | Prompting | Retrieval | Fine tuning |
| --- | --- | --- | --- |
| What it changes | The instructions | What the model can see | The weights |
| Fixes "it does not know X" | No | Yes | Not reliably |
| Fixes "it will not answer like this" | Sometimes | No | Yes |
| Time to first result | Minutes | Days | Weeks |
| Cost to reverse | None | Low | You retrain |
| Where it fails | Long or subtle instructions get ignored | Bad retrieval means bad answers | Skills you were not targeting quietly degrade |

## The part that changed in 2026

Here is what most explanations of fine tuning have not caught up with.

On 7 May 2026 OpenAI [announced](https://developers.openai.com/api/docs/deprecations) that it is retiring its fine tuning platform, on a published schedule.

<figure class="chart">
  <img src="/img/illustrations/charts/fine-tuning-wind-down.svg" alt="Timeline of OpenAI's fine tuning platform wind down, from the announcement in May 2026 to the final closure of new jobs in January 2027" width="680" height="308" loading="lazy" />
  <figcaption>Existing tuned models keep answering. What ends is the ability to make new ones.</figcaption>
</figure>

Google's position is quieter and arrives at a similar place. The Gemini API documentation states that with the deprecation of Gemini 1.5 Flash-001 in May 2025, [there is no model available that supports fine tuning](https://ai.google.dev/gemini-api/docs/model-tuning) in the Gemini API or AI Studio, and that there are no immediate plans to bring it back.

So the two largest self-serve APIs have both, in effect, stopped offering fine tuning to ordinary developers within about a year of each other.

## Why it went

No vendor owes you a reason, and the guidance they publish is suggestive.

OpenAI's own page on reinforcement fine tuning tells you to [run evaluations first](https://developers.openai.com/api/docs/guides/reinforcement-fine-tuning), and states plainly that if a model scores zero on a task you cannot bootstrap it upward through tuning, and that if it already scores at maximum there is nothing to gain. Fine tuning only helps in the band between, on tasks where experts agree what a good answer looks like.

That band got narrower. Base models improved, context windows grew from a few thousand tokens to a million, and retrieval tooling matured. A great deal of what people fine tuned for in 2023, meaning format compliance, domain vocabulary and consistent structure, is now achievable by writing a better prompt and putting the right documents in the window.

There is a commercial reading too, and it is worth stating rather than pretending otherwise. A fine tuned model is the one thing in this market that is genuinely yours and genuinely hard to move. Retiring it is not obviously against the vendor's interest.

> When a capability disappears from a platform, the useful question is not whether it still works. It is who can still use it.

## Where fine tuning still lives

It did not die. It relocated.

**Open weight models.** If you can download the weights, nobody can withdraw your ability to tune them. This is the strongest practical argument for the open weight ecosystem, and it is a different argument from the usual one about cost. [What open source AI actually means](/articles/what-open-source-ai-means/) covers what "open" does and does not include here, because the distinction matters a great deal when your tuning pipeline depends on it.

**Enterprise platforms.** Google's tuning capability lives on in its enterprise agent platform rather than the developer API. Cloud providers offer tuning for hosted open weight models. The capability is intact; the entry requirements went up.

**Reinforcement style methods on reasoning models**, where instead of showing the model correct answers you write a grader that scores its attempts. Useful for narrow, checkable tasks where you can express quality as a number, and useless where you cannot.

## How to decide, now

Work left to right across that first diagram, and only move when the current step has actually failed.

**Start with the prompt, and measure.** Most reported fine tuning needs turn out to be an instruction that was never written clearly. Before anything else, build a small evaluation set of real cases with known good answers, because without it you cannot tell whether a change helped. [How AI models are evaluated](/articles/how-ai-models-are-evaluated/) covers building one.

**If the problem is missing knowledge, use retrieval.** No amount of tuning fixes a model that has never seen your data, and retrieval has the enormous advantage that updating your documents updates your answers immediately.

**If the problem is behaviour that survives a good prompt, consider tuning.** Signs it is genuinely the right tool: you need the same output shape thousands of times a day, your prompt has grown to several hundred words of instructions, and you have a few hundred examples of the behaviour already sitting in your logs.

**Then check you can still get it.** On a hosted API, probably not any more. On open weights, yes, and you should cost the hosting before you start rather than after.

The general lesson outlives the specific story. A capability that depends on one vendor continuing to offer it is a capability you are renting, and the terms can change with three months of notice on a documentation page. That applies to fine tuning today and to something else next year, which is worth remembering when you next read a [model comparison](/best/best-large-language-models/) and choose where to build.
