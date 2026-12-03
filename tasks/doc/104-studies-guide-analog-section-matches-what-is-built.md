# 104 — The studies guide's analog section matches what is built and what was measured

**State:** claimed by agent/doc/104-studies-guide-analog-section-matches-what-is-built, 2026-12-03 14:57
**Source:** Linear EMB-569; `suite/studies-guide.md` §5 "Recording an audio-rate analog signal"; `embarch-dev-bench` decisions 66 and 70 (`decisions/analog.md`) and `open/analog.md`.
**Issue:** EMB-569
**Scope:** doc
**Hardware:** none
**Owner:** no

## What

`suite/studies-guide.md` §5 predates its own features. It says "nothing run on a board yet", that `embarch-api` "has no flag or tool field" for the control port, that "the Study Designer has no form for these yet", and that "nothing raises the Start and Done prompts at run time yet". All of that landed on 2026-11-25, and a first session has since run on an nRF52840 DK dev bench.

When this is done, §5 says what is built now and what has been measured, each from the doc that records it:

- Core raises the Start prompt (the person's token, the UI's modal) and the Done prompt (EMB-482, EMB-484; find the Core and UI decisions that record them).
- `embarch-api dev-bench-link --control-vid/--control-pid/--control-serial/--control-interface` enrolls the control port (EMB-481; the `embarch-api` decision).
- The Study Designer has the forms (EMB-483; its decision).
- **What the first session measured**, as the issue states it from that session: 2487 blocks at 32 kHz, all verified, no gap.
- **What changed since that session, from the docs and not from the issue**: `embarch-dev-bench` decision 70 (`dev-bench/056`) fixed the VDD reading and moved the data channel to the devicetree's AIN1 (P0.03), so the first session's samples may be from P0.04 and VDD is still unmeasured; and the probe-must-be-attached limit the issue mentions was addressed by `core/209` (find its decision). State each as built and not yet measured on a board where that is what its decision says.

## Dispatch note

- **You cannot write `suite/studies-guide.md`**: it is a shared suite-level doc, the supervisor's (`../../embarch-fleet/protocol.md` §3, §9). Write the change as a `status.d/doc-<slug>.md` fragment that quotes each replaced passage and its exact replacement, and the supervisor applies it verbatim at the fold, as `doc/101` and `doc/102` were.
- Never promote a stated or built fact to a measured one. "Measured" is only what the issue reports from the session, or what a decision records as measured; everything else is "built, not yet measured on a board".
- `tasks/doc/105` (EMB-560, the J-Link driver step) may edit the same guide's dev-bench section later; stay inside §5.
- Write "LLM agent" for the agent (the suite's convention).

## Done when

- [ ] The fragment's §5 matches what is built and what the first session measured, each claim citing the decision or issue it comes from.
- [ ] `scripts/check-docs.py` green on the branch, `changelog.d/doc-*` fragment dropped, task closed.
