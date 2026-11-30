# bench-box/pins/first-set: Which DUT lines does the first pin chip drive and read?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/pins/first-set` |
| State | decided |
| Depends on | `drivers/pins`, `bench-box/first-proof/scope` |
| Unblocks | `bench-box/first-proof/dut-and-plan`, `bench-box/pins/levels`, `bench-box/pins/power-switching`, `bench-box/pins/dev-bench-overlap` |
| Recommended | F |

Which lines the first pin chip's firmware drives and reads. The owner decided at [drivers/pins](../../../drivers/pins/card.md) that the first board carries the whole circuit and that its first firmware is an SCPI instrument plus an edge stream declared as a DUT signal, with the gate held open; this card picks what that firmware switches on first. The leaf: [README.md](README.md); the Open item it answers: [03-instrument-pins.md](../../03-instrument-pins.md#open) item 3.

**Why it does not depend on `hardware/enclosure` or `pins/levels`**, as the innovative brief has it: which lines the chip drives is decided before where they are named or how their voltage is matched, so `levels` depends on this card. The adapter that names lines is `enclosure`'s question.

## The options

The leaf's A, C and E keep their letters; F is the innovative brief's. The leaf's **B, reset and boot select** (innovation 2, buildability 4), is C without the input; its **D, C plus power switching** (innovation 3, buildability 3), is its own card, [power-switching](../power-switching/card.md).

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Reset only** | One open-drain output | One line and one SCPI command; "reset alone proves the box is an instrument" ([04-minimum-box.md](../../04-minimum-box.md#what-it-leaves-out)) | The decided first firmware's edge stream has nothing to stream | 2 | 4 |
| **C. Reset, boot select and one input** | Two open-drain outputs and one input whose edges the chip stamps | The smallest set that exercises the decided first firmware: SCPI on two outputs, the edge stream on one input. Boot select is a copy of the reset circuit and turns a recovery flash into a study step. Every line is an open-drain output or a plain input | A driven line is driven blind: "reset asserted" is what the chip did, not what the DUT saw. Edge capture on PIO is the longest piece (inference: 3–5 days) | 3 | 4 |
| **E. Every line the board carries** | Reset, boot, inputs, a simulated button, wake, power, each enabled in firmware as a bench needs it | Every bench need covered from the start | Each line needs its own protection and bench test before the first proof; a simulated button is push-pull at the DUT's level, so an output needs translation; about a week more (inference) | 3 | 3 |
| **F. Every line both ways, with read-back** | **Each line the chip drives is also sensed at the DUT connector**, so every drive is verified (asserted: read low within a set time; released: read high within a set time). Before a run the chip checks each declared line: a released reset reads high, which says the DUT is powered and its pull-up present, and an input sits where the DUT's default leaves it. The first firmware enables C's three lines; the rest of E's are enabled per bench | "The reset reached the DUT" and "the wiring is intact" become measurements, which a bench-fault sort can rest on. A released reset that stays low says the probe, a supervisor chip or a short holds it, before the run rather than after a failed one; since reset is shared open-drain with the probe, read-back is how the box sees the two disagree. The timings come from the edge stream already decided | Each driven line needs a sense channel on the DUT side: more chip pins and more copper, in a circuit nobody has verified. RP2350 erratum E9 (extra input leakage between logic levels) asks for a pull-down, or the input buffer enabled only around a read ([Hackaday on RP2350-E9](https://hackaday.com/2024/09/20/raspberry-pi-rp2350-e9-erratum-redefined-as-input-mode-leakage-current), a secondary source) | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate F, and the judge does.** F is 3: C's firmware plus one sense input per driven line. With the level circuit the buildable brief proposes at [levels](../levels/card.md) (open-drain MOSFET outputs, inputs through a fixed-direction buffer), a sense channel is one more input buffer on the same line (inference), so the extra is parts and pins, not a new design. The briefs agree on C as the lines the first firmware enables; they differ on whether its outputs are also read.

## The innovative case

A pin driven blind is as trustworthy as a command whose reply nobody reads. Read-back makes the first chip an instrument in both directions, round 5's decision in full: it drives reset and reads its own act. It gives the [sort](../../role/sorting/classes/card.md) a bench-fault class with evidence rather than a guess, gives the twin of [duts-per-box](../../role/duts-per-box/card.md) a wiring check, and turns the pins note's idea "the box measures its own wiring before a run" ([03-instrument-pins.md](../../03-instrument-pins.md#ideas)) into a firmware routine. The sense channels are copper on a board that already carries the whole circuit.

## The buildable case

The first firmware runs an SCPI instrument and an edge stream, and a stream needs at least one input, so reset alone leaves half the decided firmware idle. Boot select costs a copy of the reset circuit. The first proof uses only reset, so boot select and the input are tested on the bench rather than in the proof, and power and a simulated button wait for the measurements they need. All three lines are open-drain outputs or plain inputs, which is what the level circuit can serve without translating a driven output.

## Recommendation

**F** (recommended), **with C's three lines the only ones the first firmware enables**. It is the most innovative option the buildable case cannot sink: that case's pick, C, is exactly F's first firmware, and [drivers/pins](../../../drivers/pins/card.md) F already decided the first board carries the whole circuit, so the sense channels are copper on a board being drawn anyway. **What choosing it costs:** a sense input on each driven line (two more chip pins and two more buffers for reset and boot select, inference); read-back thresholds and timings set per DUT; a check routine in the chip's firmware before each run; and a circuit to verify on the bench before the first proof relies on it.

## Decision

Owner, 2026-11-29: **A, reset only.** The first pin chip drives one open-drain output, the DUT's reset. F, every line both ways with read-back, was recommended and not taken.

## Open

1. **Whether Core keeps and stamps a raw signal tap with no outpost manifest** ([drivers/pins](../../../drivers/pins/card.md) Open item 2): it decides whether the input's edges and the read-back arrive as a stream or as SCPI queries.
2. **The read-back thresholds and timings per DUT**, which the adapter of [enclosure](../../hardware/enclosure/card.md) could declare.
3. **The same question is open in three other places**: [drivers/02](../../../drivers/02-box-pins.md#open) item 3, [drivers/pins](../../../drivers/pins/card.md) Open item 3 and [14-idea](../../../14-idea-box-is-an-instrument.md#open) item 1. Whether those link this card is left to the owner's session.
