# boot-image/snapshots/when: when a snapshot is taken

**When does the box take a snapshot of the agent's world?**

## What the owner's decisions already fix

- **The disposable box**: the agent is root, the box rolls back to a snapshot, consequences ask ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The agent's world is a VM it is root of** ([kernel/family](../../../kernel/family/card.md), [permissions/root](../../../permissions/root/card.md)); its changes are a diff against the guest image ([kernel/base](../../../kernel/base/card.md)).
- **The unit of work is kept open** ([processes/unit](../../../processes/unit/card.md)), so "per task" has no settled meaning yet.
- **The engineer works inside the agent's VM** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## The facts that bear on it

- Recommended, "to be cut": before each unit of work, before the agent installs or removes anything, before an update, on a timer, on the agent's or the engineer's request ([02-snapshots.md](../../02-snapshots.md#bench-box)). The idea note offers per task (recommended), per agent session, or on the agent's request ([12-idea-disposable-box.md](../../../12-idea-disposable-box.md#how-it-could-work)).
- An external QEMU snapshot adds an overlay and can be taken live ([QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html)); a btrfs snapshot only copies a tree root in the metadata ([btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html)). Inference: a disk snapshot is cheap to take on either.
- Whether a snapshot that keeps the guest's running memory pays for itself over a disk snapshot and a restart is open at [kernel/family](../../../kernel/family/card.md), Open item 1; running-memory snapshots in Firecracker are a developer preview ([kernel/family README](../../../kernel/family/README.md#the-facts-that-bear-on-it)).
- The first proof includes, as a step, the agent breaking the box's software on purpose and the box rolling back ([bench-box/04-minimum-box.md](../../../bench-box/04-minimum-box.md)).
- **Inference**: on the first box the guest also holds the engineer's work, so a snapshot taken for the agent captures the engineer's tree too, unless it lives elsewhere ([boot-image/snapshots/workspace](../workspace/README.md)).

## The options

- **A. Per task**, at its start.
- **B. Before each change to the guest**: an install, a removal, a config edit, taken by the OS when it sees one.
- **C. On a timer.**
- **D. Only on request**, by the agent or the engineer, and named ("before toolchain upgrade").
- **E. At every reasoning step boundary**, so any step can be replayed or forked from its own state (needs the step log of `processes/unit` option E).
- **F. Continuously**: every write kept, so the guest can return to any moment (inference; no mechanism checked).

## Source

[12-idea-disposable-box.md](../../../12-idea-disposable-box.md#open), Open item 2: when a snapshot is taken. The idea lands in [02-snapshots.md](../../02-snapshots.md#bench-box), whose "When a snapshot is taken" list is recommended and not in its Open list.

The decision card: [card.md](card.md).
