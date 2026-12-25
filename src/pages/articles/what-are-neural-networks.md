---
layout: ../../layouts/Article.astro
title: "What Are Neural Networks? Layers, Weights and Learning"
short: "What are neural networks"
description: "Start with one artificial neuron doing three simple things, then stack a few million of them. Here is what a neural network is, how training changes it, and why depth mattered."
cluster: "AI Basics"
topic: "Beginner"
date: "2026-07-27"
updated: "2026-08-09"
readingTime: "10 min read"
image: "/img/illustrations/articles/neural-networks-tree-roots.webp"
keyword: "what are neural networks"
keywords: "neural network explained, deep learning layers, backpropagation, activation function, weights and biases"
takeaways:
  - "A neural network is a large mathematical function built from simple operations, and its behaviour is entirely set by tunable numbers called weights and biases."
  - "Without an activation function, stacking layers would be pointless, because a chain of linear operations collapses into a single linear operation no matter how many layers are added."
  - "Depth lets a network build progressively more abstract representations, such as edges combining into shapes and then into whole objects, without anyone designing that hierarchy by hand."
  - "Backpropagation is the algorithm that works backwards through the network to calculate how much each individual weight contributed to an error, and it is what makes training practical at scale."
  - "The transformer architecture, which lets every position in a sequence attend to every other position, underlies essentially every modern large language model."
faq:
  - q: "How does a neural network actually learn?"
    a: "A neural network learns by repeating a loop: it processes an example, compares its output to the correct answer to get a wrongness score called the loss, then works backwards through the layers using an algorithm called backpropagation to work out how much each weight contributed to that error. Each weight is then nudged slightly in the direction that reduces the error, and this repeats across millions of examples until the numbers settle into a useful configuration."
  - q: "What is the difference between a neural network and a CNN?"
    a: "A convolutional neural network, or CNN, is a specific type of neural network architecture that slides small filters across an image, which builds in the assumption that a pattern means the same thing wherever it appears in the image. A plain feedforward network has no such assumption and passes data straight through. CNNs dominated computer vision for a decade because that assumption suits image data particularly well."
  - q: "What are weights and biases in a neural network?"
    a: "A weight is a number that scales one input to a neuron, and a bias is an extra number added after the weighted inputs are summed. Together they are the only things a neural network actually stores, and training adjusts them repeatedly so the network's output gets closer to correct. Nothing else about the network changes during training."
  - q: "Why do neural networks need so much data?"
    a: "Because the network starts with no useful structure in its weights at all, and every piece of that structure has to be learned gradually from examples through many small adjustments. A person can often learn a new category from a handful of examples by drawing on prior knowledge, but a network typically needs far more, though pretraining on a large general dataset first has softened this considerably. This is one of the clearest practical differences between how people and networks learn."
  - q: "What is the difference between a neural network and a transformer?"
    a: "A transformer is a specific architecture, meaning a specific way of arranging layers within a neural network, so a transformer is a neural network but not every neural network is a transformer. What distinguishes it is that it processes a whole sequence at once and lets every position attend to every other position, rather than processing one step at a time like older recurrent networks did. This architecture is what underlies essentially every modern large language model."
---

The name is unhelpful. A neural network is only loosely inspired by biology, and pushing the brain analogy further than a sentence or two will mislead you.

What it actually is: a large mathematical function, built by stacking very simple operations, whose behaviour is set by numbers that get tuned automatically. Less romantic, considerably more useful.

The simplest way in is to look at one unit doing its entire job.

<figure class="chart">
  <img src="/img/illustrations/charts/neuron.svg" alt="Diagram of a single artificial neuron taking three inputs, multiplying each by a weight, adding them together and passing the total through a threshold to produce one output" width="680" height="268" loading="lazy" />
  <figcaption>Three inputs, three weights, one sum, one decision. That is the whole unit, and a network is millions of them.</figcaption>
</figure>

## One neuron, in full

A single artificial neuron does three things.

1. It receives several numbers as input.
2. It multiplies each by a **weight**, adds them together, and adds one more number called a **bias**.
3. It passes the result through an **activation function** and outputs a single number.

That is it. The weights and the bias are what training adjusts. Everything a network knows is stored in those numbers and nowhere else. There is no separate memory, no rulebook, no list of facts.

The activation function matters more than its plainness suggests. Without it, stacking layers would be pointless, because a chain of linear operations collapses into a single linear operation no matter how many you stack. The activation introduces a bend, and bends are what let a network represent complicated relationships. The common choice, ReLU, is almost comically simple: pass positive numbers through unchanged, turn negative ones into zero.

## Layers, and what depth buys you

Neurons are arranged in layers. Data enters the **input layer**, passes through one or more **hidden layers**, and leaves through the **output layer**. Each layer's outputs are the next layer's inputs.

The useful thing about depth is that representations get progressively more abstract. In an image network, early layers respond to edges and colour gradients. Middle layers combine those into textures and simple shapes. Later layers respond to whole objects.

Nobody designed that hierarchy. It appears because it happens to be an efficient way to solve the task, and that is exactly what separates deep learning from the [classical machine learning](/articles/what-is-machine-learning/) that came before it, where a person chose the features by hand.

"Deep" simply means many layers. Modern networks run to dozens or hundreds.

The words neuron, layer, network and architecture get used almost interchangeably in casual writing, which makes explanations harder to follow than they need to be.

| Term | What it refers to |
| --- | --- |
| Neuron | The smallest unit, taking inputs, applying weights and a bias, then an activation function |
| Layer | A group of neurons that each process the same set of inputs in parallel |
| Network | The full stack of layers, from the input layer to the output layer |
| Architecture | The particular pattern of how the layers are arranged and connected |

## How training actually changes the numbers

Training is a loop, and the four steps are worth knowing because the vocabulary turns up everywhere.

- **Forward pass.** Feed an example through the network and get an output.
- **Loss.** Compare that output with the correct answer using a loss function, which produces one number measuring wrongness.
- **Backpropagation.** Work backwards through the layers, calculating how much each individual weight contributed to that error. This is calculus applied efficiently, and it is the algorithmic insight that makes the whole field practical.
- **Update.** Nudge every weight a small step in the direction that reduces the loss. The size of that step is the **learning rate**, one of the most consequential settings in the process.

Repeat across millions of examples. No single step contains insight. What emerges after enough of them is a function that captures real structure.

> Nothing in a neural network is designed to represent a concept. Concepts, where they appear at all, are a side effect of minimising error at scale.

## Why they only started working recently

The mathematics here is decades old. Backpropagation was well understood in the 1980s. What changed is that the arithmetic became affordable, and then kept becoming more affordable at a rate that is hard to hold in your head.

<figure class="chart">
  <img src="/img/illustrations/charts/ai-compute-growth.svg" alt="Bar chart showing AI compute capacity indexed to 2022, rising from one to over thirty six times by 2025" width="680" height="228" loading="lazy" />
  <figcaption>Compounding is the story. A rate that sounds modest year on year becomes a different world in four.</figcaption>
</figure>

Stanford's [2026 AI Index](https://hai.stanford.edu/ai-index/2026-ai-index-report) reports global AI compute capacity growing 3.3 times a year since 2022, reaching 17.1 million H100 equivalents. The chart above simply compounds that stated rate, so you can see what four years of it looks like.

An idea that does not work at one scale and works at another is not a new idea. It is the same idea, finally affordable.

## The architectures worth knowing by name

The word network hides considerable variety. The arrangement of layers is called the **architecture**, and it is usually chosen to match the shape of the data.

- **Feedforward networks** pass data straight through. The simplest case, still used for tabular data.
- **Convolutional networks**, or CNNs, slide small filters across an image, which builds in the assumption that a pattern means the same thing wherever it appears. They dominated computer vision for a decade.
- **Recurrent networks**, or RNNs, process sequences one step at a time while carrying a hidden state. Largely superseded for language work, though the idea still matters.
- **Transformers** process a whole sequence at once and let every position attend to every other. Introduced in [Attention Is All You Need](https://arxiv.org/abs/1706.03762) in 2017, this is the architecture behind essentially every modern [large language model](/articles/what-is-a-large-language-model/).

## What they are bad at, and why

Being clear about the limits is more useful than listing successes.

**They need a lot of examples.** A person learns a new category from a handful. A network typically needs thousands, though pretraining on a large body of data first has softened this considerably.

**They are hard to interpret.** Working out which of a billion weights produced a decision is genuinely difficult. Interpretability research is active and improving, and "why did it do that?" still often has no clean answer.

**They fail strangely on unfamiliar input.** Small changes a person would not notice can flip a confident prediction. This is not a bug waiting to be patched so much as a property of how the function was fitted, and it is the reason [evaluation](/articles/how-ai-models-are-evaluated/) is harder than it sounds.

---

Neural networks are the substrate. [Machine learning](/articles/what-is-machine-learning/) is the training method. [Large language models](/articles/what-is-a-large-language-model/) are what you get when you build an enormous transformer and feed it most of the written internet.
