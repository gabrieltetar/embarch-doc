# workstation: its role

**Status:** draft, 2026-11-29.

What the workstation is for once a bench box exists. **Not designed yet: the box comes first** (owner, [round 4](../01-interview.md#round-4-the-fork)). This note records what is decided and lists ideas for the round that takes it up.

## Decided

- **One OS, two roles.** The workstation is the normal computer the engineer develops on; the bench box runs tests and owns the probes; the remote pipeline joins them ([round 4](../01-interview.md#round-4-the-fork), [11-idea-one-os-two-roles.md](../11-idea-one-os-two-roles.md)).
- **The engineer's agent hands the box's agent work** ([round 4](../01-interview.md#round-4-the-fork), [17-idea-agent-to-agent.md](../17-idea-agent-to-agent.md)).
- **The model is in the cloud** for both roles ([round 1](../01-interview.md#round-1-method-scope-layout-model)).
- **The suite runs unchanged** on EmbArchOS ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)).

## What stays and what moves

Recommended:

| Stays on the workstation | Moves to the bench box |
|---|---|
| The working tree the engineer edits | The checkout at a commit that gets tested |
| The engineer's editor and agent | The box's own agent |
| Exploratory builds while coding | The build that a result is traced to |
| Reading reports and evidence | Flashing, resetting, capturing, running plans |
| The engineer's identity and approvals | The bench lease and the bench record |

**The rule underneath**: anything a result must be traced to happens on the box; anything that is the engineer thinking happens on the workstation.

## How it differs from the box

Inference, from the decisions:

- **It is not disposable in the same way.** The engineer's uncommitted work lives here, so "roll back to a snapshot" would lose it. The consequence model ([permissions/01-consequences.md](../permissions/01-consequences.md)) needs a second answer for this role.
- **It has a person at a screen**, so the human surface can be richer than the box's ([ui/01-human-surface.md](../ui/01-human-surface.md)).
- **It may not be a small computer** at all: a laptop or a desktop the engineer already owns.

## Ideas

- **The workstation is not an EmbArchOS machine at first**: any computer with the suite's client side and a pipeline client can hand the box work. EmbArchOS on the workstation comes later, if at all (recommended for the first proof, [bench-box/04-minimum-box.md](../bench-box/04-minimum-box.md)).
- **One workstation, several boxes**: the engineer hands work to whichever bench has the right DUT (inference: outside the owner's-bench-first boundary until the owner widens it).
- **The workstation's agent never touches hardware directly**, only through the box; every hardware act then has one home (recommended).
- **A laptop away from the bench** is a workstation too, over the internet half of the pipeline (inference: depends on the pipeline's internet design).

## Open

1. Whether the workstation runs EmbArchOS at all, or only a pipeline client on its existing OS.
2. What "disposable" means on a machine that holds uncommitted work.
3. Whether the workstation keeps a local bench for quick checks, or every hardware act goes through a box.
4. Whether the workstation's agent and the box's agent are the same kind of agent with different permissions, or different kinds.
5. When the workstation round happens: after the box's first proof, or alongside it.
