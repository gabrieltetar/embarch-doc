# notes/embarch-os/drivers: the box's hands

**The classic part it replaces: drivers**, the code that lets the OS talk to devices. On the bench box the devices that matter are debug probes, serial ports, USB bootloaders, bench instruments and the box's own pins. **Core already owns the probes and serial ports and runs unchanged on EmbArchOS** (owner, round 2, [01-interview.md](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so this layer is mostly about what the OS must give Core, and how the box's own pins, which are new, reach the bench without going around Core. It serves **N2, to act on hardware** ([02-method.md](../02-method.md)).

The electrical side of the pins (protection, levels, wiring) is in [bench-box/03-instrument-pins.md](../bench-box/03-instrument-pins.md). This folder holds the software path.

## Files

| File | Subtopic |
|---|---|
| [01-hardware-access.md](01-hardware-access.md) | What Core needs from the OS on the box: USB access, stable serial names, the vendor flashers it delegates to, a service account; and what the OS adds around an unchanged Core |
| [02-box-pins.md](02-box-pins.md) | **Decided: the box is an instrument.** How its pins reach the bench when Core's instruments today are USB serial lines and the suite runs unchanged |
