# 138 — check 13's messages name `dev_bench_version`

**State:** done — check_firmware_version messages name dev_bench_version; new test covers four verdicts
**Source:** found by the `umbrella/137` worker (2026-12-04). Since `47feb0f` (2026-11-10), `doctor` check 13 reads the bench's build from `dev_bench_version` and never from `firmware_version` (`embarch-umbrella` decisions 19 and 47, `decisions/dev-bench-firmware.md`; `embarch-core` decision 108). Its own output still calls that value `firmware_version`: `check_firmware_version` in `src/doctor.rs` prints "firmware_version '…' matches …" on a pass, and "dev-bench reports firmware_version '…'" in the dirty-checkout, stale and unresolvable verdicts.
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

An operator reading check 13's verdict is told the bench reported `firmware_version`, a key this check deliberately does not read, and which on a `Study` names the DUT's build. Make every message `check_firmware_version` prints name `dev_bench_version` for the value it read. Leave the rename Warn alone: it names both keys on purpose, to say which one is missing. Update the tests that assert on the old wording, and add one that fails if a verdict built from `dev_bench_version` names `firmware_version`.

Do not rename the function or the check's `NAME`/number unless the check's name itself states the wrong key; if you rename anything a caller or a doc sees, say so in the commit message. No comments in code: a comment this change makes false is deleted, not reworded. If `embarch-umbrella/interfaces/doctor-chain.md` or any umbrella doc quotes these messages, correct the quote in the same unit; touch no other sub-project's docs.

## Done when

- [x] No check 13 verdict built from `dev_bench_version` says `firmware_version`; the rename Warn still names both.
- [x] `cargo build`, `cargo test` and `cargo clippy --all-targets -- -D warnings` green in `embarch-umbrella`.
- [x] Gate green; `changelog.d/` fragment dropped.
