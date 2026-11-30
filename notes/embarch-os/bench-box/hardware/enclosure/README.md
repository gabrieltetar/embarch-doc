# bench-box/hardware/enclosure: where the box sits relative to the DUT

**Does the box sit in one enclosure with the DUT, or beside it, and where does the pin and gate chip go?**

## What the owner's decisions already fix

- **One chip "in the case", on the box's USB, carries the pins, the edge stream and the bench's gate**, in the path of every bench USB port and in front of the DUT pins' drivers ([drivers/pins](../../../drivers/pins/card.md)).
- **The box's lights, button and stop hang off the gate chip** ([ui/surface](../../../ui/surface/card.md)).
- **The first real box is a spare ThinkPad T480, a laptop** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## The facts that bear on it

- **A laptop's case has no room for a board on its USB** (inference): for a T480, "in the case" has to mean a case of the chip's own, on a USB cable.
- **Because the gate switches every bench USB port, the probe, the DUT's serial line and the dev-bench board connect through the chip's board** (inference, from [drivers/pins](../../../drivers/pins/card.md) F): wherever the chip sits, the bench's USB hub sits too.
- **A pin harness**, one connector and cable from the box to a standard header on the DUT board, is a recommended idea ([03-instrument-pins.md](../../03-instrument-pins.md#ideas)).
- **The box and the DUT should not share a supply**, so a DUT fault cannot reset the box (recommended, [02-hardware.md](../../02-hardware.md#power)).
- **A wiring mistake can damage the box or the DUT, and no snapshot undoes it** (a named risk, [14-idea-box-is-an-instrument.md](../../../14-idea-box-is-an-instrument.md#risks)).
- **Whether the face is part of every box or an add-on board** is open ([ui/02-box-face.md](../../../ui/02-box-face.md#open) item 5).

## The options

- **A. Beside the DUT**, joined by cables; the chip in the computer's case.
- **B. One enclosure for the box and the DUT**: a bench in a box.
- **C. A bench head at the DUT**: a small enclosure holding the chip, the gate, the USB hub, the face and the DUT connector; the computer, a laptop or a mini PC, anywhere on one USB cable.
- **D. The computer's own case holds the chip and the face**, with a harness to the DUT; it needs a computer with room inside, so not a laptop.

## Links

- Source note: [bench-box/02-hardware.md](../../02-hardware.md#open), Open item 6.

The decision card: [card.md](card.md).
