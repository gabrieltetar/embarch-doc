# 208 — A device study stops when Core cannot write its call log

**State:** done — a device study stops with StudyStop Cancel when the call log cannot be written; reason and ended_by call_log record it
**Source:** Linear EMB-604; `embarch-core/open.md` ("A device study is not stopped on a full log (158)"); `embarch-core` decision 158.
**Issue:** EMB-604
**Scope:** core
**Hardware:** verify-only
**Owner:** no

## What

Decision 158 (`embarch-core/decisions/call-log-fail-closed.md`) puts Core in the cannot-log state when a call-log append fails or free space falls below the reserved tail. A host study then starts no new step and its teardown becomes the safe-off (`src/host_study.rs`, the `backend.cannot_log()` checks). A device study on the dev bench is not stopped: the receive loop in `run_study_in` (`src/study.rs`, the loop starting `let outcome = loop {`) never reads the call log, and decision 158 says so.

When this is done, the loop, beside its cancel-flag check, asks a cannot-log probe passed in the way `host_study.rs` passes its backend (so the loop stays testable without `AppState`), backed by `CallLog::cannot_log` (`src/call_log.rs`). On a reason it sends `DevBenchMessage::StudyStop` as a cancel does and waits for `StudyDone` up to `stop_timeout` as today:

- The wire is unchanged: `StopReason` (`embarch-study-designer/src/protocol.rs`) has `Cap`, `Done` and `Cancel`, and this unit sends `Cancel`. No protocol bump, no change outside `embarch-core`.
- Core's side records the cause: the job's failure reason names the call log, mirroring a host study's `stopped_reason` wording, and a session's record says it was not ended by a person's cancel (today `ended_by` is `cancelled` for a cancel). `ended_by` is read by no other repo, so a new value is Core's own.
- A study already stopping is left alone: the check runs only before a `StudyStop` is sent.

## Why now

Decision 158 guarantees nothing acts on the bench while Core cannot log it; a device study can run a session's whole cap after the log stops being writable.

## Dispatch note

- `embarch-core` docs in reserve: `interfaces/hardware.md` (filed `tasks/core/201`) and `decisions/test-run-publish.md` (filed `tasks/core/207`). Leave both alone.
- Decisions near or over their limit: `stopping-a-study` 128 (114 B over), `host-study` 95 (799 B over), `run-log` 111 (120 B left), `call-log` 122 (141 B left). Do not grow any of them; `call-log-fail-closed.md` (3,865 B) has room for decision 158's amendment.
- No comments in code (the owner's rule since 2026-12-01).
- `Hardware: verify-only`: write the hardware-verification debt (a real dev-bench device study with the call log made unwritable mid-run) into your report.

## Done when

- [x] A unit test over the fake bench link (beside `cancel_sends_studystop_cancel_for_a_session_and_for_a_plain_device_study`) puts the call log in the cannot-log state mid-study and sees exactly one `StudyStop` sent, the job ended, and its reason naming the call log.
- [x] A study whose call log stays writable sends no extra `StudyStop`; the existing cancel, Done and cap tests pass unchanged.
- [x] The job's reason, and a session's `ended_by`, tell a call-log stop apart from a person's cancel.
- [x] Decision 158's "not covered" sentence and the `open.md` bullet no longer say a device study is not stopped.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
