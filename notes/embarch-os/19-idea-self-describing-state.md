# Idea: self-describing state

**Status:** draft, 2026-11-29.

**Kept open by the owner**: how the agent sees the OS's state was left undecided in round 3 ([01-interview.md](01-interview.md#round-3-human-view-agent-view-trust-audience)). This is the option recommended there. **Every claim below is recommended or inference.**

## The idea

The OS keeps one live, structured model of itself: the hardware attached, the tasks running, the commit the workspace is at, the budgets, the bench. The agent queries it, or subscribes to a feed of **what changed since its last turn**. Each entry says what it is and which act changes it.

## Why it is new

On a conventional computer the agent finds state by running commands and reading output shaped for a screen: `ps`, `ls /dev`, logs, each costing tokens. Nothing tells it what changed while it was thinking. A probe unplugged mid-task is discovered when a flash fails, not when the probe disappears.

## How it could work

**The three options from round 3:**

1. **Self-describing state with a change feed** (recommended).
2. **Everything is a file**: in the style of the Plan 9 operating system, every piece of state is a small text file the agent reads with ordinary tools. Familiar to an LLM, with no new protocol.
3. **Tools only**: the OS exposes MCP tools and nothing else, the closest to today.

**A blend.** Option 1's model, exposed as files in the manner of option 2, so that the agent can read it with tools it already knows (inference).

**Sources the suite already has:**

- **Hardware topology**: what is physically wired to what, which `embarch-topology` already describes ([embarch-topology/spec.md](../../embarch-topology/spec.md)).
- **Core's own state**, which the API already reports (its `core_state` tool).
- **The DUT's last-known firmware**: the commit and image last flashed, from the build records ([16](16-idea-builds-from-a-commit.md)).

**The feed.** Bounded and summary-first: "probe 2 unplugged, task 4 finished red, workspace moved to commit X", with the detail on request ([shell/02-context-shaping.md](shell/02-context-shaping.md)).

## Where it lands

[shell/01-agent-view.md](shell/01-agent-view.md), [shell/02-context-shaping.md](shell/02-context-shaping.md), [drivers/01-hardware-access.md](drivers/01-hardware-access.md), [ui/01-human-surface.md](ui/01-human-surface.md).

## Risks

- **A second source of truth** that drifts from the real state.
- **A stale answer, given with confidence.** The model says a probe is attached when it no longer is.
- **The feed's volume**: a busy bench changes faster than an agent can read.

## Open

1. Which option (round 3, open).
2. Pull, push, or both.
3. Who owns the model: the OS, or Core for everything on the bench.
4. Whether the person sees the same model in [ui/](ui/README.md).
5. Whether the DUT's own state is in it (recommended: yes).
6. How the model shows that a value is stale.
