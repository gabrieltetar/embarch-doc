# 245 — decision 162 says what Core writes into a Test run's record

**State:** claimed by agent/api/245-decision-162-says-what-a-test-run-record-carries, 2026-12-03 15:13
**Source:** `embarch-api/decisions/verify-report.md` decision 162 — "**[Assumed]** that Core writes `observed.statement` into a Test run's record: this unit did not read Core"; `embarch-core` decision 170 (`core/211`) found a Test run's signed record carries no `observed.statement` (`test_run_record.rs`).
**Scope:** api
**Hardware:** none
**Owner:** no

## What

Decision 162 marks as assumed the one fact the next unit established the other way: `core/211`, landed with `api/244` on 2026-12-03, read Core's Test-run record and found no `observed.statement` in it, and Core's decision 170 says a Test run keeps today's label through the same helper. Read `embarch-core`'s `src/test_run_record.rs` (and wherever it builds `observed`) yourself, then rewrite 162's Test-run sentence to say what Core writes today, citing core decision 170: a Test run's record has no `observed.statement`, so `verify` always takes the absent-key path for a Test run and keeps today's shape and label, and the present-key path for a Test run is reachable only once Core writes one. Drop the `[Assumed]` mark only for what you read in Core's source; anything you could not confirm keeps a mark that says what is unread.

## Why now

The log's handoff for `api/244` (2026-12-03 14:51) named this as the next `api` unit touching verify. An assumption that reads as "Core writes X" when Core does not is the shape `embarch-decision-reversals.md` collects; if you judge it belongs there, write a `status.d/` fragment for it rather than editing that file.

## Done when

- [ ] Decision 162's Test-run sentence states what Core's Test-run record carries, citing core decision 170 and the Core source file you read, with no `[Assumed]` on a fact you confirmed.
- [ ] No code change is expected. If reading Core shows `verify`'s Test-run path is wrong rather than its decision text, stop, say so in this file, and leave it `open` for a unit with a code worktree.
- [ ] Gate green; `changelog.d/` fragment dropped.

Reserve note: `embarch-api/decisions/verify-report.md` is 8,921 of 12,288 B, not in reserve. Near their per-decision limit in `api`: `verify-test-run#146` (94 B left), `lease#90` and `test-plans#134` (already over); leave them alone.
