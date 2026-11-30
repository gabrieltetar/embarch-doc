# bench-box/first-proof/scope: what the first proof covers

**Is the first proof the seven-step run in [04-minimum-box.md](../../04-minimum-box.md#the-proof) (one test plan at one commit, unattended, reported), or does a smaller proof come first?**

## What the owner's decisions already fix

- **The first test hosts EmbArchOS on the owner's main PC, a Lenovo T14; the first real bench box is a spare ThinkPad T480** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).
- **The unit of work is kept open "to decide once handing work from the main PC to the bench box has been tried"** ([processes/unit](../../../processes/unit/card.md)).
- **The first proof runs a stock-distribution host and a stock guest**; the image definition comes after ([kernel/base](../../../kernel/base/card.md)).
- **The first box runs a tunnel and a task route that write signed objects** ([network/crosses](../../../network/crosses/card.md)), and serves `embarch-ui` through the tunnel plus a read-only task page ([ui/surface](../../../ui/surface/card.md)).
- **The pin chip's first firmware runs with the gate held open** ([drivers/pins](../../../drivers/pins/card.md)).
- The seven-step proof is a recommendation, not answered ([00-goal.md](../../../00-goal.md#open) item 2).

## The facts that bear on it

- **The note's proof leaves out the agent-to-agent hand-off** ("the engineer hands work directly in the proof", [04-minimum-box.md](../../04-minimum-box.md#what-it-leaves-out)), while `processes/unit` waits on a hand-off from the main PC being tried. Inference: the two pull against each other.
- **Step 4 (a reset through the box's own pin) needs the pin chip**, a board and about 1–2 weeks of firmware (inference, [drivers/pins](../../../drivers/pins/card.md)).
- **Step 7 (a deliberate break and a rollback)** would use a disk snapshot and a restart, since a snapshot that keeps running memory is a developer preview ([kernel/family](../../../kernel/family/card.md)); whether it belongs in the first proof is its own leaf, [rollback-step](../rollback-step/README.md).
- **Each step maps to one decision**, so a failed step names the decision to revisit ([04-minimum-box.md](../../04-minimum-box.md#the-proof)).

## The options

- **A. The seven steps as written**: hand over, build, flash and run, pin reset, network cut, sort and report, rollback.
- **B. A smaller proof first**: the box builds and flashes from a commit, nothing else (the note's Open item 1).
- **C. A ladder**: B on the T14 first, then the seven steps on the T480.
- **D. The seven steps plus a hand-off from the main PC**, so the proof also tries what `processes/unit` waits on.
- **E. The seven steps with the reset through the probe until the pin chip exists**, the pin step added when the board lands.

## Links

- Source note: [bench-box/04-minimum-box.md](../../04-minimum-box.md#open), Open item 1.

The decision card: [card.md](card.md).
