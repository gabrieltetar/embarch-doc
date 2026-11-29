# Idea: the box is an instrument

**Status:** draft, 2026-11-29.

The owner's answer in round 5 ([01-interview.md](01-interview.md#round-5-the-box-on-its-own)): the box's own pins are wired to the DUT.

## The idea

The bench box is a computer and also a bench instrument. Its own GPIO pins (general-purpose input/output pins, which software can drive high or low or read) are wired to the DUT. They drive the DUT's reset and boot lines and read its signals, so a simple bench needs no extra boards (owner).

## Why it is new

Today the bench reaches the DUT through separate devices: a debug probe, a serial port, and the dev-bench boards that play the DUT's BLE counterpart ([embarch-dev-bench/spec.md](../../embarch-dev-bench/spec.md)). The computer itself has no pins. Inference: single-board computers usually carry a pin header and x86 mini PCs usually do not, so this idea shapes the hardware choice ([bench-box/02-hardware.md](bench-box/02-hardware.md)).

## How it could work

**What the pins could do.** Each item is a candidate for the owner to cut:

- Drive the DUT's **reset** line, and its **boot-mode** strap (the pin read at reset that selects a bootloader).
- **Switch the DUT's power** through a load switch, for power-cycle tests.
- **Read a GPIO the DUT toggles** as a timing marker.
- Drive **wake lines** and simulate **buttons**.
- **Receive the in-DUT trace on the box's own UART**, with no USB bridge. `embarch-outpost` emits its trace on a TX-only UART ([embarch-outpost/spec.md](../../embarch-outpost/spec.md)). Inference: a box UART could take that stream directly.

**How the pins reach the suite.** The suite runs unchanged ([round 2](01-interview.md#round-2-base-suite-unit-of-work-builds)), so the pins must enter through a door Core already has. Core's API already declares instruments (the API's `declare_instrument` tool); inference: the pins can be declared as one more instrument ([drivers/02-box-pins.md](drivers/02-box-pins.md)).

**Protection.** A small adapter board between the box's header and the DUT handles level shifting (matching the two sides' voltages) and protection (recommended). The box is disposable in software, not in hardware.

**Timing.** Inference, to be checked: GPIO driven from Linux user space is not real-time, so timing to the microsecond may need a helper, such as a small microcontroller on the adapter board.

## Where it lands

[bench-box/03-instrument-pins.md](bench-box/03-instrument-pins.md), [drivers/02-box-pins.md](drivers/02-box-pins.md), [bench-box/02-hardware.md](bench-box/02-hardware.md), [kernel/02-what-the-box-needs.md](kernel/02-what-the-box-needs.md).

## Risks

- **A wiring mistake damages the box or the DUT**, and no snapshot undoes it.
- **Timing precision** is not what a dedicated instrument offers.
- **A pin driven by the agent is a consequence** ([12](12-idea-disposable-box.md)), and the agent can drive it faster than any approval can follow.

## Open

1. Which signals the first box drives and reads.
2. An adapter board, or a direct header.
3. Whether pin acts are consequences. Recommended: driving a pin yes, reading one no.
4. Whether the box's own UART takes the outpost trace.
5. Whether timing needs a co-processor.
6. Which, if any, dev-bench roles the pins replace. Inference: BLE stays on the dev-bench boards.
7. Whether an analog input (a voltage or current reading) belongs on the box too.
