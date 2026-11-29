# drivers/pins: how the box's own pins reach the DUT

**How do the box's own pins reach the DUT while Core, which sees instruments as USB serial devices, stays unchanged?**

## What the owner's decisions already fix

- **The box is an instrument**: its own pins drive the DUT's reset and boot lines and read its signals, so a simple bench needs no extra boards ([round 5](../../01-interview.md#round-5-the-box-on-its-own)).
- **The suite runs unchanged** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)); every hardware call goes through Core today.
- **Touching hardware is a consequence and asks first** ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The protection rules** (level shifting, isolation, a safe state at boot, open-drain reset, named lines) are recommended in [bench-box/03-instrument-pins.md](../../bench-box/03-instrument-pins.md#protecting-both-sides), not decided.

## The facts that bear on it

**How Core reaches instruments and signals today:**

- **An instrument is a USB serial line speaking SCPI**, declared as `{name, protocol: "scpi", port: UsbPortId, baud, …}` with `UsbPortId = {vid, pid, serial?, interface?}` ([Core instrument routes](../../../../embarch-core/interfaces/instruments.md), [Core hardware routes](../../../../embarch-core/interfaces/hardware.md), [topology decision 49](../../../../embarch-topology/decisions/instruments.md)). A plain pseudo-terminal or UART has no USB identity to declare (the buildable brief's reading).
- **`POST /instruments/{name}/exchange` refuses every caller**: an instrument is reached only from a host study's `Instrument` step; each exchange opens with a flush line awaited up to 300 ms and is paced by the instrument's `min_interval_ms`; on a service Core, declaring an instrument is the person's act ([Core decision 104](../../../../embarch-core/decisions/instruments.md), [instrument routes](../../../../embarch-core/interfaces/instruments.md)).
- **Core rejected "an instrument as a declared signal"**, because a signal is a DUT wire (same decision). A signal with a `direct` route is found by `port_serial` ([Core topology routes](../../../../embarch-core/interfaces/topology.md)).
- **For an outpost tap, Core writes the raw stream verbatim and stamps each frame's arrival** on its own clock, with a measured arrival resolution of 4.0 ms ([embarch-outpost/spec.md](../../../../embarch-outpost/spec.md)). Whether Core keeps and stamps a raw tap with no outpost manifest is unchecked (inference, innovative brief).
- **Every hardware route is gated by the bench lease and serialised by one hardware lock**; Core's signed records list what was used ([Core spec](../../../../embarch-core/spec.md) §2).
- **The dev-bench firmware has no GPIO stimulus**, and adding one needs a new `Action` variant first ([embarch-dev-bench/open.md](../../../../embarch-dev-bench/open.md)).

**Whether Core sends `safe_off` today: two Core docs disagree**, and the card does not say which holds at runtime.

- **The route tables say it is stored, not sent.** The instruments route table describes an instrument's `safe_off` lines as "stored, not yet sent" ([instruments.md](../../../../embarch-core/interfaces/instruments.md)); the signals route table says the same of a signal's `safe_off` line ([topology.md](../../../../embarch-core/interfaces/topology.md)).
- **Core's start order says it is sent.** "A start binds the port first …, then reads its tokens and logs, then switches off every output the bench declares (`safe_off`) and writes a `start` entry to the call log, then serves"; a graceful stop "runs the same safe-off" ([Core spec, deployment](../../../../embarch-core/spec/deployment.md), [decision 156](../../../../embarch-core/decisions/call-log.md)). Decision 156 records it as measured by unit tests with a fake bench, and **not run** on a real instrument or a real bench board. The call log's entry shapes carry the safe-off's results ([call-log.md](../../../../embarch-core/interfaces/call-log.md)), and the HIL notes state the same rule as decided ([hil/12-prevention.md](../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- **Why it matters here:** K3 asks for a safe state at boot, "outputs must stay inputs until the OS takes them" ([kernel/02](../../kernel/02-what-the-box-needs.md#the-needs)). A pin chip sets its own lines at power-up (a firmware choice); whether Core also switches its declared outputs off at every start rests on which doc is current.

**From the web** (cited in the briefs; the innovative brief's were read from search summaries, to be confirmed against each page):

- **Raspberry Pi Pico 2**: from $5, RP2350, 26 usable GPIO, 3 PIO blocks with 12 state machines, USB 1.1 device ([raspberrypi.com](https://raspberrypi.com/products/raspberry-pi-pico-2/)). On the RP2350 with security enabled, a binary boots only if signed, against a key hash stored in OTP ([product brief](https://datasheets.raspberrypi.com/rp2350/rp2350-product-brief.pdf)); fault-injection attacks on it were reported in Raspberry Pi's hacking challenge ([results](https://www.raspberrypi.com/news/security-through-transparency-rp2350-hacking-challenge-results-are-in/)).
- **PIO timing**: on an RP2040, edge capture at one machine cycle, 8 ns at 125 MHz ([Cornell ECE4760](https://people.ece.cornell.edu/land/courses/ece4760/RP2040/C_SDK_PIO_control/Input_capture/index_pio_control.html)); that the RP2350 behaves the same is inference. Linux stamps a GPIO edge from `CLOCK_MONOTONIC` as a "best estimate" ([kernel GPIO chardev docs](https://docs.kernel.org/userspace-api/gpio/chardev.html)).
- **Zephyr's CDC ACM composite sample** enumerates two CDC ACM devices ([Zephyr sample](https://docs.zephyrproject.org/samples/subsys/usb/cdc_acm_composite/README.html)).
- **The gate parts**: the TS3USB221 switches high-speed USB 2.0 at about 1 GHz bandwidth, disabled by its OE pin ([TI](https://ti.com/lit/pdf/scds220)); the TPS2051C is a 0.5 A USB power switch with an active-high enable and a fault output ([TI](https://www.ti.com/product/TPS2051C)).
- **x86 mini PCs usually carry no pin header** (inference, [bench-box/02-hardware.md](../../bench-box/02-hardware.md#the-two-classes)).

## Links

- Source note: [drivers/02-box-pins.md](../02-box-pins.md), Open item 1; the hardware side: [bench-box/03-instrument-pins.md](../../bench-box/03-instrument-pins.md).
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#driverspins), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#driverspins).
