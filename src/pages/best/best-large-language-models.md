---
layout: ../../layouts/Roundup.astro
title: "Best Large Language Models For Real Work"
short: "Best large language models"
group: "models"
description: "Eight models worth running in production, what each one is actually good at, and why the price on the rate card is not the price you end up paying."
date: "2026-08-09"
checked: "2026-08-09"
readingTime: "12 min read"
image: "/img/illustrations/best/best-large-language-models-three-typewriters.webp"
keyword: "best large language models"
keywords: "best LLMs 2026, LLM pricing comparison, Claude Opus 5 price, GPT-5.6 pricing, Gemini 2.5 Flash cost, DeepSeek V4 pricing, open weight models"
handsOn: false
methodHeading: "How we built this list"
method: "Every price here was read off the vendor's own pricing page on 9 August 2026, not off an aggregator. The four pages are linked in the article below. Where a vendor publishes tiered pricing, we quote the tier a normal request falls into and say so. Where we could not confirm a number at source, the model is in the section at the bottom explaining what we left out rather than in the list with a guess attached."
criteria:
  - "The model is generally available, not in preview or waitlisted."
  - "The vendor publishes a price we can read and quote."
  - "It does something the others on the list do not, so eight entries means eight different jobs."
  - "There is a documented context window and a documented output limit."
  - "It is plausible as the model behind a product, not only as a demo."
takeaways:
  - "The spread between the cheapest and the most expensive model here is 178 to one on output tokens. Almost no workload justifies the top of that range."
  - "Output tokens cost roughly five to ten times what input tokens cost, so what your product writes matters more to the bill than what it reads."
  - "A price per token is not a price per word. Anthropic states its newer models produce about 30% more tokens for the same text, which raises the real cost without moving the rate card."
  - "Claude Sonnet 5 is on introductory pricing until 31 August 2026. On 1 September it goes from $2 and $10 to $3 and $15 per million tokens."
  - "Vendor benchmark scores tell you where a lab spent its effort. They do not tell you what will happen on your data."
entries:
  - name: "Claude Opus 5"
    bestFor: "long agent runs and code that has to survive review"
    price: "$5 / $25 per M"
    what: "Anthropic's flagship, released 24 July 2026 with a one million token context window and extended thinking turned on by default. The reported gains at launch were concentrated in agentic work rather than knowledge tests, which is an unusually specific claim for a launch and matches what the model is being sold for."
    good: "Multi step tool use, operating software, and holding a large codebase in context without a retrieval layer in front of it."
    bad: "Cost control. Thinking tokens bill as output at $25 per million, and above high effort you cannot switch thinking off at all."
    skip: "Anyone doing single turn text generation. You will pay for reasoning you did not need on a task that never required it."
  - name: "GPT-5.6 Sol"
    bestFor: "one default model across mixed work"
    price: "$2.50 / $15 per M"
    what: "OpenAI's current top text model, listed at $2.50 per million input tokens and $15 per million output, with short and long context options at 128k and 200k tokens. Cached input bills at a tenth of the standard rate, which matters more than it sounds if your prompts share a long preamble."
    good: "Being the model you do not have to think about. Broad competence, a large ecosystem of tooling, and the cheapest cached input arrangement of anything at this tier."
    bad: "Context length. A 200k ceiling is half what Anthropic, Google and DeepSeek offer, and long document work will hit it."
    skip: "Teams whose main workload is one enormous document at a time. Buy context, not brand."
  - name: "Gemini 2.5 Pro"
    bestFor: "long documents without paying flagship rates"
    price: "$1.25 / $10 per M"
    what: "Google prices this in two bands. Requests under 200,000 tokens bill at $1.25 input and $10 output per million; above that it steps to $2.50 and $15. That is an unusual pricing shape and it rewards anyone willing to chunk their work."
    good: "Analysis over long inputs at a price that undercuts every other model in its capability class, provided you stay under the tier boundary."
    bad: "The cliff. Cross 200,000 tokens on a request and the price doubles with no warning in the response."
    skip: "Anyone who cannot control input length, because the tier boundary turns an unpredictable prompt into an unpredictable invoice."
  - name: "Claude Sonnet 5"
    bestFor: "everyday production work behind a product"
    price: "$2 / $10 per M"
    what: "The workhorse of Anthropic's range, at a fifth of Opus pricing with a 200k context window. The important detail is temporary: $2 and $10 is introductory pricing that runs to 31 August 2026, after which the published rate becomes $3 and $15."
    good: "Drafting, summarising, classification with reasoning attached, and most of what a shipped feature actually asks a model to do."
    bad: "Anything that needs the full million token window, and anything where a 50% price rise in three weeks would break your unit economics."
    skip: "Teams budgeting past September on the introductory number. Model the September price, not the one on the page today."
  - name: "Gemini 2.5 Flash"
    bestFor: "high volume work that still needs a big window"
    price: "$0.30 / $2.50 per M"
    what: "A million token context window at thirty cents per million input tokens. That combination does not otherwise exist at this price. Audio input is billed separately and higher, at $1.00 per million, which is easy to miss."
    good: "Processing a lot of material cheaply. Support transcripts, document piles, log analysis, anything where volume is the problem and depth is not."
    bad: "Hard reasoning. This is a fast model at a fast model's price and it behaves like one under pressure."
    skip: "Anyone whose failure mode is an expensive wrong answer rather than a slow one."
  - name: "DeepSeek V4 Pro"
    bestFor: "reasoning at the lowest credible price"
    price: "$0.435 / $0.87 per M"
    what: "A million token context, a 384,000 token maximum output, and output priced at eighty seven cents per million. Cache hits on input drop to $0.003625 per million, which is not a typo. DeepSeek's own documentation warns that pricing is expected to rise significantly in the near future."
    good: "Long generation. Nothing else on this list lets you produce hundreds of thousands of tokens without the bill becoming the project's main risk."
    bad: "Planning around. A vendor telling you in its own docs that prices are going up substantially is a vendor telling you not to build a business model on this number."
    skip: "Organisations with data residency requirements or a procurement process that will ask where the inference runs."
  - name: "GPT-5.6 Luna"
    bestFor: "classification, extraction and other narrow jobs at scale"
    price: "$0.10 / $0.60 per M"
    what: "The small end of OpenAI's current family, at ten cents per million input tokens. It is not a general assistant and it is not sold as one. It is what you put behind a task that runs ten million times and produces twelve words each time."
    good: "Structured extraction, routing, tagging, first pass filtering, and anything where the output is short and the volume is enormous."
    bad: "Open ended work. Ask it to reason and it will produce something confident and shallow."
    skip: "Anyone using it as their only model. It belongs in front of a bigger one, not instead of it."
  - name: "Kimi K3"
    bestFor: "teams that need the weights, not just the API"
    price: "$2.80 / $14 per M"
    what: "Moonshot's flagship, an open weight multimodal reasoning model with a one million token context window and weights published on Hugging Face. Prices quoted here are the OpenRouter listing, because Moonshot's own pricing pages did not give us a figure we could quote directly."
    good: "The exit. You can run it yourself, audit it, fine tune it, and keep working if the hosted endpoint disappears."
    bad: "Self hosting economics. Open weights are only cheap once you are running enough volume to justify the hardware, and most teams never get there."
    skip: "Anyone treating open weights as a discount rather than as a form of insurance. As a hosted API it is not the cheapest thing here."
excludedHeading: "What we left out, and why"
excluded:
  - name: "Claude Fable 5 and Claude Mythos 5"
    why: "Both list at $10 and $50 per million, twice Opus 5 on input and output, with a 200k context window rather than a million. We could not identify a job on this list where that trade is the right one, so recommending them would have meant inventing a use case."
  - name: "GPT-5.5 Pro and GPT-5.4 Pro"
    why: "Listed at $15 and $90 per million. Both may well be worth it for a specific class of hard problem, but we have no way to demonstrate that from published material, and a $90 output rate deserves evidence rather than a shrug."
  - name: "Gemini 3.1 Pro Preview"
    why: "Priced and documented, but still labelled preview. Preview models change behaviour and pricing without the notice period a production system needs."
  - name: "Qwen and GLM families"
    why: "Widely used and frequently cheaper than anything here, but we could not read a current price off the vendor's own documentation in a form we were willing to quote. That is a limit of our checking, not a judgement on the models."
  - name: "Grok 4.5"
    why: "Aggregators list it at $2 and $6 per million with a 500k window, which would place it well. We could not confirm that at source before publishing."
faq:
  - q: "Which large language model is best overall in 2026?"
    a: "There is no single answer, and any list that gives you one is selling something. Claude Opus 5 is the strongest choice for long agent runs and serious code work. GPT-5.6 Sol is the safest single default across mixed workloads. Gemini 2.5 Flash and DeepSeek V4 Pro win on price for high volume work. The right question is which job you are buying for, not which model is best."
  - q: "Why is output so much more expensive than input?"
    a: "Reading a prompt can be processed in parallel across the whole sequence. Writing a response happens one token at a time, and each new token requires another pass through the model. The pricing reflects the compute, and the ratio sits between five and ten to one on every model in this list."
  - q: "Does a lower price per token mean a lower bill?"
    a: "Not reliably. Different models split the same text into different numbers of tokens, so two models at the same rate can produce different invoices for identical work. Anthropic states that its models from Claude 4.7 onward produce roughly 30% more tokens for the same text than earlier ones. Benchmark on your own prompts before you trust a rate card."
  - q: "Are open weight models cheaper than hosted APIs?"
    a: "Only above a volume threshold most teams never reach. Kimi K3 as a hosted API costs more than several closed models here. The reason to take open weights seriously is control, portability and the ability to keep running when a vendor changes its mind, not the price."
  - q: "How often do these prices change?"
    a: "Often enough that any list like this has a shelf life. In the three weeks before publication, one model on this list moved to a scheduled price rise and one vendor stated in its own documentation that increases were coming. Read the vendor page before you commit to a budget."
revisit: "A general availability launch from any of the four vendors, the Claude Sonnet 5 price change on 1 September 2026, the DeepSeek increase its documentation already warns about, or a credible independent evaluation that contradicts the vendor benchmarks we have had to rely on for capability claims."
---

Prices on this page were read on 9 August 2026 from the vendors themselves: [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing) and [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing). They change often, so check before you budget.

Everyone comparing models compares the wrong number. The rate card is the easiest thing to find and the least useful thing to know, because the price per token only becomes a price once you know how many tokens your work turns into, and that is a property of the model, not of your text.

Start with the number that does decide the bill.

## Output is where the money goes

Input and output are not priced alike anywhere on this list. Reading a prompt can be processed across the whole sequence at once. Writing a reply happens one token at a time, and every token means another pass through the model. The pricing follows the compute.

<figure class="chart">
  <img src="/img/illustrations/charts/llm-input-vs-output.svg" alt="Grouped bar chart comparing input and output prices per million tokens for six large language models" width="680" height="338" loading="lazy" />
  <figcaption>The gap between the pale bar and the solid one is the part of your bill you control by changing what the product writes, not by changing the prompt.</figcaption>
</figure>

The ratio sits between five and ten to one across the board. That has a practical consequence most teams discover late: a product that reads a lot and says little is cheap almost regardless of which model it uses, and a product that generates long output is expensive almost regardless of how carefully you trim the prompt.

If you are optimising cost, look at what your product writes before you look at what it reads.

## The spread is wider than the capability gap

Laid out side by side, the range of output prices on this list is not subtle.

<figure class="chart">
  <img src="/img/illustrations/charts/llm-output-pricing.svg" alt="Horizontal bar chart of price per million output tokens for ten large language models, from Claude Fable 5 at fifty dollars to DeepSeek V4 Flash at twenty eight cents" width="680" height="430" loading="lazy" />
  <figcaption>Ten models, one axis. The four at the bottom are not toys, they are the models most production traffic should be running on.</figcaption>
</figure>

From twenty eight cents to fifty dollars per million output tokens is a factor of 178. The capability difference between the top and the bottom of that range is real, and it is nowhere near 178 times.

That does not make the expensive models bad value. It means the question is never "which model is best" but "at what point does the extra capability pay for itself on this task", and for most tasks running at volume, the answer arrives sooner than people expect. Our explainer on [how AI models are evaluated](/articles/how-ai-models-are-evaluated/) covers why the benchmark scores that justify the premium are so hard to translate into your own workload.

## A price per token is not a price per word

Here is the part that almost no comparison mentions.

Models do not split text the same way. The same paragraph becomes a different number of tokens depending on whose tokeniser processes it, which means two models advertising the same rate can produce different invoices for identical work.

This is not speculation. [Anthropic's own pricing documentation](https://platform.claude.com/docs/en/about-claude/pricing) notes that models from Claude 4.7 onward use a newer tokeniser that produces roughly 30% more tokens for the same text than earlier models.

<figure class="chart">
  <img src="/img/illustrations/charts/llm-tokenizer-effect.svg" alt="Bar chart showing an unchanged twenty five dollar list rate alongside an adjusted thirty two dollar fifty effective rate for the same text" width="680" height="164" loading="lazy" />
  <figcaption>The third bar is our calculation, not a published price. It applies Anthropic's stated 30% token increase to the unchanged list rate to show the effect on the same body of text.</figcaption>
</figure>

The rate card held still. The unit it is denominated in did not. Anyone who moved from Claude Opus 4.6 to a newer model and found their costs up by about a third has just read the explanation.

The lesson generalises beyond one vendor. Before you commit to a model on price, run a few thousand of your own real prompts through each candidate and compare the token counts you are actually billed, not the rates you were quoted. Two hours of that will tell you more than any pricing table, including this one.

## What the benchmarks can and cannot settle

Capability claims on this page lean on vendor published figures, because that is largely what exists. When [Claude Opus 5 launched](/news/claude-opus-5-thinking-by-default/), the reported jumps were concentrated in agentic benchmarks, with FrontierBench going from 18.7% to 43.3% and computer use from 55.7% to 70.57%. Those are Anthropic's numbers, run by Anthropic.

That is still useful information. A lab choosing which benchmarks to publish is telling you where it spent its engineering budget, and that is a genuine signal about what the model is for. It is not an independent result and we do not present it as one.

The number worth holding onto from that launch was the least flattering one. On Zapier's AutomationBench, which measures real workflow automation, the best available model scored 26%. Read next to a 96% on a curated software benchmark, that is the honest picture of where agents currently are.

## How to choose in practice

Four questions settle it faster than any list.

**What does your product write?** Long output pushes you down the price column hard. Short output means you can afford a better model than you assumed.

**How long is your input, and can you control it?** If you cannot control it, avoid tiered pricing, because Gemini's boundary at 200,000 tokens turns an unpredictable prompt into an unpredictable bill.

**Does the work need reasoning, or does it need throughput?** These are different products at different prices, and using a reasoning model for extraction is the most common way to overspend. [How reasoning models work](/articles/how-reasoning-models-work/) explains what the extra money is buying.

**What happens if this vendor changes the deal?** DeepSeek has already said prices are rising. Anthropic has a scheduled increase on 1 September. Open weights, covered in [what open source AI means](/articles/what-open-source-ai-means/), are the only answer to that question that does not depend on somebody else's roadmap.

Most teams should run two models, not one: something small and cheap for the high volume path, and something strong for the cases that fail it. That is nearly always cheaper than picking a single model good enough for the hardest case and paying that rate for everything.
