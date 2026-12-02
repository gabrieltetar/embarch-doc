# bench-box/first-proof/dut-and-plan: Which DUT and which test plan does the first proof run?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/first-proof/dut-and-plan` |
| State | decided |
| Depends on | `bench-box/first-proof/scope`, `bench-box/pins/first-set`, `drivers/pins` |
| Unblocks | `bench-box/first-proof/plan-format`, `bench-box/pins/levels` |
| Recommended | E |

Which board sits on the first bench and what runs against it. The proof's DUT has to exercise what the box adds, the pin chip included, and its plan has to run with nobody present; the repo is public, so a client board cannot be named here. The leaf: [README.md](README.md); the Open item it answers: [04-minimum-box.md](../../04-minimum-box.md#open) item 2.

**Why it depends on [scope](../scope/card.md) and [first-set](../../pins/first-set/card.md)**: scope's recommended hunt needs a history with a known answer, and E's "done" edge needs the first pin set to include an input.

## The options

The leaf's A and C keep their letters; E is the innovative brief's and F the buildable brief's. The leaf's **B, a vendor kit with a Zephyr shell sample and the example suite's shell test** (innovation 1, buildability 4), is folded into F, which runs the same kit and sample as a host study, since the example suite runs as a Test and a Test needs the person's go after a build that takes minutes. Its **D, an EmbArch bench board as the DUT** (innovation 2, buildability 3), is left off: the dev-bench firmware speaks COBS-framed frames to Core's dev-bench link, not a shell ([Core spec](../../../../../embarch-core/spec.md) §1).

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. A DUT the owner already tests** | With a plan already run on today's host | A real baseline for time and tokens; the result says something about real projects | The board and plan belong to a client project: the box would hold a client's source and the record could not be shown in this public repo; the right answer is unknown, so the box's claim cannot be graded | 2 | 3 |
| **C. A development kit with `embarch-outpost` compiled in** | The firmware's trace and the pin chip's edges in one study | The firmware's own word and the wire's edge side by side; outpost works end to end on real silicon ([embarch.md](../../../../../embarch.md) §3) | A second signal to declare; whether Core keeps and stamps a raw tap with no outpost manifest is unchecked ([drivers/pins](../../../drivers/pins/card.md) Open item 2); joining the two clocks is open; the pin chip lands on the proof's critical path | 3 | 3 |
| **E. A kit running a proof firmware with a planted history** | An nRF54L15 DK, already on the owner's bench, running a small public Zephyr firmware written for the proof: a shell, `embarch-outpost` compiled in, and a GPIO the firmware raises when its self-test ends, read by the pin chip. **Its history is about sixteen commits with one regression planted at a known commit**, one that shows on the wire (the done edge comes late, or a shell command starts failing). The plan is a host study with no prompt: reset, wait for the done edge, run the shell test, compare the trace with the edge stream | The answer is known in advance, so "commit k broke it; the pin edge shows it; the trace agrees" can be graded; public; exercises the pin reset, the edge read, the outpost trace and a build per commit. A regression that shows on the wire makes the instrument part of the finding | A firmware to write and a history to plant (inference: a day or two); a synthetic DUT says less about real projects; the edge read rests on the unchecked raw tap, falling back to SCPI queries; the kit's I/O runs at 1.8 V by default ([Nordic](https://docs.nordicsemi.com/r/bundle/ug_nrf54l15_dk/page/ug/nrf54l15_dk/hw_desription/power_supply.html), read from a search summary), so level matching is needed from day one | 4 | 3 |
| **F. A kit's shell sample run as a host study, with a baseline from today's host** | A Zephyr shell sample on an nRF54L15 DK, built at a pinned commit. A host study with no prompt: reset (Core's probe reset first, an `Instrument` step on the pin chip once it lands), an `Exchange` on the console until the boot banner, one shell command until its marker. The same study run first from today's host for time and tokens | Everything exists: the kit, the sample, Core's host studies and console signals; no go is needed, so it runs unattended after the build ([host-study routes](../../../../../embarch-core/interfaces/host-studies.md)). nRF54L parts flash through the vendor tool, never probe-rs ([Core decision 36](../../../../../embarch-core/decisions/flash-backend.md)), so it also exercises the vendor flasher on the box's host | One commit with nothing to find; says nothing about the edge stream; the console has to be declared as a writable signal on the box's Core, a person's act done once | 2 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate E and the innovative brief did not rate F; the judge does.** E is 3: F's kit and host study, plus a firmware written for the proof and a planted history, with its trace comparison resting on the unchecked raw tap. F is 2, the innovative brief's rating for A's baseline comparison, added to its rating of 1 for the plain sample. **The briefs agree** on the kit (an nRF54L15 DK), on a host study with no prompt, and on keeping a baseline run from today's host; they differ on whether the firmware is a stock sample or written for the proof.

## The innovative case

A real project gives a baseline but an unknown answer, and in this public repo it cannot be named; E gives a known answer, is public, and exercises everything the box adds: the pin reset, the edge read, the outpost trace and a build per commit. Planting a regression that shows on the wire rather than only in a log makes the instrument part of the finding: the pin chip catches what a serial-only bench would have to infer. The plan is a host study with no prompt, the honest way to run many runs unattended today, and A's baseline is kept: the same bisect, run on the T14 by the owner's agent as today, is the comparison for time and tokens. B, or F, can be E's first commit.

## The buildable case

F runs today with no new firmware: an nRF54L15 DK is the family Core flashes through a vendor tool, so the proof also exercises the vendor flasher on the box's host, the question the processor class turns on, and the owner's bench already holds one. A host study with no prompt runs on the agent's token with no go, so the box builds, flashes and runs with nobody present. The same study run from the current host first gives the baseline [04-minimum-box.md](../../04-minimum-box.md#ideas) asks for, without a client board. C's trace-and-edge join needs the raw-tap check, a second signal and the clocks joined, about 3–5 days beyond F, with the pin chip on the critical path.

## Recommendation

**E** (recommended), **reached through F**: F's shell sample, run as F's host study with F's baseline from today's host, is the proof firmware's first commit and rung 1's plan; the done GPIO, the outpost trace and the planted history are added on top for the hunt that [scope](../scope/card.md) recommends. It is the most innovative option the buildable case cannot sink: that case's objection lands on the trace-and-edge comparison, which E can carry as SCPI queries or leave for later, while the part the hunt needs, a deterministic regression at a known commit, costs a day or two (inference). **What choosing it costs:** a small public firmware and its planted history to write and keep; a DUT that says less about the owner's real projects than A would; the trace comparison waiting on the raw-tap check; and level matching at the kit's 1.8 V from the first board ([levels](../../pins/levels/card.md)).

## Decision

Owner, 2026-11-29: **E, reached through F.** An nRF54L15 DK runs a small public Zephyr proof firmware whose history of about sixteen commits holds one regression the owner plants at a known commit; its first commit is the Zephyr shell sample, run as a host study and baselined from today's host. Asked after the owner chose a reset-only first pin set ([pins/first-set](../../pins/first-set/card.md)): reading E's done GPIO needs an input that set does not carry, so the planted regression shows as a failing shell command until an input line is added (inference).

Owner, 2026-12-01 ([round 11](../../../01-interview.md#round-11-the-proposal-a-stand-in-dut-rust)): **until a board is attached to the T480, a native_sim stand-in is the DUT**, each commit of the proof firmware built and run as a Linux program; the DK replaces it for the flash and the host study. This adds a step before the DK and leaves E through F standing.

Owner, 2026-12-02 ([round 12](../../../01-interview.md#round-12-the-proposal-accepted-then-its-open-items)): **the runner alone judges each native_sim run, from the proof firmware's check script's exit code**; Core's outcome comes first again once the DK runs a host study.

Owner, 2026-12-02 ([round 12](../../../01-interview.md#round-12-the-proposal-accepted-then-its-open-items)): **the proof firmware lives as a test fixture inside `embarch-os`**, `fixtures/proof-firmware/`: the commits as a patch series and a script that builds them into a throwaway git history, optionally with the planted regression at a chosen commit. No separate repo; `embarch-os` is private for now.

Owner, 2026-12-02 ([round 12](../../../01-interview.md#round-12-the-proposal-accepted-then-its-open-items)): **"skip my planted regression for a real use case"**. The hunt goes after a real regression in real firmware, which supersedes the proof firmware, its planted regression and its fixture; **the nRF54L15 DK stands as the DUT** for the flash and the host study. Which regression is open in [embarch-os/open.md](../../../../../embarch-os/open.md).

## Open

1. **Which physical nRF54L15 DK serves as the first DUT**, and whether the dev-bench DK can be lent to the proof (buildable brief).
2. **Superseded by the owner above: no regression is planted.** It asked which regression to plant so that it is deterministic and shows on the wire.
3. **Whether Core keeps and stamps a raw tap with no outpost manifest** ([drivers/pins](../../../drivers/pins/card.md) Open item 2).
4. **Whether the example suite the Test route is decided to ship with is built yet**; neither E nor F needs it ([hil/04-premade-suites.md](../../../../hil/04-premade-suites.md#decided)).
5. **Whether the proof runs the kit at 1.8 V or at 3.3 V**: its supply is programmable between the two (Nordic, read from a search summary), and the levels card argues the proof should not avoid 1.8 V.
