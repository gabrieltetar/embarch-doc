# processes: resources

**Status:** draft, 2026-11-29.

**What the box's work runs out of.** A classic scheduler shares CPU and memory. The bench box has those to share, for builds, and three more that a classic OS does not know: **tokens** (what each model call costs), **context** (how much the agent can hold in one session) and **bench time** (who may touch the hardware now). This note lists them; whether the OS schedules them is open.

## Decided

- **The box builds from a commit, and that sizes it at 8–16 GB of RAM** (owner, [round 4](../01-interview.md#round-4-the-fork)).
- **The model is in the cloud** ([round 1](../01-interview.md#round-1-method-scope-layout-model)), so tokens are paid per call to a remote service.
- **Open**: whether tokens, context and bench time are scheduled like CPU and memory. That was the recommended "tasks over sessions" answer in [round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds), which the owner kept open ([18-idea-tokens-are-a-resource.md](../18-idea-tokens-are-a-resource.md)).

## Bench box

| Resource | Who uses it | How it runs out |
|---|---|---|
| **CPU and memory** | Firmware builds, above all; Core, captures, the agent runtime | A build and a capture at once on a small box (inference) |
| **Storage** | Workspaces, build caches, snapshots, captures, evidence | Snapshots and captures grow without bound unless pruned |
| **Tokens** | Reasoning | A spending limit, per task, per day or per account |
| **Context** | One agent session | Long tool output and raw data fill it ([shell/02-context-shaping.md](../shell/02-context-shaping.md)) |
| **Bench time** | Plans and live actions that touch the hardware | One bench, one holder at a time |
| **The network to the model** | Reasoning | Outage; reasoning waits ([02-plans-and-reasoning.md](02-plans-and-reasoning.md)) |

**Bench time already has a mechanism: Core's bench lease** ([embarch-api lease tools](../../../embarch-api/interfaces/tools-lease.md)). A holder takes it with a purpose and a time to live (1 to 14,400 s; 900 s by default from the MCP server, renewed on a timer); it holds both boards; every other session's hardware call is refused, naming the holder, purpose and expiry; and Core releases a lease after 30 minutes with no hardware call. **Inference**: on the box, the lease is already the scheduler for bench time; what EmbArchOS could add is a queue in front of it, so work waits its turn rather than being refused.

**Builds and bench time overlap** (recommended): the box builds the next commit while the current one is on the bench, since a build needs CPU and no bench, and a test run needs the bench and little CPU.

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the workstation has more CPU and its own token spending; whether the two share one budget is a question for [17-idea-agent-to-agent.md](../17-idea-agent-to-agent.md).

## Ideas

- **A budget per task** (recommended): tokens, wall-clock time and bench time, declared when the work is submitted; the OS stops the work, not the agent, when it is spent.
- **Tokens shown like battery** (inference): the person sees, per task, what it has cost and what it is projected to cost.
- **A context meter for the agent** (recommended): the OS tells the agent how much of its context a tool result will take before returning it.
- **Cheaper reasoning first**: the box agent asks a small question with a small result before a large one.
- **A bench-time calendar**: the person reserves the bench for their own hands; the box agent schedules plans around it.

## Open

1. Whether the OS schedules tokens, context and bench time, or only reports them.
2. Who sets a budget, and whether the box agent may raise its own.
3. Whether a queue sits in front of the bench lease, and who orders it.
4. What the box does when a token limit is hit mid-task: pause, roll back, or finish its plans and stop reasoning.
5. How storage is shared between snapshots, captures and evidence, and which is pruned first.
6. Whether the box and the workstation share one token budget.
