# bench-box/hardware/enclosure: Does the box sit in one enclosure with the DUT, or beside it, and where does the pin and gate chip go?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/hardware/enclosure` |
| State | decided |
| Depends on | `drivers/pins`, `ui/surface`, `bench-box/hardware/processor-class`, `bench-box/role/duts-per-box` |
| Unblocks | `bench-box/pins/levels`, `bench-box/pins/power-switching`, `bench-box/pins/dev-bench-overlap` |
| Recommended | E |

Where the computer, the pin and gate chip, the bench's USB hub and the face sit relative to the DUT. The owner decided one chip carries the pins, the edge stream and the gate, in the path of every bench USB port ([drivers/pins](../../../drivers/pins/card.md)), with the box's lights, button and stop hanging off it ([ui/surface](../../../ui/surface/card.md)); the first real box is a laptop. The leaf: [README.md](README.md); the Open item it answers: [02-hardware.md](../../02-hardware.md#open) item 6.

## The options

The leaf's A, B and C keep their letters; E is the innovative brief's. The leaf's **D, the computer's own case holds the chip and the face** (innovation 2, buildability 2), is left off: it has A's problem, and it rules out a laptop.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Beside the DUT, the chip in the computer's case** | Box and DUT joined by cables | Today's bench layout | A laptop's case has no room for a board on its USB (inference), and a mini PC's case is opened and cabled through for every box | 1 | 2 |
| **B. One enclosure for the box and the DUT** | A bench in a box | A sealed bench with its face; tester enclosures are known from production test | A mechanical design per DUT family, with its connectors, airflow and access, about a week each (inference); a laptop does not go inside, which moves the first proof off the T480; all of C's electronics anyway | 2 | 2 |
| **C. A bench head at the DUT** | A small enclosure holding the chip, the gate, the USB hub, the face and the DUT connector; the computer anywhere on one USB cable. Staged: the chip's carrier board and its hub in a stock project box on its own 5 V supply, the face added when [ui/02-box-face.md](../../../ui/02-box-face.md#open) settles what it holds | The gate switches every bench port, so the hub lives where the chip lives, and with a laptop that is a case of the chip's own; the probe, the DUT's console and the dev-bench board plug into the head, wired once per bench; the computer swaps on one cable; its own 5 V supply keeps the box and the DUT apart, as [02-hardware.md](../../02-hardware.md#power) recommends (inference: a probe plus a kit can draw more than one upstream port supplies) | The bench is described only by a saved bench file the person wrote; a wrong adapter or cable is found by its damage | 3 | 4 |
| **E. A bench head with a self-describing DUT adapter** | C, plus **each DUT plugs into the head through a small adapter card** carrying the DUT's connector and an ID EEPROM. The EEPROM holds the bench description: each line's name (reset, boot, button), its direction, the DUT's logic-level range and power limits, and the DUT design's name. The head reads it at plug-in and proposes the saved bench; the person confirms it once, as Make live is the person's step today | A new DUT is placed, not wired and described. The chip refuses to drive a line the adapter does not name, a level outside its declared range ([levels](../../pins/levels/card.md)) or power beyond its limit ([power-switching](../../pins/power-switching/card.md)). The head knows the DUT's identity before any probe call, which serves a unit moving between benches and the twin of [duts-per-box](../../role/duts-per-box/card.md). The mechanism is ordinary: a Raspberry Pi HAT+ carries an ID EEPROM at I2C address 0x50 that tells the host its GPIO use ([HAT+ specification](https://datasheets.raspberrypi.com/hat/hat-plus-specification.pdf), read from a search summary) | One adapter per DUT design (inference: a cheap two-layer board); a description format, and who stands behind it; a wrong EEPROM is a new failure, since it can lie about a level, so the head also measures the DUT's reference | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate E, and the judge does.** E is 3: C's head, plus an EEPROM per adapter, a reader in the chip's firmware, and a path in the box layer from the head's proposal to a saved bench. The briefs agree that a laptop forces C or something built on it; they differ on whether the DUT's description lives in a file the person wrote or on the adapter.

## The innovative case

The most expensive mistake at a bench is physical, and no snapshot undoes it ([14-idea](../../../14-idea-box-is-an-instrument.md#risks)). The pins note's rule "named lines, not numbers" and that risk both point at where line names should live: at the connector. An adapter that says what it is lets the chip refuse a line it does not name, a level outside its range and power beyond its limit, and it gives the head the DUT's identity before any probe call. For a T480, C is forced anyway, so E costs one EEPROM per adapter on top of it. A saved bench file describes the bench the person wired; the EEPROM describes the one that is plugged in, and the head can compare the two.

## The buildable case

The gate sits in the path of every bench USB port, so the bench's hub has to live wherever the chip lives, and with a laptop as the first box that can only be a case of the chip's own. C turns that constraint into the cheapest layout: a stock project box around the chip's carrier board, wired once per bench, with the computer swappable on one cable, which keeps the processor class free of any wiring question. Its own 5 V supply keeps the box and the DUT on separate supplies. B needs a mechanical design per DUT family and a computer that fits inside, so not the T480, and all of C's electronics anyway.

## Recommendation

**E** (recommended), **reached through C**: the first head is the buildable brief's staged C, the carrier board and hub in a stock box on its own 5 V supply, and the DUT connects through an adapter card from the first board on; the adapter's EEPROM is read, and its description enforced, once the format is settled. It is the most innovative option the buildable case cannot sink: that case's pick is E's housing, and its argument that a saved bench file already describes the bench is the reason for E's comparison, not against it. **What choosing it costs:** an adapter card per DUT design; a description format, and a signature or a person's confirmation behind each adapter; a reader and a refusal rule in the chip's firmware; and a new failure, an adapter that lies, which only the reference measurement of [levels](../../pins/levels/card.md) catches.

## Decision

Owner, 2026-11-29: **E, reached through C.** A bench head at the DUT holds the chip, the gate, the USB hub, the face and the DUT connector, and the computer sits anywhere on one USB cable. Each DUT plugs in through an adapter card whose ID EEPROM describes its lines, levels and power; the head proposes the saved bench and the person confirms it once. The first head is the carrier board and hub in a stock project box on its own 5 V supply.

## Open

1. **The adapter EEPROM's description format, and who signs it**: the person's key, a confirmation at Make live, or both.
2. **Whether the face is part of every head or an add-on** ([ui/02-box-face.md](../../../ui/02-box-face.md#open) item 5).
3. **The head's 5 V supply rating** against a probe, a development kit and the dev-bench board drawing at once (inference, unmeasured).
