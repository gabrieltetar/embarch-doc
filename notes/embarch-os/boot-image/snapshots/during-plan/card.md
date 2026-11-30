# boot-image/snapshots/during-plan: Is rolling back the agent's world a consequence that asks, when a plan is running?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/snapshots/during-plan` |
| State | decided |
| Depends on | `permissions/root`, `boot-image/layers`, `boot-image/snapshots/when`, `boot-image/snapshots/workspace`, `boot-image/snapshots/build-cache` |
| Unblocks | `boot-image/snapshots/notice` |
| Recommended | F |

Whether the agent may roll its world back while a plan is driving the bench. Consequences ask ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)) and plans run without the model ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)); a rollback that deletes the build a plan is about to flash would break the plan ([filesystem/01-workspace.md](../../../filesystem/01-workspace.md#bench-box)). The answer decides whether the agent can recover its own world during a night of plans. The leaf: [README.md](README.md); the Open item it answers: [02-snapshots.md](../../02-snapshots.md#open) item 4.

## The options

The leaf's A, B and C keep their letters; F is the innovative brief's. Left off: the leaf's **D, allowed and recorded** (innovation 2, buildability 4): it breaks a step running in the guest, such as a build; **E, refused while the bench lease is held** (1, 4): it also blocks rollbacks during long Core runs, where the guest does not matter.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Never a consequence** | The plan runs on the host from artifacts outside the guest, so a guest rollback cannot touch it | Already true for steps Core runs: a Test run's go is the person's, Core's executor runs it on the host, and while a run is live Core refuses every hardware call that is not the run's own ([hil/12](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)) | A step that runs in the guest (a build, a flash call from the guest's `embarch-api`) is cut off by the guest's restart | 3 | 4 |
| **B. Deferred** | The rollback waits until the running plan ends | The snapshot service asks the runner whether a guest step is running; nothing breaks | The agent cannot recover its own world for the length of a plan, on a night of plans the night | 1 | 4 |
| **C. A consequence** | The plan is cancelled, Core's safe-off runs, and the rollback asks the person | Nothing runs on a world that changed under it | Treats an act inside the disposable world as one outside it; bench time lost, the DUT's outputs switched off, and an unattended night with a stuck guest becomes a stuck night | 1 | 3 |
| **F. A rollback is a branch switch, so it reaches nothing a plan holds** | Under [layers](../../layers/card.md) F a rollback starts a new leaf on an older node and leaves the current branch in place. Every plan input is host-held: the sealed build's artifact ([build-cache](../build-cache/card.md) F) and the read-only workspace ([workspace](../workspace/card.md) F). The node the plan's build came from stays cited, so kept. The agent may roll back at any time without asking, and the plan's result names the node its build came from | The agent can undo its own world while the night's plans keep driving the bench; matches the proposed test "an act whose effect survives a rollback of the box" ([permissions/01-consequences.md](../../../permissions/01-consequences.md#what-a-consequence-is), not yet answered) | It holds only if no plan step runs in the agent's guest, so builds for a plan run sealed and the plan runner refuses guest paths (inference); the digest has to tell the agent that a plan is running from a node it has left | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 3**: the rule itself is A's, but it needs every plan input on the host, which waits on the later stages of [workspace](../workspace/card.md) and [build-cache](../build-cache/card.md). **The briefs agree that a guest rollback is not a consequence** under round 3: it touches no hardware and pushes, sends and publishes nothing. They differ only on steps that run in the guest: the buildable brief defers the rollback for them, the innovative brief moves them out of the guest.

## The innovative case

The question exists because a rollback might delete what a plan needs. With the plan's artifacts outside the guest and a rollback that deletes nothing, there is nothing left to protect, so a rollback is never a consequence. Core already refuses every hardware call that is not the run's own while a run is live, so an agent that has just rolled back cannot interfere with the run either. The guarded options cost the agent its own recovery for the length of a plan. The disposable world stays disposable even while the bench is busy.

## The buildable case

A for every step Core runs, B for the steps that run in the guest. A step Core runs, a Test run or a host study, holds everything it needs on the host and cannot be reached by a guest rollback; a build or a flash call from the guest's `embarch-api` finishes first, and the rollback entry says it waited and for what. Core gains no state and no rule; the task runner and the snapshot service each gain one check. Making the rollback a consequence costs an approval request type, a cancel and a safe-off every time, and an agent that cannot recover until a person answers.

## Recommendation

**F** (recommended), **reached through A for Core's steps and B for the guest's**: the first box never asks for a rollback, runs Core's steps through it, and defers a rollback until a guest step ends; the deferral disappears as plan inputs move to the host and evidence builds into a sealed guest. It is the most innovative option the buildable case cannot sink: that case already answers "never a consequence", and its deferral is needed only while plan steps run in the guest, which F removes. **What choosing it costs:** every plan step runs outside the agent's world; a plan runner that refuses guest paths; a digest that tells the agent a plan runs from a node it has left; and the plan's lease held on the host's side, since a lease token held in the guest is lost on a revert and idles out ([bench-box/first-proof/rollback-step](../../../bench-box/first-proof/rollback-step/card.md)).

## Decision

Owner, 2026-11-29: **F, reached through A for Core's steps and B for the guest's.** A rollback is a branch switch that reaches nothing a plan holds, since every plan input is host-held, so the agent may roll back at any time without asking. The first box never asks, runs Core's steps through a rollback, and defers a rollback until a guest-side step ends.

## Open

1. **The proposed definition of a consequence**, "an act whose effect survives a rollback of the box" ([permissions/01-consequences.md](../../../permissions/01-consequences.md#open) item 1). This card's answer agrees with it; the definition is not yet the owner's.
2. **The note's recommended "never during a plan" for updates** ([03-updates.md](../../03-updates.md#bench-box)): under F it narrows to updates of the host, since a guest update is one more branch. Recommended by the innovative brief, not asked.
