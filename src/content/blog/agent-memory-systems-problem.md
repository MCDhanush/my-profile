---
title: Agent Memory Is a Systems Problem, Not a Prompt Problem
date: 2026-03-18
tags: [ai-agents, memory, rag]
excerpt: Dumping the whole transcript into context doesn't scale. Real agent memory needs write policies, eviction, and more than one tier.
---

The first version of "agent memory" most of us build is: keep appending to the context
window, and when it gets full, summarize and keep going. It works, right up until it
doesn't — and the failure mode is subtle. The agent starts forgetting things that
mattered and remembering things that didn't, because a single undifferentiated memory
store has no way to tell the difference.

Working on agent memory for a workflow platform pushed me toward treating memory as a
systems design problem with actual tiers, not one prompt trick.

## Three kinds of memory, three different jobs

- **Working memory** — what's relevant *right now*, for this run. Cheap to write,
  cheap to throw away.
- **Episodic memory** — what happened in past runs of this workflow. Useful for
  "last time this agent did X, here's what it decided."
- **Long-term / semantic memory** — durable facts and preferences that should persist
  across runs and workflows, not tied to any single episode.

Treating these as one blob (usually a single vector store) means you retrieve based on
embedding similarity alone — which optimizes for "sounds related" over "is actually
useful right now." Recency and importance get lost.

## Write policy matters as much as retrieval

A lot of memory designs obsess over retrieval (which vector DB, which embedding model)
and under-invest in **what gets written in the first place**. A few things that helped:

- Writing structured summaries after each agent turn instead of raw transcript dumps —
  cheaper to store, cheaper to retrieve, and forces you to decide what's actually worth
  remembering.
- Scoring memories for importance at write-time, not just relevance at read-time, so
  eviction has a signal to work with besides "oldest first."
- Separating memory *writes* triggered by the agent itself from memory writes the
  platform injects (e.g., workflow metadata) — mixing the two makes debugging "why did
  the agent do that" much harder.

## Two contrasting approaches worth knowing

If you're designing this yourself, it's worth looking at how others have split the
problem:

- **Letta (formerly MemGPT)** — the agent manages its own memory, editing a limited
  "core" context and paging older material out to an archival store it can query. Memory
  management becomes part of the agent's own reasoning loop.
- **Mem0** — memory as an external service the agent calls into, closer to how you'd
  treat a database: write, retrieve, update, with the memory layer making its own
  decisions about consolidation and relevance.

Neither is strictly better — Letta's approach gives the agent more control at the cost of
burning its own reasoning budget on memory management; a service-based approach keeps the
agent's prompt lean but means the memory layer needs to be good enough to not need the
agent's judgment in the loop.

Agent memory isn't a RAG problem with extra steps. It's closer to cache design: what do
you keep hot, what do you evict, and what's the cost of getting either one wrong.
