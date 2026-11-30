# boot-image/snapshots/dut-state: the DUT after a rollback

**What does a rollback do about a DUT that was flashed from the world it rolls back?**

## What the owner's decisions already fix

- **Touching hardware is a consequence that asks** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **Core, the probes and the vendor flashers are on the sealed host**, outside the agent's VM ([kernel/family](../../../kernel/family/card.md), [permissions/root](../../../permissions/root/card.md)).
- **The bench later sits behind the case chip's gate**, open only under the person's signed grant ([drivers/pins](../../../drivers/pins/card.md), [permissions/root](../../../permissions/root/card.md)).

## The facts that bear on it

- **Core keeps a persisted record of what it flashed, not of what the chip holds** (`flashed-images.jsonl`), and a readback answers what the chip holds ([Core spec](../../../../../embarch-core/spec.md), [Core image readback](../../../../../embarch-core/decisions/image-readback.md)).
- On every service start, Core sets each bench board's last flasher to "unknown" ([hil/12](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)); Core's signed record carries the image readback ([hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 1).
- **The DUT is not disposable**: a flash changes a board no snapshot covers ([12-idea-disposable-box.md](../../../12-idea-disposable-box.md#risks)); whether the DUT gets its own "rollback", re-flashing a known-good image at the end of a task, is that note's Open item 6.
- **Inference**: the build a DUT was flashed with may sit inside the rolled-back world, so after a rollback nothing on the box may still hold that image.

## The options

- **A. Nothing.** The DUT is outside the box; Core's record says what was flashed, and the next run reads it back.
- **B. Mark it.** A rollback marks every DUT flashed since the snapshot as holding an image from a discarded world; the next task reflashes or reads back before trusting it.
- **C. Restore it.** The snapshot records each DUT's image, and the rollback reflashes it, a hardware act that asks.
- **D. A DUT rollback every task.** Each task ends by reflashing the DUT's known-good image, rollback or not.
- **E. Refuse.** A rollback that would leave a DUT holding an image nothing on the box keeps waits until the DUT is reflashed from a kept build.

## Source

[02-snapshots.md](../../02-snapshots.md#open), Open item 6: what a rollback does to the hardware's state. Related: [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#open), Open item 6.

The decision card: [card.md](card.md).
