# 105 — The guides say a J-Link must be on WinUSB before probe-rs can enroll it

**State:** done — two status.d fragments put the WinUSB driver step before enrollment in both guides
**Source:** Linear EMB-560; `embarch-core` decision 36 (`decisions/flash-backend.md`, a backend per chip family); `suite/user-guide.md`'s bench setup; `suite/studies-guide.md`'s dev-bench section.
**Issue:** EMB-560
**Scope:** doc
**Hardware:** none
**Owner:** no

## What

Enrolling an nRF52840 DK as the dev bench on Windows failed at `enroll-probe` with probe-rs's "incompatible driver is installed for this interface" and a pointer to Zadig. Core reads every part it does not send to a vendor tool through probe-rs (decision 36: the vendor tool for nRF54L and nRF54H), and probe-rs on Windows needs the J-Link's debug interface on the WinUSB driver. No guide says so.

When this is done, the user guide's bench setup and the studies guide's dev-bench section name the driver step **before** enrollment, with the error it prevents:

- which boards need it: a J-Link reached through probe-rs, on Windows; a board Core flashes through the vendor tool (nRF54L, nRF54H) does not;
- how to switch, as the issue names the two ways: SEGGER's J-Link Configurator, or Zadig on the debug interface only;
- what each choice does to SEGGER's own tools, **only as far as a source in the repo or the issue states it**; where nothing does, say the guide has not checked it rather than describe it.

## Dispatch note

- **You cannot write `suite/user-guide.md` or `suite/studies-guide.md`**: they are shared suite-level docs, the supervisor's (`../../embarch-fleet/protocol.md` §3, §9). Write the change as a `status.d/doc-<slug>.md` fragment that quotes each insertion point and the exact text, and the supervisor applies it verbatim at the fold, as `doc/101` and `doc/102` were.
- The error text and the failing step are the issue's, from a session on 2026-11-25; quote them as that. Do not describe driver behaviour, a vendor tool's effect or a Windows dialog from inference.
- `tasks/doc/104` (EMB-569) rewrites the studies guide's §5; stay out of §5.
- Write "LLM agent" for the agent (the suite's convention).

## Done when

- [x] The fragment puts the driver step before enrollment in both guides, with the error it prevents and the boards it does not apply to.
- [x] `scripts/check-docs.py` green on the branch, `changelog.d/doc-*` fragment dropped, task closed.
