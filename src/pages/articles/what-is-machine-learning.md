---
layout: ../../layouts/Article.astro
title: "What Is Machine Learning? Training, Inference and Generalisation"
short: "What is machine learning"
description: "Machine learning replaces hand-written rules with examples. Here is the same feature built both ways, what training actually does, and the one mistake that ruins a model."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-07-31"
updated: "2026-08-09"
readingTime: "9 min read"
image: "/img/illustrations/articles/what-is-machine-learning-sorting-pears.webp"
keyword: "what is machine learning"
keywords: "machine learning explained, supervised learning, training vs inference, overfitting, generalisation"
takeaways:
  - "Machine learning replaces hand-written rules with examples, letting the system work out the pattern rather than a person stating it."
  - "Training adjusts a model's internal numbers, while inference is using the finished, frozen model, and a deployed model does not learn from being used."
  - "Supervised, unsupervised and reinforcement learning are the three main families, distinguished by whether the training data carries correct answers, no labels, or only rewards."
  - "Overfitting happens when a model memorises the quirks of its training data instead of the underlying pattern, so it performs well on old data and badly on new data."
  - "Deep learning removed the need for humans to hand-pick features, because a neural network learns its own from raw input."
faq:
  - q: "What is the difference between training and inference in machine learning?"
    a: "Training is the process of showing a model examples and adjusting its internal numbers so it gets progressively less wrong. Inference is what happens afterwards, when the finished model with frozen numbers is given a new input and produces an output. Training can take hours or months, while inference happens every time you use the model, and neither process teaches the model anything new during the other."
  - q: "What is overfitting in machine learning?"
    a: "Overfitting is when a model learns the specific quirks of its training data rather than the general pattern underneath, so it scores very well on data it has already seen and poorly on new data. It is usually caught by testing the model on data that was deliberately held back from training. The standard defence is splitting data into training, validation and test sets before any training begins."
  - q: "What are the main types of machine learning?"
    a: "Supervised learning uses labelled examples, where each input is paired with the correct output, and is the most widely deployed kind. Unsupervised learning looks for structure in data that has no labels, such as grouping similar customers. Reinforcement learning has no correct answers, only rewards and penalties that an agent learns to maximise over time."
  - q: "Do I need labelled data to train a machine learning model?"
    a: "Supervised learning does need labelled data, and producing those labels is often the most expensive part of a project. Unsupervised learning does not need labels at all, and self-supervised learning gets around the problem by having the data label itself, such as hiding a word in a sentence and asking the model to predict it. That self-labelling trick is what made training on very large amounts of text practical."
  - q: "What is the difference between machine learning and deep learning?"
    a: "Deep learning is a subset of machine learning that uses neural networks with many layers. Classical machine learning relied on humans manually choosing which features of the data to feed the model, a process called feature engineering, which capped how far a system could go. Deep learning removed that ceiling by letting the network learn its own features directly from raw input."
---

Machine learning is the part of artificial intelligence that stopped trying to write the rules down.

The easiest way to see what that means is to build the same thing twice.

<figure class="chart">
  <img src="/img/illustrations/charts/rules-vs-examples.svg" alt="Diagram comparing a hand-written set of if-then fraud rules with a machine learning approach where a pattern is learned from fifty thousand labelled transactions" width="680" height="296" loading="lazy" />
  <figcaption>The same feature, a fraud check, built the old way and the new way. Notice that the second column has no rule in it at all.</figcaption>
</figure>

On the left, a person works out the logic and writes it down. On the right, nobody writes the logic. You supply examples that have already been judged, and an optimisation process searches for a pattern that fits them.

You are not specifying the answer. You are specifying what a good answer looks like, and letting the search find one.

That distinction matters commercially as well as technically. Stanford's [2026 AI Index](https://hai.stanford.edu/ai-index/2026-ai-index-report) reports that 88% of surveyed organisations now use AI in at least one business function, up from 78% a year earlier. Almost all of that is machine learning of the kind described here, not the kind in films.

## Training and inference are two different things

Almost every misunderstanding about machine learning comes from blurring these two words.

**Training** is the expensive phase, and it happens once. The system sees examples, produces outputs, measures how wrong it was, and adjusts its internal numbers to be slightly less wrong. Repeat that millions of times and the numbers settle into a configuration that captures real structure in the data. Training can take hours on a laptop or months across thousands of specialist chips.

**Inference** is everything afterwards. The numbers are frozen. An input goes in, an output comes out, and nothing is learned.

This is why a deployed model does not get smarter from talking to you, and why fixing a mistake usually means retraining rather than correcting it in place. It is also why the two have completely different costs: training is a capital expense, inference is a bill that arrives every month.

## The three families

**Supervised learning** uses labelled examples: inputs paired with correct outputs. Spam detection, medical image classification, price prediction. It works well and it is the most widely deployed kind. Somebody has to produce the labels, though, and that is often the most expensive part of the whole project.

**Unsupervised learning** gets data with no labels and looks for structure: clusters of similar customers, unusual readings in a sensor stream, a simpler summary of something complicated. Useful when you do not know in advance what you are looking for.

**Reinforcement learning** has no correct answers, only outcomes. Something acts, receives a reward or a penalty, and adjusts to earn more reward over time. This is how systems learn to play games, and it is also behind much of the training that turns a raw language model into a usable assistant.

A fourth deserves a mention because it powers the current wave. In **self-supervised learning** the data labels itself. Hide the next word in a sentence and ask the model to predict it, and you have supervised learning without a single human annotator. That trick is what made training on the scale of the whole internet practical.

Set side by side, the three main families differ in one thing above all: what kind of feedback the system gets while it learns.

| Type | What the data looks like | Typical use | What it is learning to do |
| --- | --- | --- | --- |
| Supervised | Inputs paired with correct outputs | Spam detection, price prediction | Match a known answer |
| Unsupervised | No labels at all | Customer segmentation, anomaly detection | Find structure nobody specified |
| Reinforcement | Rewards and penalties, no correct answer given | Game playing, chatbot post-training | Maximise reward over time |

## The one mistake that ruins a model

A model that performs perfectly on the data it trained on may be worthless.

The failure has a name. **Overfitting** is when a model memorises the quirks of its training set instead of the pattern underneath. It scores brilliantly on the exam it studied and badly on a new one.

<figure class="chart">
  <img src="/img/illustrations/charts/overfitting.svg" alt="Three small plots of the same scattered points, fitted with a line that is too simple, one that is about right, and one that wiggles through every point" width="680" height="286" loading="lazy" />
  <figcaption>The third panel is not a better model. It has learned the noise in these particular points, which will not be there next time.</figcaption>
</figure>

The middle panel is what you want, and it is harder to hit than it looks, because the third panel scores better on the data in front of you. That is the trap. A model is not judged by how well it fits what it has seen, but by how well it handles what it has not.

The standard defence is to split your data before you start:

- **Training set**. What the model learns from.
- **Validation set**. Used while developing, to compare approaches and tune settings.
- **Test set**. Locked away and used once, at the end, to get an honest number.

If the test set leaks into training, every number you report becomes meaningless. This happens more often than anyone likes to admit, and it is one reason to treat published benchmark claims carefully. [How AI models are evaluated](/articles/how-ai-models-are-evaluated/) goes further into why those numbers are so slippery.

## Features, and why deep learning changed things

Classical machine learning depended on **feature engineering**: humans deciding which properties of the raw data to feed the model. For house prices you might supply floor area, number of bedrooms, distance to a station. Choosing well was a craft, and it capped how far the system could go.

Deep learning removed that ceiling. A [neural network](/articles/what-are-neural-networks/) with many layers learns its own features from raw input, building steadily more abstract representations as data passes through. Nobody tells an image model to look for edges, then textures, then shapes. That hierarchy appears because it is useful for the task.

## Three questions that cut through most AI claims

1. **What data was it trained on?** Capability and bias both trace back here.
2. **What was it measured on, and was that data genuinely held out?** A number without this context tells you nothing.
3. **How different is the real use from the training data?** Models degrade, sometimes sharply, when conditions shift.

Those three will get you further in a vendor meeting than any amount of vocabulary.

---

Machine learning is the engine underneath nearly every system now described as AI. To see what that engine looks like inside, [neural networks](/articles/what-are-neural-networks/) are the next step. [Large language models](/articles/what-is-a-large-language-model/) are the largest thing anyone has yet built with one.
