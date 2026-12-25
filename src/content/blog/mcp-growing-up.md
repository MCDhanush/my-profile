---
title: MCP Is Growing Up — From Demo Trick to Real Infrastructure
date: 2026-03-05
tags: [mcp, ai-agents, architecture]
excerpt: MCP stopped being a neat demo and started being infrastructure — which means auth, transports, and tool bloat are now real engineering problems.
---

When MCP (Model Context Protocol) first showed up, it felt like a neat trick: give an
agent a standard way to call external tools instead of writing a bespoke function schema
for every provider. A year on, it's not a trick anymore — it's infrastructure, and
infrastructure has infrastructure problems.

Building AI agent nodes for a workflow platform, this is where it's actually bitten me.

## Local vs. remote MCP servers are different beasts

A local (stdio) MCP server is simple: spawn a process, talk over stdin/stdout, done. No
auth story needed because it's running on the same machine as the client.

A remote MCP server (HTTP/SSE) is a different animal. Now you need:

- **Auth** — OAuth flows, token refresh, scoping which tools a given client can call
- **Session handling** — reconnects, idempotency, and what happens to in-flight tool
  calls when a connection drops mid-workflow
- **Multi-tenancy** — if your workflow platform serves multiple customers, "which MCP
  server, with which credentials" becomes a real routing problem, not an afterthought

If you're designing an agent node that can point at *either* kind of MCP server, you end
up building two transport adapters behind one interface — and the remote one is where
most of the real engineering lives.

## Tool bloat is a context problem, not a UX problem

The more MCP tools you wire into an agent, the more tool definitions get stuffed into the
system prompt — and that's context the model isn't spending on actually reasoning about
the task. I've seen agent nodes with a dozen tools attached start making worse decisions,
not because the model got dumber, but because it's now choosing between twelve
similarly-named `search_*` functions.

Two patterns that help:

1. **Tool filtering per node** — only expose the subset of tools relevant to *this* step
   of the workflow, not every tool the integration has ever registered.
2. **On-demand tool discovery** — let the agent ask "what tools are available for X"
   instead of loading every tool definition up front. More round trips, but a much
   leaner prompt.

## Session state is the unglamorous part that actually matters

Long-running agent workflows don't get to assume a clean request/response cycle. A tool
call can be in flight when a workflow pauses, retries, or a user navigates away. Designing
for "what does this agent node do if the MCP session drops halfway through a tool call" is
unglamorous, but it's the difference between a demo and something you can put in front of
customers.

MCP solved a real problem — standardizing tool access. The next problems (auth, transport
choice, context budget, session durability) are the ones that decide whether it holds up
in production.
