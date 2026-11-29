# shell: the agent's view of the OS

**Status:** draft, 2026-11-29.

How the box's agent learns what is attached, what is running and what changed. **This is open**: the owner kept it open in round 3, and the three options below are laid out side by side for a later round to settle.

## Decided

- **The OS composes the agent's opening context** (owner, 2026-11-29, [shell/view](view/card.md)): a budget-sized digest of what changed, each value's age and the acts open now, kept in the task's log, first built as one digest tool over the logs Core already writes. In round 3 the view was left open, and one self-describing state with a change feed was recommended and not taken ([01-interview](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The OS is LLM-native** (round 1): the agent is the main user, so the view is designed for the agent first.
- **The model is in the cloud** (round 1): every token of state the agent reads travels to the model and is paid for.
- **The suite runs unchanged** (round 2): Core and embarch-api keep their own surfaces. Whatever view the OS adds sits beside them, not in place of them.
- **The box has its own agent, and plans keep running while reasoning waits** (rounds 4 and 5): the agent often returns to a box that changed without it.

## The three options

| | **A. One self-describing state** | **B. Everything is a file** | **C. Tools only** |
|---|---|---|---|
| What it is | One live, structured model of the OS (hardware, tasks, files, budgets) that the agent queries by path, or subscribes to as a feed of what changed since its last turn | All state appears as small text files under one folder (`/state/probes/<serial>/chip`, `/state/tasks/<id>/status`), read with ordinary commands, in the style of the Plan 9 OS | The OS exposes MCP tools and nothing else, so state is whatever a tool returns, as embarch-api does today |
| What the agent gains | One call at the start of a turn returns everything relevant. A change feed makes "what happened while I was away" a single read | No new protocol to learn. LLMs are trained on shells and files (inference), so `cat` and `grep` work on the first try | It already exists and is typed; each tool can carry its own permission |
| What it costs | A new protocol the model has never seen, taught in every session's prompt at a token cost. It becomes a second description of hardware state beside Core's `GET /status` | Many small reads to see the whole. Change detection needs polling or a watch. A write such as `echo reset > ...` blurs the line between a free act and a consequence | State is scattered across tools with no change feed, so the agent asks again to find out what moved |

## Bench box

The box agent mostly works unattended, and **starts most turns after something ran without it**: a planned test finished, a probe dropped, the network came back (round 5). That makes **"what changed since my last turn" the most valuable read on the box** (inference), whichever option carries it.

Core already returns much of the hardware half in one call: `GET /status` reports the probes, the live lease, the last images flashed and any study in flight ([embarch-core hardware routes](../../../embarch-core/interfaces/hardware.md)). Any option can take that as its hardware section instead of probing devices itself (recommended).

## Workstation

Not designed yet: the box comes first (owner, round 4). The workstation agent sees the box through the [remote pipeline](../network/README.md), so its view of the box is a subset of the box's own view, filtered by what the pipeline carries ([network/03-what-crosses.md](../network/03-what-crosses.md), open).

## Ideas

- **A and B combined** (inference): the state is one schema, served as files for reading, with the change feed as one file the agent tails. The agent keeps its shell habits while the OS keeps one model.
- **The view states its own age** (recommended): every answer carries the time it was true. A probe list from before an unplug is wrong, and silently wrong is worse.
- **The view includes the agent's own budget** (inference): tokens left, context used and bench time left, so the agent can see what it is about to run out of ([processes/03-resources.md](../processes/03-resources.md)).
- **A first-turn digest** (recommended): when a session starts, the OS hands the agent a one-screen summary before the agent asks for anything, in the way a person glances at a desk before sitting down.

## Open

1. Carded → [shell/view](view/card.md): Which option: A, B, C or a combination.
2. Whose view it is: the OS's own model, or Core's `GET /status` extended. The second keeps one source of hardware truth but changes the suite, which round 2 said runs unchanged.
3. How the agent learns the view, and what that costs per session in prompt tokens.
4. Whether writes go through the same view (a file write that flashes) or only through tools. The [consequence model](../permissions/01-consequences.md) gets harder to enforce when a write can be a consequence.
5. How the view behaves when the box's agent and the workstation's agent both read it.
6. Who owns the schema, and how it is versioned when the suite changes underneath it.
7. Whether the change feed is kept as part of the agent's memory ([filesystem/02-memory.md](../filesystem/02-memory.md)) or thrown away once read.
