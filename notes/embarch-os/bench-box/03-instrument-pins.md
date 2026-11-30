# bench-box: the instrument pins

**Status:** draft, 2026-11-29.

The bench box's own pins, wired to the DUT. With them a simple bench needs no extra boards to reset the DUT, hold it in its bootloader or read a line it drives. This would be new for EmbArch. **Everything below the Decided section is recommended or inference**; no pin has been wired.

## Decided

- **The box is an instrument**: its own general-purpose input/output (GPIO) pins drive the DUT's reset and boot lines and read its signals, so a simple bench needs no extra boards (owner, [round 5](../01-interview.md#round-5-the-box-on-its-own), [14-idea-box-is-an-instrument.md](../14-idea-box-is-an-instrument.md)).
- **The suite runs on the box unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)). That decision and this one pull against each other; see Open.
- **The first pin chip drives the DUT's reset only**, one open-drain output; F, every line with read-back, was recommended and not taken (owner, 2026-11-29, [bench-box/pins/first-set](pins/first-set/card.md)).
- **Kept open until the first proof has run**: Do the box's pins take over simple line stimulus from the dev-bench board (owner, 2026-11-29, [bench-box/pins/dev-bench-overlap](pins/dev-bench-overlap/card.md)).
- **Kept open until the first proof has run**: How do the pin chip's lines match the DUT's logic voltage (owner, 2026-11-29, [bench-box/pins/levels](pins/levels/card.md)).
- **Kept open until the first proof has run**: Is switching the DUT's power in scope, and if so, through what (owner, 2026-11-29, [bench-box/pins/power-switching](pins/power-switching/card.md)).

## What the pins do

Recommended, smallest set first:

| Use | Direction | Why the box needs it |
|---|---|---|
| **Reset** | Out | A reset that works when the probe or its firmware is not answering |
| **Boot select** | Out | Hold the DUT in its bootloader for a recovery flash |
| **Read a DUT line** | In | A status pin, an interrupt, a "test done" line the firmware raises |
| **Timestamp an edge** | In | When a line changed, on the box's clock, beside every other record of the run |
| **Power switch** | Out, through a switch the pin drives | Power-cycle a DUT that hangs hard (inference: needs a load switch rated for the DUT) |

## Protecting both sides

Recommended, as rules the hardware notes are held to:

- **Level shifting.** The box's pins and the DUT's lines may run at different voltages (inference: common single-board computers use 3.3 V; DUTs vary). Every line goes through a level shifter, or is checked to match.
- **Isolation.** A DUT fault must not reach the box. Series resistors at minimum; an isolator on a line that leaves the bench (inference).
- **A safe state at boot.** While the box boots, every output pin is an input (high impedance), so a rebooting box never resets or powers off the DUT by accident.
- **Open-drain reset.** The reset line is only ever pulled low, never driven high, so the box and the probe can share it (inference: holds for most reset circuits; to be checked per board).
- **Named lines, not numbers.** The bench declares "pin 17 is the DUT's reset", and the agent asks for "reset", never "pin 17".

## How Core reaches them

Core owns the bench today: probes, serial ports, and **bench instruments**, which `embarch-topology` already models with optional safe-off lines ([embarch-topology/spec.md](../../../embarch-topology/spec.md)). Core does not drive a GPIO pin on its own host (inference, from its spec's diagram in [embarch-core/spec.md](../../../embarch-core/spec.md) §1). Three ways in, none decided:

1. **The pins are an instrument Core already understands**, exposed by a small OS service as if they were a USB instrument. The suite stays unchanged (inference: depends on whether an instrument can be local rather than on USB).
2. **Core gains a host-pin backend.** The suite changes, which round 2 rules out unless the owner revisits it.
3. **The OS drives the pins and Core never sees them.** The suite stays unchanged, but the pins sit outside Core's bench lease, so two callers could reset the DUT at once.

**Option 3 breaks the rule that every hardware call goes through Core** ([README vocabulary](../README.md#vocabulary)); options 1 and 2 keep it.

## Ideas

- **A pin harness**: one connector and cable from the box to a standard header on the DUT board, so wiring a new bench takes a minute (recommended).
- **The box measures its own wiring** before a run: it toggles reset and checks the DUT really reset, so a loose wire is reported as a bench fault, not a firmware fault (recommended).
- **An analog input** for one supply rail, read beside the test (inference: most single-board computers have no analog input; it needs an add-on converter).

## Open

1. Carded → [drivers/pins](../drivers/pins/card.md): How Core reaches the pins: one of the three ways above, or another.
2. Carded → [drivers/pins](../drivers/pins/card.md): Whether this is the one place the suite does not run unchanged.
3. Carded → [bench-box/pins/first-set](pins/first-set/card.md): The pin set for the smallest box: reset alone, or reset and boot select and one input.
4. Carded → [bench-box/pins/levels](pins/levels/card.md): The voltage levels the owner's DUTs use, and whether one level shifter covers them.
5. Carded → [bench-box/pins/power-switching](pins/power-switching/card.md): Whether power switching is in scope, given the risk to the DUT.
6. Carded → [drivers/pins](../drivers/pins/card.md): Whether pin edges are timestamped on the box's clock and joined to Core's stream records.
7. Carded → [bench-box/pins/dev-bench-overlap](pins/dev-bench-overlap/card.md): Whether the pins also replace the dev-bench board for simple signals (a button press, a line held high).
