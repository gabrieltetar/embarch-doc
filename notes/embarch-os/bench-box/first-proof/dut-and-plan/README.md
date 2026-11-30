# bench-box/first-proof/dut-and-plan: the first proof's DUT and test plan

**Which DUT and which test plan does the first proof run?**

## What the owner's decisions already fix

- **The box builds from a commit** and **its own pins are wired to the DUT** ([round 4](../../../01-interview.md#round-4-the-fork), [round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **The owner's bench first** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- "Use a DUT the owner already tests today, so the result can be compared with the same plan run from the current host" is a recommended idea, not answered ([04-minimum-box.md](../../04-minimum-box.md#ideas)).
- **This repo is public**: the leaf names no client board; a client DUT would be named only in the owner's local notes ([notes/README.md](../../../../README.md#rules)).

## The facts that bear on it

- **The dev-bench board today is an nRF54L15 DK**; the nRF52840 DK and a USB PD partner are bench boards too ([embarch-dev-bench/spec.md](../../../../../embarch-dev-bench/spec.md)). The note's proof leaves the dev-bench board out ("a test plan with no BLE counterpart", [04-minimum-box.md](../../04-minimum-box.md#what-it-leaves-out)).
- **A small example suite that any DUT with a shell can run is decided to ship with the Test route**, before the first premade PD suite ([hil/04-premade-suites.md](../../../../hil/04-premade-suites.md#decided)); the buildable brief did not find it built in the docs it read, so it is a decision, not yet a part.
- **A Test needs a DUT; a Study may run with none** ([hil/03-test.md](../../../../hil/03-test.md#benches)).
- **Core starts a Test, or a host study with a prompt, only after a go for that run**, bound to the run and an expiry, used once ([hil/12-prevention.md](../../../../hil/12-prevention.md)). Inference: an unattended proof gives its go before the run, or runs a study with no prompt.
- **`embarch-outpost` works end to end on real silicon**, a TX-only UART trace from inside the DUT ([embarch.md](../../../../../embarch.md) §3), which the pin chip's edge stream could be compared against (inference).
- **Timing each step against today's host** and counting tokens per useful act are recommended ideas ([04-minimum-box.md](../../04-minimum-box.md#ideas)); either needs the same plan to have run on today's host.

## The options

- **A. A DUT the owner already tests**, with a plan already run on today's host, so time and tokens have a baseline.
- **B. A vendor development kit running a Zephyr sample with a shell**, and the example suite's shell test.
- **C. A development kit running firmware with `embarch-outpost` compiled in**, so the trace and the pin chip's edges land in one study.
- **D. An EmbArch bench board as the DUT** (the dev-bench firmware, built from EmbArch's own repo), so the proof depends on no project of the engineer's.

## Links

- Source note: [bench-box/04-minimum-box.md](../../04-minimum-box.md#open), Open item 2.

The decision card: [card.md](card.md).
