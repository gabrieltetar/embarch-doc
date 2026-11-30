# boot-image/snapshots/dut-state: What does a rollback do about a DUT flashed from the world it rolls back?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/snapshots/dut-state` |
| State | kept-open |
| Depends on | `drivers/pins`, `boot-image/placement/journal`, `boot-image/snapshots/when`, `boot-image/snapshots/workspace`, `boot-image/snapshots/build-cache`, `boot-image/snapshots/retention` |
| Unblocks | — |
| Recommended | F |
| Needed by | after the first proof |

What happens to the board when the world that built its firmware is rolled back. The DUT is not disposable: a flash changes a board no snapshot covers ([12-idea](../../../12-idea-disposable-box.md#risks)), and touching hardware is a consequence that asks ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)). The answer decides whether the agent's next step knows what the board holds and from which world. The leaf: [README.md](README.md); the Open items it answers: [02-snapshots.md](../../02-snapshots.md#open) item 6, and [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#open) item 6, whether the DUT gets its own rollback, which is this card's option D.

## In plain words

When the box rolls its own software back, what happens to a board it already flashed from the software it threw away?

- **A, nothing:** the board is outside the box, and the record says what was flashed.
- **B, flag it:** the box notes which boards hold firmware built in the discarded state and says so before the next run.
- **D, reflash every task:** each task ends by putting known-good firmware back on the board.
- **F, keep track:** every flash records which build and which saved state it came from, the box keeps that build, and reflashing the board is offered to you, never automatic.

## The options

The leaf's A, B and D keep their letters; F is the innovative brief's. Left off: the leaf's **C, restore it** (innovation 3, buildability 2): Core keeps one staged file, not every image, a reflash on every rollback asks, and a reflash does not restore settings the firmware keeps in flash (inference); **E, refuse** (2, 3): a hardware act in front of a software rollback.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Nothing** | The DUT is outside the box; Core's record says what was flashed, and the next run reads it back | Core unchanged: it persists what it flashed (`flashed-images.jsonl`), and a readback says what the chip holds ([Core image readback](../../../../../embarch-core/decisions/image-readback.md)) | Nothing links the flash to the world that built it; the agent may assume the board matches the world it now stands in | 1 | 5 |
| **B. Mark it, read-only** | Each snapshot records the head of Core's call log; a rollback reads the `/flash` entries after it ([call-log](../../../../../embarch-core/interfaces/call-log.md)) and names every DUT flashed since, so the next digest says "this DUT holds an image built in a world since rolled back, from this commit"; the next plan's readback decides whether to trust it | No Core change, no hardware act; the image and its hash are on the host under the [workspace](../workspace/card.md) pick, so nothing about the DUT is lost with the guest | A flag on a board, not a link to the world that built it | 3 | 4 |
| **D. A DUT rollback every task** | Each task ends by reflashing the DUT's known-good image, rollback or not | Every task starts from a known board | A known-good image per DUT, declared and kept; bench time and a flash per task, each asking or inside a grant | 2 | 3 |
| **F. The DUT is a pointer into the world's history** | Every flash records the image hash with the commit and the node its build came from ([when](../when/card.md) G); Core's readback says what the chip holds. A rollback does nothing to the DUT. The digest shows the DUT as "holding the image built at node N", whether or not N is on the agent's current branch, and the build behind it stays kept because the flash cites it ([retention](../retention/card.md)). Reflashing to match the agent's current world is offered, never automatic, and asks as any flash does | After any number of rollbacks, the engineer knows which world, and which machine state, produced what is on the board; the leaf's inference, "after a rollback nothing on the box may still hold that image", stops being true | The node reference sits beside Core's record, in the task log, not in it; every flashed image a record cites stays on the box (small, inference); exact nodes need [when](../when/card.md) G's gate at the flash | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 3**: B's call-log mechanism (4) plus a node reference and kept artifacts, new code across the task log, retention and the digest. The briefs agree that a rollback does nothing to the board, that Core stays unchanged, and that a reflash is a person-gated act; they differ on whether the flash is linked to the world that built it.

## The innovative case

The DUT is not disposable, and a rollback cannot change it, so the honest design makes its state traceable instead of pretending to undo it. Core already keeps what it flashed and reads back what the chip holds; F adds the node and keeps the build's artifact, so the flash cites it and retention keeps what is cited. The agent's next step starts from a digest that says what each board holds and from which world, so it never assumes the board matches the world it now stands in. Reflashing stays the person-gated act it is. The DUT is a record in the history, as a remote branch is in a repository.

## The buildable case

Core already holds what matters: what it flashed, kept across restarts; every flash call, in its call log; and a readback that says whether the chip still holds it. The rollback entry lists the flashes since the snapshot, so the agent's next digest names them, and under the workspace pick the image and its hash are still on the host. No hardware act, nothing asks. A DUT rollback, by restore or per task, needs every flashed image kept with its flash parameters, a reflash under a grant once the gate chip checks grants ([drivers/pins](../../../drivers/pins/card.md)), and a rule for what a reflash does not restore.

## Recommendation

**F** (recommended), **reached through B**: the first box marks every DUT flashed since the snapshot from Core's call log; the node and the kept artifact are added when snapshots are taken at the flash and retention keeps what is cited. **On whether the DUT gets its own rollback**: no automatic one; a reflash to the image of a chosen node is offered and asks, and D stays an option the owner can pick for a bench that wants every task to start from a known board. It is the most innovative option the buildable case cannot sink: B is F's first stage, and the buildable case's objections are to C and D, which F does not do. **What choosing it costs:** a node reference beside Core's record in the task log; every cited image kept on the box; an approximate node for each flash until the flash gate exists; and a digest line per board.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **What a reflash does not restore**, such as a settings partition the firmware keeps in flash, unless the reflash erases it (inference). It matters to an offered reflash and to D.
2. **How the node of a flash is taken exactly**, before Core runs the flash, with Core unchanged ([when](../when/card.md) Open item 2).
