---
layout: ../../layouts/News.astro
title: "The EU Just Moved Its Biggest AI Deadline"
short: "EU AI Act deadline moved"
description: "High risk obligations under the AI Act were due on 2 August 2026. They now land in December 2027. The transparency rules did not move, and that is the part most teams have not prepared for."
topic: "Policy"
date: "2026-08-04"
readingTime: "6 min read"
image: "/img/illustrations/news/eu-ai-act-deadline-calendar.webp"
keyword: "EU AI Act August 2026"
keywords: "AI Act high risk deadline, Digital Omnibus, Article 50 transparency, AI Act compliance 2026"
source: "https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force"
sourceName: "European Commission, AI Omnibus enters into force"
takeaways:
  - "Annex III high risk obligations moved from 2 August 2026 to 2 December 2027, a delay of sixteen months."
  - "Article 50 transparency duties were not delayed. They apply from 2 August 2026 as originally written."
  - "Watermarking of AI generated content gets a grace period for existing systems until 2 December 2026."
  - "The changes needed formal adoption and publication in the Official Journal before 2 August 2026 to take legal effect."
faq:
  - q: "Has the EU AI Act been cancelled?"
    a: "No. The Act is in force. The Digital Omnibus moved the dates on which specific obligations start applying, and softened the AI literacy requirement. The prohibitions, the transparency duties and the enforcement architecture all remain."
  - q: "What still applies from 2 August 2026?"
    a: "Article 50 transparency obligations. In plain terms, telling people when they are dealing with an AI system, and marking synthetic content as synthetic. Existing systems have until 2 December 2026 to meet the machine readable marking requirement."
  - q: "Which obligations moved, and to when?"
    a: "Annex III stand alone high risk systems moved from 2 August 2026 to 2 December 2027. Annex I high risk AI embedded in regulated products moved from 2 August 2027 to 2 August 2028. Member state regulatory sandboxes moved to 2 August 2027."
  - q: "Does this apply to companies outside the EU?"
    a: "The Act applies on the basis of where a system is placed on the market or used, not where the provider is established. A company outside the EU whose system is used in the EU is generally in scope."
---

Sixteen months is a long time in this field. That is how far the European Union has just pushed the obligations that most people mean when they say "the AI Act".

The delay came through the Digital Omnibus, a provisional political agreement reached on 6 May 2026 and confirmed by the Council on 13 May. It moves the compliance dates for high risk AI systems and softens one obligation that had caused a great deal of confusion.

What it does not do is delay everything, and the parts left in place are the parts that catch the most organisations.

## What moved

Two categories of high risk system had deadlines. Both slipped.

Stand alone systems listed in Annex III, which covers things like AI used in employment decisions, credit scoring, education and access to essential services, were due to comply from 2 August 2026. They now have until **2 December 2027**.

High risk AI embedded inside products already regulated under EU product law, listed in Annex I, was due from 2 August 2027. That moved to **2 August 2028**.

The obligation on member states to establish regulatory sandboxes, originally 2026, moved to 2 August 2027.

<figure class="chart">
  <img src="/img/illustrations/charts/eu-ai-act-timeline.svg" alt="Timeline of EU AI Act deadlines showing which obligations apply from August 2026 and which moved to December 2027 and August 2028" width="680" height="386" loading="lazy" />
  <figcaption>The dates that moved, and the ones that did not. Source: EU Digital Omnibus provisional agreement of 6 May 2026, confirmed by the Council on 13 May 2026.</figcaption>
</figure>

## What did not move

This is the part worth reading twice.

**Article 50 transparency obligations still apply from 2 August 2026.** They were not touched by the delay. In practice they require you to tell a person when they are interacting with an AI system rather than a human, and to mark AI generated or manipulated content in a machine readable way.

There is one concession. Article 50(2), the machine readable marking of synthetic content, gets a four month grace period for systems already on the market, running to 2 December 2026.

Two new prohibitions were also added to Article 5, covering systems that generate non consensual intimate imagery and child sexual abuse material, with a transitional period to 2 December 2026.

| Obligation | Original date | Date now |
|---|---|---|
| Article 50 transparency | 2 August 2026 | Unchanged |
| Watermarking, existing systems | 2 August 2026 | 2 December 2026 |
| New Article 5 prohibitions | New | 2 December 2026 |
| Regulatory sandboxes | 2 August 2026 | 2 August 2027 |
| Annex III high risk | 2 August 2026 | 2 December 2027 |
| Annex I product AI | 2 August 2027 | 2 August 2028 |

## The AI literacy change

Article 4 originally required providers and deployers to ensure a sufficient level of AI literacy among staff dealing with these systems. Nobody could say with confidence what "sufficient" meant, or how it would be evidenced.

The Omnibus softens it. The obligation is now to **support the development** of AI literacy rather than to guarantee a level of it.

That is a meaningful reduction in exposure, and it is also a reduction in clarity. An organisation that runs no training at all has still not supported anything. If you were planning internal AI training on the back of Article 4, the reason to do it has shifted from compliance to competence, which was always the better reason.

## What this means if you are building something

Three practical readings.

**If you were racing an August deadline on a high risk system, you have time you did not have.** Use it on the parts that are genuinely hard: documenting your training data, building the logging that makes an audit possible, and working out who inside the organisation is accountable when the system is wrong.

**If you assumed nothing applies until 2027, you are wrong about August.** Any product that talks to users, generates content, or manipulates media has transparency duties from 2 August 2026. Those are not heavy obligations, but they are obligations, and they are the visible kind that a regulator or a journalist can check from the outside in five minutes.

**If you sell into the EU from outside it, none of this is optional.** The Act attaches to where a system is placed on the market or used, not where the company is registered.

## The caveat that matters

At the point the agreement was announced, the changes still required formal adoption and publication in the Official Journal before 2 August 2026 in order to take legal effect. A political agreement is not law. The omnibus has since entered into force, on 27 July 2026.

That is the kind of detail that gets lost in a headline and then costs somebody a quarter of planning. If you are making decisions on the strength of this delay, confirm the text was published before you rely on the new dates.

Regulation moves slower than the technology it regulates, which is exactly why the dates keep moving. What has not changed is the direction: systems that make consequential decisions about people are going to have to explain themselves. The date that happens is now December 2027.

If you are working out whether any of this touches what you are building, [how AI models are evaluated](/articles/how-ai-models-are-evaluated/) covers the documentation problem underneath the compliance one, and [what artificial intelligence actually covers](/articles/what-is-artificial-intelligence/) is the place to start if the definitions in the Act are new to you.
