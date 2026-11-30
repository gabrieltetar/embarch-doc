# bench-box/pins/levels: How do the pin chip's lines match the DUT's logic voltage?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/pins/levels` |
| State | kept-open |
| Depends on | `drivers/pins`, `bench-box/pins/first-set`, `bench-box/hardware/enclosure`, `bench-box/first-proof/dut-and-plan` |
| Unblocks | — |
| Recommended | F |
| Needed by | after the first proof |

How the chip's lines meet a DUT whose logic level is not the chip's. The pins sit on a chip of their own wired to the DUT connector ([drivers/pins](../../../drivers/pins/card.md)), so any level matching goes on its board; the protection rules in the pins note are recommended, not decided. **The first DUT runs its I/O at 1.8 V by default**: the nRF54L15 DK's supply is 1.8 V, programmable to 3.3 V ([Nordic](https://docs.nordicsemi.com/r/bundle/ug_nrf54l15_dk/page/ug/nrf54l15_dk/hw_desription/power_supply.html)), so a fixed 3.3 V chip is wrong on day one. The leaf: [README.md](README.md); the Open item it answers: [03-instrument-pins.md](../../03-instrument-pins.md#open) item 4, its decision half; which voltages the owner's DUTs use is a fact to read from their schematics.

## In plain words

Boards run at different voltages, 1.8 V or 3.3 V; how does the box's pin board avoid driving a board at the wrong voltage?

- **A, fixed 3.3 V:** a board at another voltage needs its own adapter.
- **B, follow the board:** each line takes its voltage from the board itself, as a debug probe does.
- **G, simple parts:** outputs only ever pull a line low, and inputs listen at the board's own voltage.
- **F, measure first:** G's parts, and the pin board measures the board's voltage all the time and drives nothing until it is there and right.

## The options

The leaf's A and B keep their letters; F is the innovative brief's and G the buildable brief's, which that brief also calls F, relettered here. The leaf's **C, the chip's I/O bank powered from the DUT's reference** (innovation 2, buildability 2), is left off: a stock Pico 2 runs its GPIO from its own 3.3 V rail, so C needs a custom RP2350 board with the gate's own lines kept on another bank. Its **D, open-drain outputs and comparator inputs** (innovation 3, buildability 3), is left off because G does D's job with a logic buffer instead of analog design per input; its **E, a level per line by jumper** (innovation 1, buildability 3), because nothing can check a jumper a person set.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Fixed 3.3 V** | A DUT at another level gets its own adapter | No parts | The first DUT is at 1.8 V; whether an RP2350 pad on a 3.3 V supply reads a 1.8 V high was not read from its datasheet (buildable brief) | 1 | 4 |
| **B. A translator on every line, its DUT side powered from the DUT's reference** | As a debug probe matches its target by reading VTref, a reference rather than a supply ([SEGGER](https://kb.segger.com/VTref)) | One part covers many levels | Auto-direction translators such as the TXS0108E are sensitive to external pull-ups and pull-downs ([TI SCEA054](https://www.ti.com/lit/scea054)), and a reset line carries one; the TXS0108E also needs its A side at or below its B side ([TI](https://www.ti.com/lit/gpn/TXS0108E)); a fixed-direction part needs a direction per line | 2 | 3 |
| **F. A measured level that gates every drive** | B with a translator whose two ports each run from 1.1 V to 5.5 V (an SN74LXC8T245 class part, direction per bank, an output enable that isolates the bus; [TI](https://ti.com/product/SN74LXC8T245), read from a search summary), its DUT side powered from the DUT's reference, **plus an ADC channel on the chip reading that reference all the time**. The chip enables no output until the reference is present and inside the range the adapter declares ([enclosure](../../hardware/enclosure/card.md)), isolates the bus the moment it leaves that range, and records the reference with every run. Reset stays open-drain | The box knows whether the DUT is powered, and at what level, before every act; an unpowered or mismatched DUT becomes a refusal and a "bench not ready", not a damaged pin; the RP2350 has four ADC inputs in its smaller package ([RP2350 brief](https://datasheets.raspberrypi.com/rp2350/rp2350-product-brief.pdf), read from a search summary), so reading the reference costs no extra chip | A direction-controlled translator groups inputs and outputs per bank, and the open-drain reset needs its own path; a 5 V reference exceeds the ADC's range and is read through a divider (inference) | 4 | 3 |
| **G. Open-drain outputs through a MOSFET, inputs through a fixed-direction buffer** | Each output an N-channel MOSFET that only pulls the DUT's line low against the DUT's own pull-up; each input an SN74LVC1T45 with its direction fixed DUT-to-chip and its DUT side powered from the DUT's reference | An output that only pulls low takes its high level from the DUT, so it is right at any DUT voltage and lets the box and the probe share reset; the DUT's voltage never reaches the RP2350's pad; the buffer's ports run 1.65 V to 5.5 V and go high impedance when either supply is at ground, so a DUT that is off is cut off ([TI SCES515](https://www.ti.com/lit/gpn/sn74lvc1t45)); stock parts (inference: cents each), nothing to configure per bench; a pull-down on the chip-side pad answers the RP2350's input-leakage erratum | A push-pull line at the DUT's level, such as a simulated button, needs a buffer pointed the other way, later; the chip follows the DUT's level but never knows it | 2 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F and the innovative brief did not rate G; the judge does.** F is 3: B's translator, plus one ADC channel and a firmware rule, with the bank translator's direction grouping and the reset's separate path to design. G is 2: what a debug probe does for its inputs, a known mechanism, applied per line. The briefs agree that A is wrong for the first DUT and that reset stays open-drain; they differ on whether the chip should measure the level it matches.

## The innovative case

Every option matches a level; none measures the level the match depends on. A wiring mistake is the one error the disposable box cannot undo ([14-idea](../../../14-idea-box-is-an-instrument.md#risks)), and a measured reference turns levels into evidence: "the DUT is powered" is the most basic bench check the [sort](../../role/sorting/classes/card.md) can rest on, and it gates every drive. A translator whose ports each span 1.1–5.5 V has no ordering rule between them, so one part covers 1.8, 3.3 and 5 V DUTs.

## The buildable case

The first pin set is two outputs that only ever pull low and one input that only listens, and G serves both without translating a driven output. A MOSFET that only pulls low is right at any DUT voltage and keeps the DUT's voltage off the RP2350's pad. The input's buffer is correct by construction, its DUT side powered from the DUT's reference as a probe's VTref is, and a DUT that is off is cut off from the chip. An auto-direction translator fights the reset line's pull-up, and a bank translator needs a direction per group. G is stock parts on the carrier board [drivers/pins](../../../drivers/pins/card.md) already needs.

## Recommendation

**F** (recommended), **built on G's parts**: G's MOSFET outputs and fixed-direction input buffers in place of a bank translator, plus F's ADC channel reading the DUT's reference, gating every output and recorded with every run. The measurement is F's innovation; the bank translator is incidental to it, and the buildable case's objections (pull-up sensitivity, direction per bank) land on the translator, not on the measurement, which is one ADC channel and a firmware rule on G's board. G's circuit also serves [first-set](../first-set/card.md)'s read-back: sensing a MOSFET-driven line is one more input buffer on that line (inference). **What choosing it costs:** an ADC channel per reference, and a divider for a 5 V DUT; a reference pin wired from every DUT to the head, as a probe's VTref is; a declared range to gate against, from the adapter or the saved bench; and the parts' facts read from search summaries confirmed against their datasheets.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **The voltages the owner's DUTs use**, read from their schematics ([03-instrument-pins.md](../../03-instrument-pins.md#open) item 4, first half).
2. **The RP2350's input threshold at a 3.3 V IOVDD against a 1.8 V signal**: its datasheet's DC table was not read; only A depends on it.
3. **Whether the read-back sense inputs and G's input buffers are one part per line** (innovative brief, Open item 4), checked on the bench.
4. **Facts from search summaries**: the SN74LXC8T245's port range and the RP2350's ADC count, to be read from their datasheets.
