---
layout: ../../layouts/Article.astro
title: "What Is Artificial Intelligence? A Beginner's Guide to How AI Works"
description: "A plain-English guide to what artificial intelligence actually is, how machine learning changed the field, and the difference between narrow AI and AGI."
cluster: "AI Basics"
topic: "AI Basics"
date: "2026-08-04"
readingTime: "9 min read"
image: "/img/art/what-is-artificial-intelligence.svg"
keyword: "what is artificial intelligence"
keywords: "artificial intelligence explained, AI for beginners, narrow AI vs AGI, how AI works"
takeaways:
  - "Artificial intelligence describes systems that perform tasks we would call intelligent if a human did them, regardless of whether the system understands anything."
  - "Machine learning took over from hand-written rules because most human knowledge cannot be stated explicitly, a problem known as Polanyi's paradox."
  - "Almost every AI system in use today is narrow AI, meaning it is capable in one domain and useless outside it."
  - "Artificial general intelligence, a system that transfers competence across arbitrary domains like a person does, does not currently exist."
  - "A model producing fluent, confident text is optimising for plausibility, not accuracy, so fluency should never be mistaken for correctness."
faq:
  - q: "What is the difference between AI and machine learning?"
    a: "Artificial intelligence is the broader field concerned with building systems that perform tasks we would call intelligent. Machine learning is the dominant method used to build such systems today, where a model learns patterns from examples instead of following hand-written rules. Not all AI historically used machine learning, but almost all AI built now does."
  - q: "Is AI actually intelligent or just pattern matching?"
    a: "Current AI systems find statistical patterns in the data they were trained on and use them to produce outputs, without anything resembling human understanding or awareness. Whether that should count as a form of intelligence is a genuinely open question among researchers. What is not in dispute is the mechanism, which is pattern-based prediction rather than reasoning from first principles the way a person might describe their own thinking."
  - q: "What is the difference between narrow AI and AGI?"
    a: "Narrow AI performs well within a specific domain it was built or trained for, such as translating text or recognising images, and fails outside that domain. Artificial general intelligence, or AGI, would transfer competence across arbitrary domains the way a person can learn a new skill. AGI does not exist yet, and researchers disagree on whether current methods can reach it at all."
  - q: "When was artificial intelligence invented?"
    a: "The field of artificial intelligence dates back to the 1950s, when researchers began building rule-based expert systems by encoding human reasoning as if-then statements. Those systems worked only in narrow, well-defined domains. The shift to machine learning, where systems learn patterns from examples instead of being told the rules, is what enabled the broader capabilities seen today."
  - q: "Why is AI improving so quickly now compared to decades ago?"
    a: "Three things came together: far more digitised data to learn from, much cheaper computing power suited to the matrix arithmetic training requires, and the transformer architecture introduced in 2017, which made training very large models on sequences practical. None of these alone would have been enough, but together they let capability scale fairly predictably with the resources invested."
---

Artificial intelligence is one of those terms that has been stretched so far it risks meaning nothing. A spam filter is called AI. So is a chess engine, a chatbot, a self-driving car, and the autocomplete on your phone. If all of those count, what is actually being described?

The useful definition is narrower than the marketing one. **Artificial intelligence is the field concerned with building systems that perform tasks which, when humans do them, we would describe as requiring intelligence.** That is deliberately a statement about tasks, not about minds. It says nothing about whether the machine understands, feels, or is aware. It only says the output resembles something a thinking person could have produced.

## The shift that made modern AI work

For most of the field's history, from the 1950s onward, the dominant approach was to write the rules down. If you wanted a system that diagnosed illnesses, you interviewed doctors, extracted their reasoning, and encoded it as thousands of if-then statements. These were called expert systems, and they worked in narrow, tidy domains.

They failed everywhere else, for a reason that turned out to be fundamental. Most of what humans know, we cannot state. You can recognise a friend's face in a crowd but cannot write down the rule you used. You know a sentence sounds wrong without being able to cite the grammar. This is sometimes called Polanyi's paradox: **we know more than we can tell.** Any approach that requires knowledge to be written down inherits that ceiling.

Machine learning removed the requirement. Instead of stating the rule, you supply examples and let the system find the pattern. Show it enough labelled photographs and it works out for itself what distinguishes a cat from a dog, without anyone ever articulating what that difference is.

That is the whole conceptual leap, and everything since is a matter of scale and architecture.

## What "learning" actually means here

The word learning invites the wrong picture. Nothing is being memorised in the way you memorise a phone number, and nothing is being understood in the way you understand a joke.

A model is, underneath, a very large mathematical function with millions or billions of adjustable numbers, called parameters. Training works like this:

1. Feed it an input and let it produce an output.
2. Compare that output to the correct answer and measure how wrong it was.
3. Nudge every parameter slightly in the direction that would have made it less wrong.
4. Repeat, billions of times.

There is no insight in any single step. What emerges after enough repetitions is a function whose parameters happen to encode a great deal of structure about the data it saw. Calling that "learning" is a convenient shorthand, not a claim about cognition.

## Narrow AI and the thing people worry about

Almost every AI system in the world today is what researchers call **narrow AI**: capable within a defined domain and useless outside it. A model that writes fluent prose cannot drive a car. A model that plays Go at superhuman level cannot play checkers unless retrained.

**Artificial general intelligence**, or AGI, describes a system that could transfer competence across arbitrary domains the way a person does. It does not currently exist, and researchers disagree sharply about whether current methods lead there at all, or whether something conceptually new is required. When you see confident predictions about AGI arrival dates, note that the confidence is not coming from any agreed measurement, because no one has settled on how you would test for it.

> The gap between "performs impressively on a task" and "understands the task" is where most public confusion about AI lives. A system can do the first without the second, and current systems routinely do.

The two terms get mixed together constantly in headlines, so it helps to see them side by side.

| | Narrow AI | Artificial general intelligence |
| --- | --- | --- |
| Where it works | One defined domain, such as translation or image recognition | Any domain, in principle, the way a person adapts |
| Does it exist today | Yes, this is what every deployed AI system is | No, it remains a research goal |
| What happens outside its domain | Fails or has to be retrained from scratch | Would transfer what it already knows |
| How it is measured | Benchmarks specific to the task | No agreed test exists |

## Why it matters now rather than in 1985

Three things changed, none of them a single breakthrough.

- **Data.** Digitised text, images and video reached a scale that made statistical pattern-finding viable.
- **Compute.** Graphics processors, built for rendering games, turned out to be well suited to the matrix arithmetic that training requires, and got dramatically cheaper per operation.
- **Architecture.** The transformer, introduced in 2017, made it practical to train very large models on sequences efficiently. Nearly every well-known language model since descends from it.

The result is that capability now scales fairly predictably with resources invested. That is unusual, and it is the reason the field moves in visible jumps rather than gradual increments.

It is also the reason the money arrived.

<figure class="chart">
  <img src="/img/charts/ai-index-investment.svg" alt="Horizontal bar chart of global private investment in artificial intelligence, showing 253 billion dollars in 2024 and 581 billion in 2025" width="680" height="180" loading="lazy" />
  <figcaption>Global private investment in AI, in billions of US dollars. Source: Stanford HAI AI Index 2026, as reported by IEEE Spectrum. The United States figure is a share of the 2025 global total.</figcaption>
</figure>

Scaling that works is an investable proposition in a way that scaling that does not work is not. Whether the returns arrive is a separate question, and one the [2026 AI Index numbers](/news/ai-index-2026-what-the-numbers-say) treat at length.

## What to keep in mind

A few things worth carrying into any conversation about AI:

- **Fluency is not accuracy.** A system that produces confident, well-formed text is optimising for plausibility, and plausible and true are not the same target.
- **Training data shapes behaviour.** Bias in what a system saw shows up in what it produces, and this is a data problem before it is an algorithm problem.
- **Benchmarks are narrow.** A model scoring well on a test tells you it does well on that test. Generalisation has to be demonstrated separately.

---

Everything else on this site builds on these foundations. If a term here was new to you, that is the point. Start from the mechanism, and the headlines become much easier to read critically.
