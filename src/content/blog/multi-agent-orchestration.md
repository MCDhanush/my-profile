---
title: Multi-Agent Orchestration — The Manager/Worker Pattern, and Where It Backfires
date: 2026-04-01
tags: [ai-agents, workflows, orchestration]
excerpt: Fanning a task out to multiple agents feels like progress, but it's often slower and more expensive than one well-prompted agent — here's when it actually pays off.
---

Anthropic's writeup on their internal multi-agent research system popularized a pattern
that's now showing up everywhere: a lead agent plans, then spawns parallel subagents to
do independent pieces of work, then aggregates the results. It's become the default
mental model for coding agents and workflow platforms alike — including the agent node
system I work on.

It's also easy to reach for when it's the wrong tool, so it's worth being precise about
when it actually helps.

## When fan-out actually pays off

Orchestration wins when the subtasks are genuinely **independent and parallelizable** —
research across unrelated sources, validating a change from several unrelated angles,
processing a batch of items that don't depend on each other. The wall-clock win comes
from running those in parallel; the quality win comes from each subagent having a
narrower, less-polluted context than one agent trying to do everything at once.

## Where it backfires

- **Coordination overhead exceeds the work itself.** If subtask A needs to know what
  subtask B found before it can proceed, you don't have parallel work — you have a
  pipeline wearing a parallel costume, and you've paid for N agents' worth of tokens to
  get sequential results.
- **Token cost compounds fast.** Every subagent re-pays the fixed cost of a system
  prompt, tool definitions, and context setup. For simple tasks, one well-prompted agent
  is both cheaper and faster than spinning up three to "divide and conquer."
- **Failure propagation gets murky.** What does the manager agent do when one subagent
  hallucinates a tool call or returns something half-wrong? Naive aggregation (just
  concatenate the results) silently ships the bad output; you need the supervisor to
  actually validate before merging.

## Three ways to pass state between agent nodes

This is the part that matters most if you're building a visual workflow engine rather
than a one-off script:

1. **Synchronous handoff** — node A's output becomes node B's input directly. Simple,
   easy to trace, but tightly coupled — B can't start until A finishes.
2. **Shared blackboard / memory** — nodes read and write to a common store instead of
   passing data directly. Looser coupling, but now you need write ordering and conflict
   resolution.
3. **Event-driven message passing** — nodes react to events rather than being explicitly
   wired together (this is closer to how NATS-backed workflow services end up behaving
   in practice). Most flexible, hardest to debug when something goes missing.

None of these are "correct" in isolation — they're a tradeoff between coupling and
debuggability, and most real workflow platforms end up using more than one, depending on
whether two nodes are a tight pipeline step or a loosely-coupled background process.

The honest takeaway: multi-agent orchestration is a tool for parallelizable work, not a
default architecture. The lead-agent-plus-subagents pattern is powerful exactly because
it's selective about when it spawns — not because spawning agents is inherently better
than one agent doing the job.
