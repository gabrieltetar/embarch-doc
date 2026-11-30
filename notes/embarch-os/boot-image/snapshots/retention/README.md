# boot-image/snapshots/retention: how many snapshots, and for how long

**How many snapshots does the box keep, and for how long, on a box with limited storage?**

## What the owner's decisions already fix

- **The disposable box rolls back to a snapshot** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The agent's world is a VM** whose changes are a diff against the guest image ([kernel/family](../../../kernel/family/card.md), [kernel/base](../../../kernel/base/card.md)).
- **Every result names the OS commit and records the image hash** ([kernel/base](../../../kernel/base/card.md)).
- **The first real box is a spare ThinkPad T480** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## The facts that bear on it

- The T480 holds one drive in its main bay, a 2.5-inch SATA drive or an M.2 2280 drive, and a second M.2 drive only in its WWAN slot ([Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF); read from search summaries, to be confirmed on the sheet).
- A btrfs snapshot first shares every data block with its original ([btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html)). Inference: a snapshot costs space only as the guest diverges from it, so its cost is how much the agent writes, not how many snapshots there are.
- QEMU overlays form a chain, and dropping one from the middle means merging it into a neighbour with `block-commit` or `block-stream` ([QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html)). Inference: pruning a qcow2 chain is a copy, not a delete.
- Storage size and type are to be measured once snapshots are designed ([bench-box/02-hardware.md](../../../bench-box/02-hardware.md#open), item 4).
- The notes' idea: **a snapshot per task, discarded on success** ([02-snapshots.md](../../02-snapshots.md#ideas)).
- **Inference**: a snapshot that a result was produced in may be wanted later, to reproduce that result's environment.

## The options

- **A. The last N.**
- **B. For a set time**, such as a week.
- **C. Thinned with age**: hourly for a day, daily for a week, weekly after.
- **D. Kept by meaning**: snapshots someone named and those a result cites are kept; the rest go first.
- **E. Until space runs short**: the oldest snapshot nothing cites is dropped when free space falls under a threshold.
- **F. None past its task**: a task's snapshot is dropped when the task succeeds, kept when it fails.

## Source

[02-snapshots.md](../../02-snapshots.md#open), Open item 3: how many snapshots are kept, and for how long, on a box with limited storage.

The decision card: [card.md](card.md).
