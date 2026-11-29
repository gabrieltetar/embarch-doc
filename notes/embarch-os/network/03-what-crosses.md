# network: what crosses the pipeline

**Status:** draft, 2026-11-29.

**Open by the owner's call**: "later on we'll have a better idea of what to pick here" ([round 4](../01-interview.md#round-4-the-fork)). This note lays out the three candidates evenly, so a later round has them side by side.

## Decided

- **Two signed logs, replicated, reached through a tunnel and a task route** (owner, 2026-11-29, [network/crosses](crosses/card.md)): each side appends signed, hash-named objects and copies the other's log whenever it can reach it; nothing crosses as a request, **except one live window** that opens `embarch-ui` to one paired device under a signed, expiring grant. The first box runs a WireGuard tunnel and the task runner's route, writing the same signed objects from the start. In round 4 the question was left open ([round 4](../01-interview.md#round-4-the-fork)).
- **The suite runs unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)). Whichever option is picked, Core's HTTP API with its bearer token keeps working as it does today. The pipeline is the transport underneath it, or beside it, not a replacement for it.
- **Permissions follow consequences** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)). What crosses decides how much of that the box can see.

## The three options

### A. Intents and evidence

**Recommended in round 4, not taken.** Typed requests such as "run this test plan at this commit", plus approvals, artifacts and signed results. **No remote shell.**

- **For**: each request names its consequence, so the permission model can classify it before it runs ([../permissions/01-consequences.md](../permissions/01-consequences.md)). The smallest attack surface. A request is shaped like a tool call, which is what an LLM agent produces anyway. Results come back as evidence ([../filesystem/03-evidence.md](../filesystem/03-evidence.md)).
- **Against**: anything not modelled needs a new request type first. When the box itself breaks, there is no shell to look through.

### B. A shell plus a tunnel

An SSH-style shell for the engineer, plus a tunnel for Core's HTTP API.

- **For**: anything can be done remotely. Familiar to every engineer. The box is easy to debug.
- **Against**: **a shell is everything**, so the consequence model cannot see what a command will do. The disposable box makes software mistakes cheap, but a hardware or publish act typed into a shell goes around the approvals unless Core or the OS catches it underneath (inference).

### C. The suite's HTTP alone

An encrypted tunnel for Core's existing HTTP API, and nothing else.

- **For**: the least new. Core's lease, its two token scopes and its routes keep working ([embarch-token.md](../../../embarch-token.md) §1). It removes today's cleartext token on any non-loopback hop.
- **Against**: the box's own agent and its tasks get no channel. Only what Core exposes crosses, so "the engineer's agent hands the box's agent a task" ([../17-idea-agent-to-agent.md](../17-idea-agent-to-agent.md)) has nowhere to go.

## Combinations

- **A, plus an emergency shell that needs presence at the bench** ([../ui/02-box-face.md](../ui/02-box-face.md)) (inference).
- **C first, A later**: tunnel the suite on day one, and add typed intents as the box agent's work grows (inference). This is the shortest path to a working box.
- **A for agents, B for the person**: agents never get a shell, the person always can (inference).

## What would decide it

- What the workstation's agent needs to hand the box ([../workstation/02-handing-work-to-the-box.md](../workstation/02-handing-work-to-the-box.md)).
- How an approval travels back to the person ([../permissions/03-approvals.md](../permissions/03-approvals.md)).
- Whether the agent's view is one self-describing state ([../19-idea-self-describing-state.md](../19-idea-self-describing-state.md)); if it is, the pipeline could carry that state's change feed as well.

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). Whichever option wins, the workstation's side is a client of it.

## Open

1. Carded → [network/crosses](crosses/card.md): A, B, C, or a combination.
2. If A: who defines the request types, and whether they are Core's routes renamed or a new vocabulary.
3. If B: what stops a shell from reaching the hardware without an approval.
4. If C: where the box agent's tasks and reports travel.
5. Whether the pipeline carries large artifacts (images, captures) or points at them.
6. Whether a request may be queued while the box is busy or offline, and who sees the queue.
