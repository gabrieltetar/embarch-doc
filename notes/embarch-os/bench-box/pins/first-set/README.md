# bench-box/pins/first-set: the lines the first pin chip drives and reads

**Which DUT lines does the first pin chip drive and read: reset alone, or reset, boot select and one input, or more?**

## What the owner's decisions already fix

- **The box's own pins drive the DUT's reset and boot lines and read its signals, so a simple bench needs no extra boards** ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **F, staged**: one chip is an SCPI instrument for driving lines, with sequences it times itself, and a stream of edges it stamps, declared as a DUT signal; **the first board carries the whole circuit, and its first firmware runs with the gate held open** ([drivers/pins](../../../drivers/pins/card.md)).
- **Touching hardware is a consequence and asks** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).

## The facts that bear on it

- **"Reset alone proves the box is an instrument"** is the note's reason to leave boot select, inputs and power out of the first proof (recommended, [04-minimum-box.md](../../04-minimum-box.md#what-it-leaves-out)).
- **A reset through a pin is a different act from a reset through the probe**, and the record should name which ran (inference, [drivers/02-box-pins.md](../../../drivers/02-box-pins.md#bench-box)).
- **A Raspberry Pi Pico 2 has 26 usable GPIO** and PIO blocks for timed sequences ([drivers/pins README](../../../drivers/pins/README.md)); the board is the buildable brief's named choice, not the owner's.
- **Core reaches an instrument only from a host study's `Instrument` step** ([Core decision 104](../../../../../embarch-core/decisions/instruments.md)), so each line the chip drives is a study step (inference: there is no live pin call).
- **Whether Core keeps and stamps a raw signal tap with no outpost manifest is unchecked**, and decides whether reads are a stream or SCPI queries ([drivers/pins](../../../drivers/pins/card.md), Open item 2).
- **The same question is open in** [drivers/02](../../../drivers/02-box-pins.md#open) item 3, [drivers/pins](../../../drivers/pins/card.md) Open item 3 and [14-idea-box-is-an-instrument.md](../../../14-idea-box-is-an-instrument.md#open) item 1.

## The options

- **A. Reset only.**
- **B. Reset and boot select**, for a recovery flash.
- **C. Reset, boot select and one input**, with its edges stamped on the chip.
- **D. C plus power switching** ([power-switching](../power-switching/README.md)).
- **E. Every line the board carries** (reset, boot, inputs, a simulated button, wake, power), each enabled in firmware as a bench needs it.

## Links

- Source note: [bench-box/03-instrument-pins.md](../../03-instrument-pins.md#open), Open item 3.

The decision card: [card.md](card.md).
