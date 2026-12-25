---
layout: ../../layouts/Article.astro
title: "What Is Artificial Intelligence? A Beginner’s Guide to How AI Works"
short: "What is AI"
description: "Half of Americans have now used an AI chatbot. Here is what artificial intelligence actually is, in plain English, and the one distinction that makes headlines readable."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-08-04"
updated: "2026-08-09"
readingTime: "10 min read"
image: "/img/illustrations/articles/what-is-artificial-intelligence-lightbulb-orchard.webp"
keyword: "what is artificial intelligence"
keywords: "artificial intelligence explained, AI for beginners, narrow AI vs AGI, how AI works"
takeaways:
  - "Artificial intelligence describes systems that do tasks we would call intelligent if a person did them. It says nothing about whether the machine understands anything."
  - "Half of US adults have used an AI chatbot and 60% read AI summaries in search results, so most people are already users whether or not they would say so."
  - "Machine learning replaced hand-written rules because most of what people know cannot be written down."
  - "Everything in use today is narrow AI, good at one thing and useless outside it. General intelligence does not exist yet."
  - "Fluent, confident text is optimised for sounding right, which is not the same target as being right."
faq:
  - q: "What is the difference between AI and machine learning?"
    a: "Artificial intelligence is the broad field of building systems that do tasks we would call intelligent. Machine learning is the method almost every modern system uses to get there, where a model learns patterns from examples rather than following rules somebody wrote. Older AI did not use machine learning. Nearly all new AI does."
  - q: "Is AI actually intelligent, or is it just pattern matching?"
    a: "Today's systems find statistical patterns in what they were trained on and use them to produce outputs. There is no understanding or awareness involved. Whether that counts as a kind of intelligence is a real open question among researchers, but the mechanism is not in dispute."
  - q: "What is the difference between narrow AI and AGI?"
    a: "Narrow AI works inside one domain it was built for, like translating text or reading a scan, and fails outside it. Artificial general intelligence would carry competence across domains the way a person does. It does not exist, and researchers disagree about whether current methods can reach it."
  - q: "How many people actually use AI?"
    a: "Pew Research Center found in February 2026 that 49% of US adults have used an AI chatbot, up from 33% two years earlier, and that 24% use one daily. Sixty per cent read the AI-generated summaries that now appear in search results, which is usually the point at which somebody realises they are a user."
  - q: "Why is AI improving so quickly now compared to decades ago?"
    a: "Three things arrived together: enough digitised data to learn from, computer chips that made the necessary arithmetic cheap, and the transformer architecture published in 2017. None alone would have been enough. Together they let capability scale fairly predictably with money spent."
---

You have almost certainly used artificial intelligence today. Not in the science fiction sense. In the ordinary sense of a summary at the top of a search result, a suggested reply in your email, or a photo app that found every picture of your dog.

That gap between using it and knowing you are using it is the reason the word is so slippery.

<figure class="chart">
  <img src="/img/illustrations/charts/pew-ai-use.svg" alt="Bar chart showing 49% of US adults have used an AI chatbot, 60% read AI summaries in search, 24% use a chatbot daily and 38% of employed adults use one for work" width="680" height="232" loading="lazy" />
  <figcaption>The chatbot figure was 33% two years earlier. The line most people cross without noticing is the second one.</figcaption>
</figure>

Those numbers come from the [Pew Research Center's February 2026 survey](https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/) of 5,119 US adults. Half the country has typed something into a chatbot. Rather more than half is reading AI-written text in search results, often without registering that anything has changed.

So it is worth being precise about what the word covers.

## A definition you can actually use

**Artificial intelligence is the field concerned with building systems that do tasks which, when a human does them, we would describe as requiring intelligence.**

Read that again, because the important part is what it leaves out. It is a statement about tasks, not about minds. It makes no claim that the machine understands, feels or is aware of anything. It says only that the output looks like something a thinking person could have produced.

That is why a spam filter, a chess engine and a chatbot can all sit under the same word without the word being meaningless. They are doing tasks that used to need a person.

## The shift that made modern AI work

For most of the field's history, from the 1950s onward, the approach was to write the rules down. If you wanted a system that diagnosed illness, you interviewed doctors, extracted their reasoning, and encoded it as thousands of if-then statements. These were called expert systems. They worked in narrow, tidy domains.

They failed everywhere else, for a reason that turned out to be fundamental.

Most of what people know, they cannot state. You recognise a friend's face in a crowd without being able to write down the rule you used. You hear that a sentence sounds wrong before you can name the grammar. This is sometimes called Polanyi's paradox: **we know more than we can tell.** Any method that requires knowledge to be written out inherits that ceiling.

Machine learning removed the requirement. Instead of stating the rule, you supply examples and let the system find the pattern for itself. Show it enough labelled photographs and it works out what separates a cat from a dog, without anyone ever articulating the difference.

That is the entire conceptual leap. Everything since has been scale and architecture. [What machine learning is](/articles/what-is-machine-learning/) takes that mechanism apart properly.

## What "learning" means here, and what it does not

The word invites the wrong picture. Nothing is memorised the way you memorise a phone number, and nothing is understood the way you understand a joke.

A model is a very large mathematical function with millions or billions of adjustable numbers, called parameters. Training goes like this:

1. Feed it an input and let it produce an output.
2. Compare that output with the right answer and measure how wrong it was.
3. Nudge every parameter slightly in whichever direction would have made it less wrong.
4. Repeat, billions of times.

No single step contains any insight. What emerges after enough repetitions is a function whose numbers happen to encode a great deal of structure about the data it saw. Calling it learning is convenient shorthand, not a claim about thinking.

## The one distinction worth carrying around

Almost every AI system in the world today is **narrow AI**: capable inside a defined domain, useless outside it. A model that writes fluent prose cannot drive. A model that plays Go at superhuman level cannot play draughts without being retrained from scratch.

<figure class="chart">
  <img src="/img/illustrations/charts/narrow-vs-general.svg" alt="Diagram showing three tasks a narrow AI can each do well, and a fourth line, doing all three after learning only one, which would require general AI" width="680" height="274" loading="lazy" />
  <figcaption>The first three lines are ordinary products you can buy today. The fourth is the research problem, and nothing on the market is close to it.</figcaption>
</figure>

**Artificial general intelligence**, or AGI, describes a system that could carry competence across arbitrary domains the way a person does. It does not exist. Researchers disagree sharply about whether current methods lead there at all. When you see a confident prediction of an arrival date, notice that the confidence cannot be coming from a measurement, because nobody has agreed on how you would test for it. [What AGI is, and why the definition keeps moving](/articles/what-is-agi/) covers that argument.

> The gap between "performs impressively on a task" and "understands the task" is where most public confusion about AI lives. A system can do the first without the second, and today's systems routinely do.

Side by side, the two terms stop blurring together.

| | Narrow AI | Artificial general intelligence |
| --- | --- | --- |
| Where it works | One defined domain, such as translation or image recognition | Any domain, in principle, the way a person adapts |
| Does it exist today | Yes, this is what every deployed AI system is | No, it remains a research goal |
| Outside its domain | Fails, or must be retrained from scratch | Would carry over what it already knows |
| How it is measured | Benchmarks specific to the task | No agreed test exists |

## Why now, and not in 1985

Three things changed, none of them a single breakthrough.

- **Data.** Digitised text, images and video reached a scale that made statistical pattern finding viable.
- **Compute.** Graphics processors, built for rendering games, turned out to suit the matrix arithmetic that training needs, and got dramatically cheaper per operation.
- **Architecture.** The transformer, published in 2017, made it practical to train very large models on sequences. Nearly every well-known language model since descends from it.

The result is that capability now scales fairly predictably with resources invested. That is unusual in research, and it is why the field moves in visible jumps rather than gradual increments. It is also why the money arrived: according to [Stanford's 2026 AI Index](https://hai.stanford.edu/ai-index/2026-ai-index-report), global private investment in AI reached $344.66 billion in 2025, more than double the year before.

Whether that spending produces a return is a separate question, and [the 2026 AI Index numbers](/news/ai-index-2026-what-the-numbers-say/) treat it at length.

## Three things to carry into any conversation about AI

**Fluency is not accuracy.** A system producing confident, well-formed text is optimising for plausibility. Plausible and true are different targets, and only one of them is being aimed at.

**Training data shapes behaviour.** Bias in what a system saw shows up in what it produces. That makes it a data problem before it is an algorithm problem.

**Benchmarks are narrow.** A model scoring well on a test tells you it does well on that test. Anything beyond that has to be demonstrated separately, which is what [how AI models are evaluated](/articles/how-ai-models-are-evaluated/) is about.

---

If a term here was new, that is the point of starting here. The next step is either [how machine learning works](/articles/what-is-machine-learning/) if you want the mechanism, or the [practical guides](/use-ai/) if you would rather start using it and come back for the theory later.
