# drivers/pins: How do the box's own pins reach the DUT while Core stays unchanged?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `drivers/pins` |
| State | decided |
| Depends on | `kernel/family`, `permissions/root` |
| Unblocks | `ui/surface`, `kernel/base` |
| Recommended | F |

Round 5 made the box an instrument, its own pins on the DUT's reset and boot lines; round 2 kept the suite unchanged, and Core has no notion of a pin on its own host. Pins driven outside Core would bypass the lease, the hardware lock and the signed record. The answer also decides where pin timing comes from, whether the box needs a pin header at all, and where the box's face and gate live. The leaf: [README.md](README.md); the Open item it answers: [drivers/02-box-pins.md](../02-box-pins.md#open) item 1.

**Why it depends on [permissions/root](../../permissions/root/card.md)**: that card's E puts the bench behind a gate the person signs, and F below is that gate. The root card decides whether there is a gate; this card decides the chip that carries the pins, and the gate if there is one. The buildable brief has this card depending on nothing, since a USB chip works on any kernel with USB serial; the judge keeps `kernel/family` as well, because under its E the host owns every USB device and the guest none.

## The options

The note's B and C keep their letters; E and F are the innovative brief's. The buildable brief's pick is B, named: **a Raspberry Pi Pico 2 running a Zephyr SCPI firmware, built and flashed through EmbArch**. The note's **A, the pins posing as an instrument through a program on the box** (innovation 2, buildability 2), is left off: Core finds an instrument by USB identity, a pseudo-terminal has none, and the one path to one (a Linux USB gadget on the `dummy_hcd` test driver) is unproven. **D, the OS driving the pins outside Core** (innovation 1, buildability 5), is left off: it sits outside the lease and the record, which the note and both briefs reject.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. A small chip on the box's USB** | A microcontroller in the case, wired to the DUT connector, enumerates as a USB serial instrument speaking SCPI | Core unchanged: declared by USB identity, driven by a host study's `Instrument` step, its `*IDN?` reply tying it to its declaration. `safe_off` lines give K3 a home in Core, **if Core sends them** (Open item 1). Edge timing moves onto the chip. The DUT's lines sit on a separate board, the isolation the hardware note asks for. Pins on USB stop the pin header deciding ARM against x86 | A board and its firmware to build and maintain; about 1–2 weeks of firmware (inference). Reads are SCPI queries, not a stream | 2 | 4 |
| **C. Core gains a pin backend** | Host GPIO inside Core, under the lease, the lock and the record | The cleanest path: everything Core already guarantees, applied to pins | Changes four repos (Core, `embarch-topology`, `embarch-api`, `embarch-ui`), about 3–5 weeks (inference), and needs the owner to relax round 2 for this piece. Timing stays a Linux edge stamp with no stated latency bound. A Windows Core has no host pins | 2 | 3 |
| **E. One chip that speaks two languages Core already has** | B's chip enumerates as two USB serial ports. **One is an SCPI instrument** for every act that drives a line, with **sequences the chip times itself** ("hold boot, pulse reset 10 ms, release"). **The other is a read-only stream of edge records, declared as a DUT signal**: each edge stamped on the chip's clock, each frame's arrival stamped by Core as for the outpost trace | Every pin act enters Core through a door it already has, so it stays under the lease, the lock, the call log and the record. The wire's edges land in the same study as the DUT's own trace, so the engineer sees the firmware say it toggled a line and when the line really moved. Microsecond sequences run on the chip from one command | Whether Core keeps and stamps a raw signal tap with no outpost manifest is unchecked; if not, reads fall back to SCPI queries of edges the chip buffered, at a lower rate. A pin act is never a live call: Core admits an instrument only from a study step | 3 | 3 |
| **F. E, and the chip is the bench's gate** | The same chip also sits in the path of every bench USB port (a high-speed USB 2.0 switch on the data lines, a current-limited switch on VBUS) and in front of the DUT pins' drivers. It holds the person's public key and opens the bench only under an unexpired grant the person signed off the box. It reads the approval button and the stop, drives the face, and boots only firmware signed with a key whose hash is fused into it | One board settles four open questions: how pins reach Core, timing (K4), a safe state that holds whatever the host does while it reboots (K3), and an unforgeable button and a stop below the OS. Outside a grant, no software on the box reaches the DUT | A custom board, not a $5 one. A firmware signing key kept for the life of the board, its hash fused for good (inference, from a community guide). USB 3 probes would need another switch. The gate must never close under a running flash, and a DUT's behaviour when its probe loses power mid-write is unmeasured. A new failure: a bench that vanishes | 5 | 2 |

**Where the ratings come from.** Each brief rates on its own scale only, so the note's B and C take innovation from the innovative brief and buildability from the buildable one. The two disagree on where B leads, not on its numbers: the buildable brief picks it, the innovative brief treats it as F's first stage. E and F: innovation is the innovative brief's; **the buildable brief did not rate them**, and the judge does. E is 3: B's board with a second port, and Core's acceptance of the stream unchecked. F is 2: the gate circuit, signed boot, the grant format and the probe-cut behaviour are unproven.

## The innovative case

The note asked how the pins reach Core and found one door, the instrument; but a pin that is read is a DUT wire, and Core already has a second door for those, the declared signal. And the chip that drives the pins already sits in the one place a gate needs to be, between the box and the bench. F therefore keeps every pin act under Core's lease, lock, call log and signed record with Core unchanged, moves timing onto the chip (about 8 ns per PIO sample, where Linux stamps an edge with a "best estimate"), gives an x86 box its pins, and makes "consequences ask" part of the wiring: outside a grant the person signed, root cannot reach the DUT or press the button. Staged, the first proof pays only for B: the board carries the whole circuit, its first signed firmware runs E with the gate held open, and a later release turns the grant check on.

## The buildable case

B is the only option that keeps Core unchanged and keeps every pin act inside Core's lease, its call log and its signed record today, with stock parts: a $5 board, a protection board, and one to two weeks of Zephyr firmware built and flashed through EmbArch itself. Core's instrument path already does the rest, from declaration by USB identity to a reset as one plan step. C is three to five weeks across four repos and a relaxed round 2, for a timing bound Linux does not state. A gate turns a pin header into a hardware project, with a new failure in a bench that vanishes mid-run.

## Recommendation

**F** (recommended), **staged**: the first board carries the whole circuit, its first firmware runs E with the gate held open, and the grant check is switched on in a later signed release once [permissions/root](../../permissions/root/card.md)'s grant format and key type are settled. It is the most innovative option the buildable case cannot sink: that case's pick, B, is F's first stage, and the gate it objects to is held open until the owner turns it on. If `permissions/root` is not E, the gate has nothing to enforce and **E** is the recommendation. **What choosing it costs:** a custom board instead of an off-the-shelf one; a signing key kept for the life of every board; USB 2.0 only through the gate; a measurement of how the DUT behaves when its probe loses power mid-write before the gate may close during a lease; and the check whether Core keeps a raw tap with no manifest.

## Decision

Owner, 2026-11-29: **F, staged.** One chip in the case, on the box's USB, is an SCPI instrument for driving lines with sequences it times itself, a stream of edges it stamps, declared as a DUT signal, and the bench's gate. The first board carries the whole circuit, its first firmware runs E with the gate held open, and a later signed release turns the grant check on.

## Open

1. **Whether Core sends `safe_off` today.** The instruments and signals route tables say "stored, not yet sent"; Core's start order (decision 156) says every start switches off every output the bench declares, and records that as measured with a fake bench, not run on a real instrument. The card does not say which holds at runtime. Whether the chip's lines are switched off by Core at every start, or only by the chip's own firmware at power-up, rests on which doc is current ([README.md](README.md#the-facts-that-bear-on-it)).
2. **Whether Core keeps and stamps a raw signal tap that has no outpost manifest**: this decides whether pin reads are a stream or SCPI queries (E, F).
3. **The pin set for the first board**: reset and boot select only, or reads, power and a simulated button as well ([drivers/02](../02-box-pins.md#open) item 3, [bench-box/03](../../bench-box/03-instrument-pins.md#open) items 3 and 5).
4. **Who writes and maintains the chip's firmware**, and whether it is built and flashed through EmbArch like any DUT's ([drivers/02](../02-box-pins.md#open) item 7).
5. **The processor class.** Pins on a USB chip remove the pin header from the ARM against x86 choice; the facts and the inference are on [kernel/base](../../kernel/base/card.md), Open item 1.
