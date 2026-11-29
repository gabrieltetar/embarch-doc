# processes: plans and reasoning

**Status:** draft, 2026-11-29.

**The bench box runs two kinds of work.** A **plan** is work that runs without the model: build this commit, flash it, run this test plan, capture these streams, compute these measurements. **Reasoning** is work that needs the model: choose what to run, write a plan, read a failure, decide what to try next. A conventional computer does not tell them apart; on a box whose model is in the cloud, the difference decides what still works when the network drops.

## Decided

- **The model is in the cloud** (owner, [round 1](../01-interview.md#round-1-method-scope-layout-model)).
- **Plans run, reasoning waits** ([round 5](../01-interview.md#round-5-the-box-on-its-own)): tests that are already planned keep running, because they need no model; results queue; the agent resumes when the network returns. **The OS separates running a plan from reasoning about it.**
- **The box builds from a commit** ([round 4](../01-interview.md#round-4-the-fork)), so a build is a plan step.

## Bench box

**What a plan is** (recommended): a file, written by the agent or the person, that names a commit, the steps to run and what to record, and that **runs to the end without calling the model**. The suite already has this shape: a Study or a Test is a file a person can read before it runs, executed by versioned code rather than by the agent, and **the agent is outside the evidence chain** ([hil/09](../../hil/09-trust-model.md#the-claim)). EmbArchOS would make that shape the OS's own: plans are what the box executes, reasoning is what writes and reads them.

**Two kinds of execution, side by side:**

| | Plan | Reasoning |
|---|---|---|
| Needs the model | No | Yes |
| Needs the internet | Only to fetch the commit, if not already on the box | Yes |
| Produces | Results and evidence | Plans, choices, prose labelled as the agent's |
| Can touch hardware | Yes, under the lease ([03-resources.md](03-resources.md)) | Only by running a plan, or a single live action (inference) |
| On network loss | Keeps running | Pauses |

**What queues while the box is offline** (recommended, to be cut): finished results waiting for the agent to read them; results waiting to leave the box; questions a plan raised that need reasoning; messages for the engineer; new work submitted over the LAN, which can still reach the box when only the internet is down ([network/04-model-link.md](../network/04-model-link.md)).

**A plan meets a decision it cannot make** (recommended options): it stops at a declared safe state and queues the question; or it takes a default the plan declared in advance; or it skips to the next independent step. Which one is a property of the plan, chosen when it is written.

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the workstation is where most reasoning that writes a plan would start, so it hands the box plans, not instructions ([workstation/02-handing-work-to-the-box.md](../workstation/02-handing-work-to-the-box.md)).

## Ideas

- **Plans by default** (recommended): the box agent turns as much of a task as it can into a plan before running anything, so most of the work survives an outage and costs no tokens while it runs.
- **Overnight plans** (inference): the engineer's agent hands the box a night of plans; the box agent reads the results in the morning in one pass.
- **A plan cannot call the model, by construction** (recommended): the plan runner has no route to the model, so "needs no model" is enforced, not hoped for.
- **Reasoning budget per result**: the box agent reads a plan's summary first and the raw data only on request ([shell/02-context-shaping.md](../shell/02-context-shaping.md)).
- **Replay**: a plan plus its commit and its bench is enough to run it again later and compare.

## Open

1. Whether a plan is the suite's Study and Test files as they are, or a wider format that also covers builds and flashing.
2. What a plan may do that a Study or a Test cannot today: build, roll back, wait for a person.
3. How long results queue before the box stops accepting more plans.
4. Whether reasoning that needs no hardware may run on the workstation's agent while the box is offline.
5. Who may write a plan: the box agent, the engineer's agent, the person; and whether each needs approval before it runs.
6. Whether a live action, a single hardware call outside any plan, exists on the box at all.
