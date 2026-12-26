---
layout: ../../layouts/Article.astro
title: "How AI Agents Work: Planning, Tools and the Agent Loop"
short: "How AI agents work"
description: "An agent is a language model wrapped in a loop with tools and memory. Here is the loop underneath every agent product, and where it reliably breaks."
cluster: "Deep Dives"
topic: "Deeper"
date: "2026-08-06"
readingTime: "9 min read"
image: "/img/illustrations/articles/how-ai-agents-work-mechanical-bird.webp"
keyword: "how do AI agents work"
keywords: "AI agent loop, tool use, agent planning, agent memory, autonomous agents"
takeaways:
  - "An agent is a language model wrapped in a loop with tools, memory and a way to act, not a fundamentally different kind of model."
  - "The core loop is always the same: observe the current state, decide the next step, act with a tool, then feed the result back in and repeat."
  - "Because each step is only partially reliable, errors compound over long chains: at 95% reliability per step, a twenty-step task succeeds only about a third of the time."
  - "The model has no built-in sense of which actions are reversible, so that distinction has to be enforced by the surrounding system, not assumed from the model's behaviour."
  - "Agent products differ far more in their scaffolding, meaning tool access, error handling, approval steps and step limits, than in which underlying model they call."
faq:
  - q: "What is an AI agent, in plain terms?"
    a: "An AI agent is a language model placed inside a loop that lets it use tools, observe the results, and try again. On its own a model just turns text into text and stops. An agent adds the machinery around that: a way to call a search or a database, a way to read the result back, and a way to decide whether the goal is done or another step is needed."
  - q: "How is an AI agent different from a chatbot?"
    a: "A basic chatbot produces one reply per turn and cannot check its own work or take an action outside the conversation. An agent can call tools such as a search, a file read or an API request, look at the result, and decide what to do next, repeating that cycle until it declares the task finished or hits a limit. The underlying language model can be the same in both cases, the difference is the loop and the tools wrapped around it."
  - q: "Why do AI agents fail on long tasks?"
    a: "Mainly because errors compound. If each step in a chain succeeds only 95% of the time, a task with twenty dependent steps succeeds a little over a third of the time, purely from multiplying reliabilities together. Long runs also fill the context window, so earlier steps get summarised or dropped and the agent loses track of what it already tried."
  - q: "How does an AI agent remember things across a conversation?"
    a: "It does not have memory in the way a person does. Because the context window is finite and each call to the model starts fresh, anything that needs to persist has to be stored outside the model and fed back in, usually as a summary of the conversation so far or as facts retrieved from a database when they become relevant. Without that external system, the agent forgets everything once the context window is gone."
  - q: "What questions should I ask before trusting an agent product?"
    a: "Ask what tools it can actually call, since that defines the blast radius of what it can affect. Ask what happens when a step fails, whether it retries, escalates to a human, or carries on regardless, and whether there is a hard step limit, since an agent without one is effectively an open-ended bill. Also ask where human approval sits, particularly for any action that cannot be undone."
---

A language model on its own is a text function. You give it text, it gives you text back, and then it is finished. It cannot check anything, act on anything, or try again.

An agent is what you get when you wrap that function in a loop and give it things to do. The model is still the engine. The agent is the machinery around it.

## The loop underneath every agent

Strip away the branding and essentially all agents run the same cycle:

1. **Observe.** Assemble the current state into text: the goal, what has happened so far, what tools are available.
2. **Decide.** The model produces the next step, either a final answer or a request to use a tool.
3. **Act.** The system executes the requested tool call: a search, a file read, a database query, an API request.
4. **Feed back.** The result is appended to the context and the cycle repeats.

The loop ends when the model declares it is done, or when a limit is hit. That is the whole architecture. Everything else is refinement.

## The four things an agent adds

**Tool use.** The model is told which functions exist and what arguments they take. When it wants one, it emits a structured call, the system runs it, and the result comes back as text. The model never executes anything itself, which matters for reasoning about security: your code decides what is actually permitted.

**Planning.** Given a goal, the model breaks it into steps before acting. This is not a separate planning algorithm. It is the model writing a plan in text, which subsequent turns can then read.

**Memory.** The context window is finite and each call starts fresh, so anything to be remembered must be stored outside and re-injected. In practice this means a summary of the conversation so far, plus retrieval from a database of past facts when relevant.

**Iteration.** Because the loop repeats, a failed step produces an error message the model can read and respond to. This is where agents genuinely outperform a single call: they can notice something did not work.

## Why they fail

Being honest about the failure modes is more useful than listing the capabilities.

**Errors compound.** If each step is 95% reliable, a twenty-step task succeeds about a third of the time. Long autonomous chains are fragile for reasons that are simply arithmetic.

**Loops.** An agent that cannot solve a problem will often try the same approach repeatedly. Without a step limit it will keep going, and each iteration costs money.

**No sense of consequence.** The model treats "read a file" and "delete a file" as equivalent kinds of action. Any distinction between reversible and irreversible has to be enforced by the surrounding system, not hoped for from the model.

**Context exhaustion.** Long runs fill the context window. Once earlier steps are truncated or summarised away, the agent loses track of what it already tried.

> The reliable pattern today is a narrow agent with a small tool set, a hard step limit, and a human approving anything irreversible. Broad autonomy over open-ended goals remains unreliable, and the failure is usually the loop rather than the model.

Set against a mitigation, each failure mode looks less mysterious and more like an engineering problem with a known answer.

| Failure mode | What causes it | How to reduce it |
|---|---|---|
| Compounding errors | Each step is only partially reliable, so reliability falls fast over many steps | Keep chains short and add checkpoints where a human reviews progress |
| Repetition loops | Nothing forces the model to change strategy after a failed attempt | Set a hard step limit and detect when recent steps look identical |
| No sense of consequence | Reversible and irreversible actions look the same to the model | Require approval before any irreversible tool call |
| Context exhaustion | Long runs fill the context window, so early steps get summarised or dropped | Summarise deliberately and re-inject the goal periodically |

## What to ask about any agent product

- **What tools can it actually call?** This defines the blast radius.
- **What happens when a step fails?** Retry, escalate, or plough on regardless.
- **Where does approval sit?** Which actions need a human, and which do not.
- **How is memory handled?** Summarised, retrieved, or simply dropped.
- **What is the step limit?** An agent without one is an open-ended bill.

---

The interesting engineering in agents is not the model. It is the scaffolding: what tools exist, how errors surface, where the limits sit, and who approves what. [Products](/best/no-code-ai-agent-builders/) differ far more in that scaffolding than in which model they call.
