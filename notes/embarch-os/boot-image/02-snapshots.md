# boot-image: snapshots and rollback

**Status:** draft, 2026-11-29.

**The mechanism of the disposable box.** A snapshot is a saved state of the agent's layer that the box can return to; a rollback is that return. Because a software mistake then costs one rollback, the agent can act without the caution that costs tokens on a conventional computer ([02-method.md](../02-method.md#step-1-what-the-agent-needs), N3).

## Decided

- **Disposable box** (owner, [round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)): the agent is root on the box, the OS can roll the box back to a snapshot, and only acts with real consequences ask first: touching hardware, pushing, sending, publishing.
- **Plans run, reasoning waits** ([round 5](../01-interview.md#round-5-the-box-on-its-own)): results queue while the network is down, so a queue exists that a rollback must respect.
- **Test workspaces are host checkouts, read-only to the guest**, with builds writing to a scratch area of their own; F through E was recommended and not taken (owner, 2026-11-29, [boot-image/snapshots/workspace](snapshots/workspace/card.md)).
- **Evidence builds run sealed, with a host-kept cache only they write**; the first box builds evidence pristine with no cache, downloads on the kept disk (owner, 2026-11-29, [boot-image/snapshots/build-cache](snapshots/build-cache/card.md)).
- **A snapshot is kept while the log cites it**, uncited ones collected under a space threshold, a costly cited one reduced to its recipe (owner, 2026-11-29, [boot-image/snapshots/retention](snapshots/retention/card.md)).
- **A rollback during a plan never asks**: it is a branch switch and every plan input is host-held; the first box defers it only while a guest-side step runs (owner, 2026-11-29, [boot-image/snapshots/during-plan](snapshots/during-plan/card.md)).
- **Kept open until the first proof has run**: What does a rollback do about a DUT flashed from the world it rolls back (owner, 2026-11-29, [boot-image/snapshots/dut-state](snapshots/dut-state/card.md)).
- **Kept open until the first proof has run**: May the agent roll back without telling anyone, or does every rollback reach the engineer (owner, 2026-11-29, [boot-image/snapshots/notice](snapshots/notice/card.md)).

## Bench box

**What a rollback must never undo** (recommended; each a reason the store sits outside the agent's layer, [01-image.md](01-image.md)):

- **The evidence**: every result, its run log and its signatures ([filesystem/03-evidence.md](../filesystem/03-evidence.md)). Rolling back a box must not roll back what it measured.
- **The journal**, if the box keeps one ([filesystem/02-memory.md](../filesystem/02-memory.md), open).
- **The pairing keys** of the remote pipeline ([network/02-pairing.md](../network/02-pairing.md)): a rollback that unpairs the box would lock the engineer out.
- **Core's protected store**: its signing key, run log and identity store, which the HIL notes already keep where only Core may write ([hil/12](../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- **The record of approvals** the person gave ([permissions/03-approvals.md](../permissions/03-approvals.md)).
- **The queue of results and messages** waiting for the network.
- **The rollback itself**: that a rollback happened, from which snapshot, and why, is recorded where the rollback cannot reach it.

**When a snapshot is taken** (recommended, to be cut): before each unit of work starts ([processes/01-unit-of-work.md](../processes/01-unit-of-work.md)); before the agent installs or removes anything; before an update; on a timer; on the agent's or the engineer's request.

**Who may roll back** (recommended): the agent, for its own layer, without asking, because the rollback is inside the disposable box and has no consequence outside it; the engineer, always; the OS, automatically, when the agent's layer no longer starts.

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the workstation holds the engineer's own work, which is not disposable, so a rollback there would cover at most the agent's own sandbox, not the machine.

## Ideas

- **A snapshot per task, discarded on success** (recommended): the agent works in a fresh copy and the box returns to a known state after every task, so no task inherits another's mess.
- **Branching snapshots** (inference): try two fixes from the same state in parallel, keep the one whose test passes.
- **The agent names a snapshot** before a risky step ("before toolchain upgrade"), and the name lands in the journal.
- **Rollback as a reflex**: when the agent's layer is broken, the OS rolls back before the agent spends a turn diagnosing it, and tells the agent what changed.
- **Diff two snapshots** for the agent, in few tokens: what was installed, edited or deleted between them ([shell/02-context-shaping.md](../shell/02-context-shaping.md)).

## Open

1. Carded → [permissions/root](../permissions/root/card.md): **The tension with the HIL trust model**: the agent is root, but Core must stay out of its reach. Two layers ([01-image.md](01-image.md)) is the recommended answer; the owner has not confirmed what "root on the box" covers.
2. Carded → [boot-image/snapshots/workspace](snapshots/workspace/card.md), [boot-image/snapshots/build-cache](snapshots/build-cache/card.md): Whether the workspace and build cache sit inside the rollback scope or outside it ([filesystem/01-workspace.md](../filesystem/01-workspace.md)).
3. Carded → [boot-image/snapshots/retention](snapshots/retention/card.md): How many snapshots are kept, and for how long, on a box with limited storage.
4. Carded → [boot-image/snapshots/during-plan](snapshots/during-plan/card.md): Whether a rollback is a consequence when a plan is running at the time.
5. Carded → [boot-image/snapshots/notice](snapshots/notice/card.md): Whether the agent may roll back without telling anyone, or every rollback reaches the engineer.
6. Carded → [boot-image/snapshots/dut-state](snapshots/dut-state/card.md): What a rollback does to the hardware's state: a DUT flashed from a rolled-back layer stays flashed.
