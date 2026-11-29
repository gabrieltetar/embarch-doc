# drivers: the box's own pins

**Status:** draft, 2026-11-29.

**The box is also an instrument: its own pins are wired to the DUT, driving reset and boot lines and reading signals, so a simple bench needs no extra boards.** That is decided. This note works out how those pins reach the bench in software, given that the suite runs unchanged and that every hardware call goes through Core today.

## Decided

- **The box is an instrument** (round 5, [01-interview](../01-interview.md#round-5-the-box-on-its-own)): its own pins drive the DUT's reset and boot lines and read its signals.
- **The suite runs unchanged** (round 2).
- **The pins reach Core through one chip in the case, which is also the bench's gate** (owner, 2026-11-29, [drivers/pins](pins/card.md)): an SCPI instrument for driving lines, an edge stream declared as a DUT signal, and a gate under a grant the person signs, held open until a later firmware release.
- **Touching hardware is a consequence and asks first** (round 3) → [permissions/01-consequences.md](../permissions/01-consequences.md).
- Electrical protection, levels and wiring: [bench-box/03-instrument-pins.md](../bench-box/03-instrument-pins.md).

## The problem

**Core has no notion of a pin on its own host** (inference, from its interfaces). Today:

- **An instrument is a USB serial line** speaking SCPI, a plain-text command protocol bench instruments use. Its declaration names a USB port ([Core instrument routes](../../../embarch-core/interfaces/instruments.md), [Core decision 104](../../../embarch-core/decisions/instruments.md)), and it is driven from a host study's `Instrument` step.
- **A reset goes through the debug probe** (`POST /reset`, [Core hardware routes](../../../embarch-core/interfaces/hardware.md)).
- **Every hardware route is gated by the bench lease** and serialised by one hardware lock ([Core spec](../../../embarch-core/spec.md) §2). Core's signed records list what was used.

**Pins driven outside Core would bypass the lease, the lock and the record.** That is the one option the suite's design argues against.

## The options

| Option | Core unchanged? | What it costs |
|---|---|---|
| **A. The pins pose as an instrument.** A small program on the box speaks SCPI on a serial line and drives the pins; Core sees an ordinary instrument | Yes, **if Core accepts a port that is not a USB device**, which the declaration's USB port type suggests it does not (inference; to check) | A serial shim and a pin protocol to define |
| **B. A small chip on the box's USB.** A microcontroller inside the box's case, wired to the DUT connector, enumerates as a USB serial instrument | **Yes** (inference) | The pins belong to the box's case, not to its processor. A board and its firmware to build |
| **C. Core gains a pin backend** | No: changes the suite | The cleanest path: lease, lock and record unchanged. Needs the owner to relax round 2 for this one piece |
| **D. The OS drives the pins itself** | Yes, but bypassed | Outside the lease and the record (recommended against) |

**Option B is recommended** (not answered): it keeps Core unchanged, keeps every pin act under the lease and in the record, and isolates the DUT from the box's processor electrically, a point for [bench-box/03](../bench-box/03-instrument-pins.md). It is still "the box is an instrument", because the chip sits inside the box.

## Bench box

- **A pin reset is a different act from a probe reset** (inference). The record should name which one ran, since a DUT may behave differently under each.
- **Which pin goes to which DUT net is the person's declaration** (recommended), as the HIL notes make every identity declaration the person's act ([notes/hil/12-prevention.md](../../hil/12-prevention.md)) and as Core already refuses the agent's token on identity routes for an installed service.
- **Timing.** How precisely a pin can be read or toggled depends on the option. A microcontroller (option B) can timestamp edges itself; the box's processor under a general-purpose OS likely cannot to the same precision (inference; to measure).

## Workstation

Not designed yet: the box comes first (owner, round 4). The workstation has no pins on the bench in this layout (inference).

## Open

1. Carded → [drivers/pins](pins/card.md): Option A, B, C or D.
2. Whether Core's instrument declaration can name a port that is not USB (decides option A).
3. Which acts the pins carry first: reset and boot lines only, or general reads and writes as well.
4. Whether pin reads become a study stream with timestamps, beside the [outpost](../../../embarch-outpost/spec.md) trace.
5. The pin protocol: SCPI commands, or something smaller.
6. Whether a pin act asks per act or rides the lease or a plan's grant.
7. Who writes and maintains the small chip's firmware in option B, and whether it is itself built and flashed through EmbArch.
