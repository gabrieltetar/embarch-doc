# bench-box/pins/power-switching: Is switching the DUT's power in scope, and if so, through what?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/pins/power-switching` |
| State | kept-open |
| Depends on | `drivers/pins`, `permissions/root`, `bench-box/pins/first-set`, `bench-box/hardware/enclosure` |
| Unblocks | — |
| Recommended | F |
| Needed by | after the first proof |

Whether the box may cut and restore the DUT's power, for a DUT that hangs hard, and through which part. Touching hardware asks (round 3); every hardware act goes through Core under the lease; the decided gate already puts a current-limited switch on every bench port's VBUS ([drivers/pins](../../../drivers/pins/card.md)). A HIL test may name `power_cycle` as a precondition, and hardware safety is an authoring concern with no envelope enforced at runtime ([hil/03-test.md](../../../../hil/03-test.md#benches)). The leaf: [README.md](README.md); the Open item it answers: [03-instrument-pins.md](../../03-instrument-pins.md#open) item 5.

## In plain words

Can the box turn the board's power off and on, and how?

- **A, no:** a hung board is reset with its reset line, the probe, or by a person.
- **B, the USB power:** the box switches the power on the board's USB connection.
- **D, a bench supply:** a lab power supply the box controls like any other instrument.
- **F, power you can watch:** the box switches the power and measures the board's current all the time, so a hang, a sleep-current change or a short shows in every run.

## The options

The leaf's A, B and D keep their letters; F is the innovative brief's. The leaf's **C, a load switch on the chip's board rated for the DUT** (innovation 2, buildability 3), is folded into F, which is C with a current monitor; its **E, a hub with per-port power switching driven by the host** (innovation 1, buildability 2), is left off: it sits outside Core's lease and record, which both briefs reject.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Out of scope** | A hung DUT is reset by pin or probe, or by a person | Nothing to build | A DUT that ignores reset needs a person at the bench | 1 | 5 |
| **B. The gate's VBUS switch on the DUT's USB port** | One SCPI command makes a power cycle a host study's `Instrument` step | No new part: the switch is on the decided gate board; under Core's lease, lock and record; while a host study runs, Core refuses every other lease-gated route, so a cut from a study step cannot land in the middle of a flash Core is running (inference from [Core spec](../../../../../embarch-core/spec.md) §2) | The TPS2051C is a 0.5 A switch ([TI](https://www.ti.com/product/TPS2051C)); only a DUT powered over USB; a development kit powered through its on-board probe's USB loses its probe on a cut too (inference); nothing is measured | 2 | 4 |
| **D. A programmable bench supply declared as an SCPI instrument** | Core drives it as any declared instrument | Core unchanged; any DUT size | A supply to buy; whether Core sends `safe_off` today is unsettled ([drivers/pins](../../../drivers/pins/card.md) Open item 1) | 2 | 4 |
| **F. Power as a measured channel** | C with an eFuse-class switch whose **current limit is set per adapter** and whose **current-monitor output the chip samples**, so the DUT's supply current is a stream declared beside the edges and recorded on every run. Switching it is a study step under the lease, as every pin act is. A hang shows as a flat line, a sleep-current regression shows on every test, and a short trips the limit and is recorded as a bench fault, not a DUT fail | Every test becomes a power test as a side effect, and power-cycling a hung DUT is a limited, recorded act; one part does the switching, the limit and the measurement: the TPS25947 sets its limit from 0.5 A to 6 A with one resistor and gives an analog current monitor on the same pin ([TI TPS25947](https://www.ti.com/product/TPS25947), read from a search summary); the current lands in the same study as the edges and the outpost trace, and HIL's `power_cycle` gets a home on the box | A cut while a probe writes is unmeasured ([permissions/root](../../../permissions/root/card.md) Open item 5); a measurement needs a declared uncertainty, since a source with no declared `U` refuses the test at definition ([hil/03-test.md](../../../../hil/03-test.md)), so the channel must be characterised; the stream rests on Core keeping a raw tap with no manifest; a DUT with a battery or several supplies is not covered | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate F, and the judge does.** F is 3: C's rated switch with a monitor pin, plus chip firmware sampling it and a characterisation of the channel, with its stream on the unchecked raw tap. **The briefs agree that power stays out of the first proof** and that every power act is a study step under the lease; they differ on whether the switch also measures.

## The innovative case

The leaf treats power as on or off. The switch that cuts the current is already in series with it, so measuring it costs one more channel, and then every test is a power test: a hang is a flat line, a sleep-current regression shows on every run, and a short is a bench fault with evidence. A per-adapter limit makes power-cycling a hung DUT a bounded act, and the current lands beside the edges and the outpost trace on one time line. D stays right for a large DUT; F is for the DUT on the head.

## The buildable case

B needs no new part, because the gate already puts a current-limited switch on every bench port's VBUS; one SCPI command makes a power cycle an `Instrument` step under Core's lease, lock and record. It stays out of the first proof because two things are unmeasured: the DUT's draw against the switch's 0.5 A, and how the DUT and its probe behave when power goes mid-write. D is the path for a DUT not powered over USB, with Core unchanged. Power sequencing as a first-class act needs a rated switch or supply per DUT, Core's `safe_off` settled, and a clearance prompt before any step that energises after a person handled the bench ([hil/12-prevention.md](../../../../hil/12-prevention.md#operator-prompts-by-kind)).

## Recommendation

**F** (recommended), **after the first proof, reached through B**: the first power act is B's one SCPI command on the gate's VBUS switch; F's eFuse with a current monitor takes that switch's place on the DUT's supply path in a later board, or in the first if it is still being drawn (inference); D stays the path for a DUT that is not powered from the head. It is the most innovative option the buildable case cannot sink: that case's blockers, the DUT's draw and the probe's behaviour mid-write, hold for every switching option including its own pick, and its objection to a rated switch per DUT is what F's per-adapter limit answers. **What choosing it costs:** an eFuse and a limit resistor per adapter; a characterised current channel with a declared uncertainty; the raw-tap check, or current read by SCPI queries; the probe power-cut measurement before any cut during a lease; and no answer yet for a DUT on a battery.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **How a DUT and its probe behave when power is cut mid-write** ([permissions/root](../../../permissions/root/card.md) Open item 5), measured before any cut during a lease.
2. **The first DUT's draw** against the gate's 0.5 A switch, and whether a kit powered through its on-board probe can be power-cycled at all without losing the probe.
3. **Whether Core sends `safe_off` today, and whether it keeps a raw tap with no manifest** ([drivers/pins](../../../drivers/pins/card.md) Open items 1 and 2).
4. **Whether a power cycle after a person handled the bench needs a clearance prompt** ([hil/12-prevention.md](../../../../hil/12-prevention.md#operator-prompts-by-kind)), which puts a person in the loop for that plan.
