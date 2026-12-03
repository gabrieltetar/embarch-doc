# 239 — Test-run verify checks a resumed pair's zip

**State:** done — verify checks a resumed pair (decision 158); publish tells the earlier run 409 from the sweep
**Source:** Linear EMB-662; `embarch-core` decision 149 and `interfaces/test-runs.md` (the pair layout); `embarch-api` decisions 146 and 156.
**Issue:** EMB-662
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`embarch-core` publishes a resumed Test run and every interrupted run it picked up from as one zip under the later run's id (decision 149, `embarch-core/interfaces/test-runs.md`). The later run's files keep their names; each earlier run adds `resumed/<run_id>/run.json`, `resumed/<run_id>/result.json` (when it has one), `resumed/<run_id>/test-run.dsse.json` and its `studies/<study_id>/...` files. `report-data.json` gains `resumed_runs [{run_id, record_sha256}]` and a `judged_by_run` per test, only when the run has `resumes`.

`embarch-api`'s Test-run verifier (`src/verify_test.rs`, decision 146) knows only a single run's layout. When this is done:

- `verify` checks each `resumed/<run_id>/test-run.dsse.json` and `result.json` the way it checks the later run's, checks each earlier record against `resumed_runs[].record_sha256`, and checks that every test's `judged_by_run` names a record in the zip. A mismatch fails naming the file.
- A run with no `resumes` verifies exactly as today.
- The Test-run publish (`src/publish_test.rs`, decision 156) puts every `resumed/` file the manifest lists into the zip; confirm it does, and fix it if not.
- Since `core/206` (`embarch-core` `91a5867`), `report-data` and `publish` for the **earlier** run of a pair already published under its later run answer `409` naming the later run. The Test-run publish reads any `409` from `report-data` as the retention-sweep case and, with an earlier zip on disk, restores files before showing Core's refusal. Tell the two apart, so that refusal is shown without a restore. Decision 156's line saying a resumed pair publishes one run is stale since `core/205`; correct it.

Restoring a swept pair (decision 156, `embarch-core` 168) is out of scope unless it falls out for free.

## Why now

Core builds the pair's zip today and nothing on the person's side checks it, so the person whose Test run a Core restart cut in two has one signed report that `verify` cannot vouch for.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01).
- `embarch-api` decisions near their size limit: `verify-test-run` 146 has 158 B left, so a new decision beside it is likely; `lease` 90 (504 B over), `test-plans` 134 (231 B over), `ledger` 98 (15 B), `bench-exchange` 89 (122 B), `failure-reporting` 67 (192 B). Do not grow any of them; say in your report where a new decision went.
- `embarch-core`'s docs are not yours: read decision 149 (`embarch-core/decisions/test-run-publish.md`) and `interfaces/test-runs.md` for the layout, and put anything they get wrong in your report.

## Done when

- [x] Against a fixture pair zip built to Core's layout, `verify` passes, and fails naming the file when an earlier run's record, its `result.json` or a `judged_by_run` does not match.
- [x] A single run's zip verifies as before (existing tests unchanged).
- [x] Publishing a pair against a fake Core produces a zip holding every `resumed/` file the manifest lists.
- [x] A `409` naming a later run is shown without restoring files; the swept-run `409` behaves as before.
- [x] `embarch-api`'s decisions and `interfaces/verify.md` describe the pair check.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
