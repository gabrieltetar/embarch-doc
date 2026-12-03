# 204 — a published Test run the sweep took can be restored and republished

**State:** claimed by agent/core/204-a-swept-test-run-can-be-restored-and-republished, 2026-12-03 03:37
**Source:** Linear EMB-634; decisions 120 (`embarch-core/decisions/publish.md`) and 149 (`decisions/test-run-publish.md`); `embarch-core/open.md` ("Publish, not yet complete").
**Issue:** EMB-634
**Scope:** core
**Hardware:** none
**Owner:** no

## What

Decision 120 restores a swept Study run through `PUT /study/{id}/restore/manifest.dsse.json` and `PUT /study/{id}/restore/{name}`, each file checked against a manifest whose hash a `published` run-log entry holds; `report-data` and `publish` then run unchanged. Decision 149 refuses a Test run whose studies the sweep took, "not restored". `src/test_publish.rs` `ended_run` answers `409`, tested by `a_run_that_has_not_ended_is_unknown_or_conflicts_and_a_swept_study_is_refused`.

- A Test-run restore under `/test-runs/{run_id}/restore/…`: first the earlier revision's manifest, accepted only if its SHA-256 is the `manifest_sha256` of a `published` entry naming this `run_id`; then each file the manifest lists as a subject (`run.json`, `result.json`, `test-run.dsse.json`, and each study's Core files under `studies/<study_id>/`), checked by digest as 120 does.
- `test_report_data` and `publish_run` then read the restored files; a half-restored run answers `409` naming the first missing file.
- Write the routes in `embarch-doc/embarch-core/interfaces/test-runs.md`; decision 149 says the restore is built. `embarch-api`'s side is a separate unit once these routes exist; do not touch it.

## Done when

- [ ] A unit test publishes a Test run, sweeps it, restores its manifest and files through the new routes, and republishes it as revision 2 naming revision 1.
- [ ] A forged manifest, a file not listed as a subject and a wrong digest are each refused with nothing written.
- [ ] `report-data` on a half-restored Test run answers `409` naming the missing file.
- [ ] Decision 149 and `interfaces/test-runs.md` describe the restore.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

`embarch-core/interfaces/hardware.md` is in reserve (11,112 of 12,288 B) and filed against `tasks/core/201-compact-core.md` (open); leave it alone unless a route must be listed there. Decisions over their limit: `signing#110`, `analog-capture#127`, `host-study#95`, `definitions#133`, `lease#93`, `stopping-a-study#128`; near it: `run-log#111` (120 B left), `test-run-go#135` (132 B), `call-log#122` (141 B). Do not grow them; if 149 or 120 cannot take the change within their limits, write a new decision beside 149 and point to it. Add the new routes to both route tables in `src/api.rs` the way `core/203` did, and to the documented route count if Core keeps one. If your work pushes a file into reserve, file `tasks/core/<NNN>-compact-core.md` in the same commit.
