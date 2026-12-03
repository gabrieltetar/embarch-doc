# embarch-core decisions: When a study needs the dev bench's probe

**Status:** active, 2026-12-03.

Which dev-bench studies refuse to start with the bench's debug probe unplugged, and which do not.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md).

### 169 — A native-USB control link needs no probe for a study; a probe-carried one does, and the refusal says why

`POST /study` and `GET /dev-bench/hello` ran the identity gate through the probe (`validate_role`), so a bench with its probe unplugged was refused `502` "not currently attached" even when no step used it. `embarch-dev-bench` decisions 62 and 63 put a board's control link on native USB and the probe on the first flash only.

**The gate asks for the probe only when the control link is the probe's own UART.** Core reads the enrolled control port (`dev_bench_control_port`): a recorded port whose VID is not SEGGER's (0x1366) is a native-USB link, and the gate returns the enrolled board without touching the probe. No recorded port, or a SEGGER one, is the probe-carried case and goes through `validate_role` as before.

**The identity check is not weakened.** `open_and_handshake` still compares the board's self-reported ID with the one recorded at enrollment and refuses a declared mismatch; a bench with no recorded ID reports `not-reported` as before. What a native-USB study gives up is the second, JTAG read of the same ID while the probe is attached, which the handshake comparison already covers.

**A probe-carried refusal names its reason**: the probe's UART carries the link, so the probe is what ties that port to the enrolled board, and a native-USB bench does not need it. No study step uses the dev bench's probe (the outpost pre-flight resets the signal's origin board through that board's own probe, with its own refusal), so the control link is the whole test.

**Measured or assumed:** the 0x1366 test is assumed, not measured: it is the one SEGGER VID `embarch-topology` already treats as a J-Link UART. Not run on a native-USB bench (debt in `tasks/core/209`).

*Rejected:* a probe check that runs when the probe is attached and is skipped when it is not, which makes the gate's strength depend on a cable; a topology change that adds the link kind to enrollment, which this unit does not own.
