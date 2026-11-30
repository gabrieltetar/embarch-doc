# bench-box/first-proof/rollback-step: the break and rollback in the first proof

**Does step 7 of the proof, a deliberate break of the box's software and a rollback, belong in the first proof or in a second one?**

## What the owner's decisions already fix

- **The box is disposable**: a mistake costs a rollback ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **Linux twice**: the host owns the bench, the agent's world is a virtual machine ([kernel/family](../../../kernel/family/card.md)); **the agent is root of its own virtual machine, nobody is root of the host** ([permissions/root](../../../permissions/root/card.md)).
- **The first proof runs a stock-distribution host and a stock guest** ([kernel/base](../../../kernel/base/card.md)).

## The facts that bear on it

- **For the first proof, rollback is a disk snapshot and a restart**: a snapshot that keeps running memory is a developer preview ([kernel/family](../../../kernel/family/card.md), Recommendation and Open item 1).
- **Whether a running-memory rollback pays for itself** over a disk snapshot is open, and the innovative brief says the first proof can measure it ([kernel/family](../../../kernel/family/card.md), Open item 1).
- **What a rollback must never undo**: the evidence, the journal, the pairing keys, Core's store, the approvals, the queue, and the record of the rollback itself ([boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md#bench-box)). Under Linux twice these sit on the host, outside the guest (inference).
- **A DUT flashed from a rolled-back guest stays flashed** ([boot-image/02](../../../boot-image/02-snapshots.md#open) item 6).
- **"A mistake by the agent costs a rollback, not a reinstall"** is one of the four tests of the goal, not yet confirmed by the owner ([00-goal.md](../../../00-goal.md#what-would-make-it-worth-building)).

## The options

- **A. In the first proof**, as a disk snapshot of the guest and a restart.
- **B. In a second proof**, once the first has shown build, flash, run and report.
- **C. In the first proof, measuring both** a disk rollback and a running-memory rollback.
- **D. In the first proof, during a running plan**, to show that a plan on the host finishes while the guest rolls back.

## Links

- Source note: [bench-box/04-minimum-box.md](../../04-minimum-box.md#open), Open item 3.

The decision card: [card.md](card.md).
