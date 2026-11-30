# bench-box/pins/levels: matching the DUT's logic voltage

**How do the pin chip's lines match the DUT's logic voltage?**

## What the owner's decisions already fix

- **The pins sit on a chip of their own, on the box's USB, wired to the DUT connector** ([drivers/pins](../../../drivers/pins/card.md)); its board is where any level shifting goes.
- **The protection rules** (level shifting, isolation, a safe state at boot, open-drain reset, named lines) are recommended, not decided ([03-instrument-pins.md](../../03-instrument-pins.md#protecting-both-sides)).

## The facts that bear on it

- **The voltages the owner's DUTs use are not recorded** in the notes; they are a fact to read from each DUT's schematic ([03-instrument-pins.md](../../03-instrument-pins.md#open) item 4, first half).
- **RP2350's GPIO supply, IOVDD, is nominally 1.8 V to 3.3 V** ([RP2350 product brief](https://datasheets.raspberrypi.com/rp2350/rp2350-product-brief.pdf)); **its GPIOs are 5 V-tolerant only while powered, and IOVDD must stay powered whenever 5 V reaches a pad** ([Raspberry Pi, RP2350 A4](https://www.raspberrypi.com/news/rp2350-a4/)). Whether the chip's USB and its other functions work with IOVDD at the DUT's level is unchecked (inference).
- **A debug probe matches the target's level by reading its reference voltage, VTref**; it is a reference, not a supply ([SEGGER VTref](https://kb.segger.com/VTref)); the J-Link PRO V5 covers 1.2 V to 5 V ([SEGGER](https://kb.segger.com/J-Link_PRO_V5)).
- **The TXS0108E translator runs 1.4–3.6 V on one side and 1.65–5.5 V on the other, A at or below B; 110 Mbps push-pull, 1.2 Mbps open-drain** ([TI datasheet](https://www.ti.com/lit/gpn/TXS0108E)).
- **An open-drain reset, only ever pulled low, lets the box and the probe share the line** (inference, [03-instrument-pins.md](../../03-instrument-pins.md#protecting-both-sides)).

## The options

- **A. Fixed 3.3 V**; a DUT at another level gets its own adapter.
- **B. A translator on every line, its DUT side powered from the DUT's reference**, as a debug probe does.
- **C. The chip's I/O bank powered from the DUT's reference**, with no translator.
- **D. Open-drain outputs on the DUT's own pull-ups, and inputs through comparators** whose threshold follows the DUT's reference.
- **E. A level chosen per line by jumper** when the bench is wired.

## Links

- Source note: [bench-box/03-instrument-pins.md](../../03-instrument-pins.md#open), Open item 4 (second half: whether one level shifter covers the DUTs).

The decision card: [card.md](card.md).
