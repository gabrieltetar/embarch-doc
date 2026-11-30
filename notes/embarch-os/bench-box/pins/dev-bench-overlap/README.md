# bench-box/pins/dev-bench-overlap: pins and the dev-bench board

**Do the box's pins take over simple line stimulus from the dev-bench board, such as a button press or a line held high?**

## What the owner's decisions already fix

- **The box's own pins mean a simple bench needs no extra boards** ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **The pins are one chip: an SCPI instrument for driving lines, and an edge stream declared as a DUT signal** ([drivers/pins](../../../drivers/pins/card.md)).
- **The suite runs unchanged** ([round 2](../../../01-interview.md#round-2-base-suite-unit-of-work-builds)).

## The facts that bear on it

- **The dev-bench board plays the DUT's BLE counterpart**; **GPIO and analog stimulus are future scope, needing a new `Action` variant upstream first** ([embarch-dev-bench/spec.md](../../../../../embarch-dev-bench/spec.md), [open.md](../../../../../embarch-dev-bench/open.md)).
- **The dev-bench board is driven from a Study over a COBS-framed serial link** ([embarch.md](../../../../../embarch.md) §4); **the pin chip is driven from a host study's `Instrument` step** ([Core decision 104](../../../../../embarch-core/decisions/instruments.md)). Two doors, two step kinds (inference).
- **Where a premade test needs the DUT to act, it calls a named hook**, mapped to a shell command or an operator prompt ([hil/04-premade-suites.md](../../../../hil/04-premade-suites.md#decided)); a pin could be a third mapping (inference).
- **The dev-bench board today is an nRF54L15 DK** ([embarch-dev-bench/spec.md](../../../../../embarch-dev-bench/spec.md)); **its application calls only portable Zephyr APIs, `gpio_*` among them** ([same](../../../../../embarch-dev-bench/spec.md)).
- **"BLE stays on the dev-bench boards"** is an inference in [14-idea-box-is-an-instrument.md](../../../14-idea-box-is-an-instrument.md#open) item 6, which asks the same question.

## The options

- **A. The pin chip takes every simple line stimulus**; the dev-bench board stays BLE only.
- **B. The dev-bench firmware gains the planned GPIO `Action`**; the chip keeps reset, boot and reads.
- **C. Both can**, and the bench declaration says which board owns each line.
- **D. One board for both**: a dev-bench board with a radio also carries the pin chip's role, so a BLE bench has one board, not two (inference: the gate's role stays with the chip).

## Links

- Source note: [bench-box/03-instrument-pins.md](../../03-instrument-pins.md#open), Open item 7.

The decision card: [card.md](card.md).
