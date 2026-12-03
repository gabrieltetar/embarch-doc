# 209 — A dev-bench study on a native-USB control link starts with the bench's probe unplugged

**State:** done — native-USB dev-bench studies start without the probe; probe-carried links refused with the reason (decision 169)
**Source:** Linear EMB-568; `embarch-dev-bench` decisions 62 and 63 (`embarch-dev-bench/decisions/analog.md`).
**Issue:** EMB-568
**Scope:** core
**Hardware:** verify-only
**Owner:** no

## What

`POST /study` refuses to start a dev-bench study while the enrolled dev bench's debug probe is unplugged, with `502` "probe '<serial>' enrolled as role 'dev-bench' is not currently attached", even when the session never uses the probe. `embarch-dev-bench` decision 62 lets a board's control link be native USB (enrollment records that port's USB identity), and decision 63 has the debug probe needed for the first flash only, with image updates over SMP. The handshake already compares the board's self-reported ID with the one recorded at enrollment (`open_and_handshake`), so the probe check adds nothing to identity for such a bench.

When this is done, a dev-bench study whose bench's control link is native USB starts with the probe unplugged, and the identity check against the recorded ID still runs as today. A study that does need the probe (a probe-carried link, or a step that uses the probe) is still refused, and the refusal says why the probe is needed. Which studies need the probe is this unit's decision, recorded in `embarch-core`'s decisions.

## Why now

The first analog session on an nRF52840 DK dev bench was refused this way when the probe cable was unplugged between sessions.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01).
- The refusal's text comes from `embarch-topology/src/hardware/validate.rs`, a shared crate this task does not own: change what Core's study pre-flight asks of it (`src/study.rs`, `src/api.rs`), not the crate. If the change genuinely needs a topology change, stop and report it.
- Keep to the study pre-flight. The owner has unrelated work in flight in `embarch-core` on where Core writes its log files; do not touch the log-file paths.
- `embarch-core` decisions near or over their limit: `signing` 110, `analog-capture` 127, `host-study` 95, `definitions` 133, `lease` 93 and `stopping-a-study` 128 are over; `run-log` 111, `test-run-go` 135, `call-log` 122 and `instruments` 104 have under 150 B. Do not grow any of them; put a new decision where there is room. `decisions/test-run-publish.md` is in reserve (`tasks/core/207`), so do not add to it.
- The native Windows build of `embarch-core` is a debt the owner runs (`gate.md`); record it.

## Done when

- [x] A test with a dev bench enrolled on a native-USB control link and its probe absent shows the study starting, and the identity check still refusing a board whose self-reported ID differs from the recorded one.
- [x] A study that needs the probe is refused with the reason it needs it, tested.
- [x] A decision in `embarch-core` says which studies need the bench's probe and why.
- [x] A hardware-verification debt is left: a real native-USB dev bench (nRF52840 DK) runs a study with its probe unplugged.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Hardware-verification debts

- Run a study on a real native-USB dev bench (nRF52840 DK, control port recorded by enrollment, VID not 0x1366) with its debug probe unplugged: it should start, and `GET /dev-bench/hello` should report `link_identity` from the handshake. Owner, on the bench.
- `embarch-core`'s native Windows build (`gate.md`): not run here; the owner runs it.

## Notes

Decision 169 (`embarch-core/decisions/dev-bench-probe.md`). `GET /dev-bench/hello` shares the gate and gets the same behaviour. The refusal-for-a-needed-probe is tested on the gate with injected inputs; the handshake mismatch itself is tested as the topology comparison on the gate's returned recorded ID, since `open_and_handshake` needs a real link.
