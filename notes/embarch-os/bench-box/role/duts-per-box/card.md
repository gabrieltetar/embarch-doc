# bench-box/role/duts-per-box: How many DUTs does one bench box serve?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/role/duts-per-box` |
| State | decided |
| Depends on | `drivers/pins` |
| Unblocks | `bench-box/hardware/processor-class`, `bench-box/hardware/enclosure` |
| Recommended | F |

Whether one box serves one DUT or several on the same bench. The suite today models one DUT and one dev-bench per machine, and one Core drives one thing at a time; the gate chip decided at [drivers/pins](../../../drivers/pins/card.md) sits in the path of every bench USB port, which makes switching between units possible. The answer sizes the box and the bench head. The leaf: [README.md](README.md); the Open item it answers: [01-role.md](../../01-role.md#open) item 5.

**Why it frames the hardware cards**: how many DUTs hang off a box decides how many connectors the head carries and what the computer must serve, so `hardware/processor-class` and `hardware/enclosure` depend on this card. The innovative brief has this card depending on `enclosure` (where the twin's adapter plugs in); the judge reverses it, since the number of units is the prior question.

## The options

The leaf's A, B and E keep their letters; F is the innovative brief's. The leaf's **C, one Core per DUT on the host** (innovation 2, buildability 2), and **D, several DUTs under one Core** (innovation 2, buildability 2), are left off: C widens "one Core" with two service accounts and a router nobody has tried, and D changes four repos and relaxes round 2.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. One DUT per box** | One bench, one box | What the suite already is: topology's scope is one DUT and one dev-bench per machine ([embarch-topology decision 10](../../../../../embarch-topology/decisions/scope.md)), Core's roles hold one `dut`. Keeps "the box's name is the bench's name" | Nothing tells a marginal unit from a regression; a second DUT needs a second box | 1 | 5 |
| **B. Several DUTs wired, one live at a time** | Switching DUTs is making another saved bench live; the gate's USB switches connect one DUT's probe at a time (inference) | One box serves a bench of several boards and stays one Core | Make live is a person's step, and each switch re-enrols and re-validates ([hil/03-test.md](../../../../hil/03-test.md#benches)); connecting one DUT's ports at a time is new gate firmware (inference); several DUTs share a computer, not bench time, under one `hw_lock`, one `study_lock` and one lease ([Core spec](../../../../../embarch-core/spec.md) §2) | 2 | 3 |
| **E. One DUT per box, several boxes per engineer** | The engineer hands work to whichever box holds the right DUT | Each box unchanged; the new code is the workstation addressing more than one paired box, which it must name anyway | A box per DUT; adds capacity, not a control | 3 | 4 |
| **F. A twin as the control** | **Two units of the same DUT design on one box, one live at a time** through the gate's USB switches. When a result fails, the box re-runs the failing study on the twin at the same commit: a fail on both points at the firmware, a fail on one at that unit or its wiring | "The commit, not the board" becomes a measured claim rather than the agent's opinion, a check with no model for the attribution [sorting/classes](../sorting/classes/card.md) recommends. Stays inside one Core and one live DUT, so the lock and lease hold. HIL already expects one unit to move between benches and checks its hardware ID, so the twin is two saved benches that differ only in the unit, and the record names which ran | Make live is a person's step today, so the agent cannot switch to the twin alone unless that act is pre-signed or Core changes; more switched USB channels on the gate board for a second probe and serial line (inference); a second unit per design, and a control that can drift | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate F, and the judge does.** F is 2: B's mechanism (3), plus the one part that makes it worth having, switching to the twin with no person present, which is unproven until a grant or a Core change covers Make live. The two briefs rate every shared option the same way in rank: A is the most buildable and the least innovative, E sits between, and neither favours C or D.

## The innovative case

The leaf counts DUTs as capacity; a second unit of the same design is worth more as a control. The hardest sort at a bench is unit against firmware: HIL already charges a failed bench board as an error, but nothing tells a marginal unit from a regression. A twin turns that into a re-run on a second unit, which needs no model, and it stays inside one Core because the gate decides which unit's probe and serial line reach the host. The first proof runs A; the twin comes after.

## The buildable case

One Core drives one thing at a time whatever is wired to it, so several DUTs on one box share a computer, not bench time. A keeps the box exactly the shape topology decision 10 and Core already model, and costs nothing. When a second DUT arrives, a second box of the same class runs the same image, and the only new code is on the workstation. One box as a small bench farm needs either a role table that holds more than one `dut`, across four repos and a relaxed round 2, or a way to make a saved bench live without the person, which HIL made a person's step on purpose.

## Recommendation

**F** (recommended), **after the first proof**: the first box and the first proof run A; the twin is added once the proof has run, switched by the person's Make live until a signed grant can cover that act; E stays the way to a second DUT design. It is the most innovative option the buildable case cannot sink: that case's strongest objection, that Make live is a person's step on purpose, delays unattended switching but does not stop the twin from giving a measured attribution with the person in the loop, and the twin never asks Core to hold two live DUTs. **What choosing it costs:** a second unit of each DUT design on the bench; switched channels for a second probe and serial line on the gate board, possibly a board revision (inference); a control that drifts and needs its own lesson checks; and an unattended twin check that waits on [permissions/root](../../../permissions/root/card.md)'s grant format or a Core change.

## Decision

Owner, 2026-11-29: **F, after the first proof.** Two units of the same DUT design on one box, one live at a time through the gate's USB switches; when a result fails, the box re-runs the failing study on the twin at the same commit. The first box and the first proof run one DUT; the twin is switched by the person's Make live until a signed grant can cover that act.

## Open

1. **Whether the twin can be switched without a person's Make live each time**: a pre-signed act under a grant ([permissions/root](../../../permissions/root/card.md) Open item 3), or a Core change.
2. **Whether the first gate board carries switched channels for a second probe and serial line**, or the twin waits for a board revision (inference).
3. **Whether an engineer with several DUT designs wants E's several boxes before the twin.**
