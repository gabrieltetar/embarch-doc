# embarch-core decisions: A swept Test run is restored and republished

**Status:** active, 2026-12-03 (`tasks/core/204`, EMB-634; decision 149 refused it, 120 is the Study's). Index: [../decisions.md](../decisions.md). Surface: [../interfaces/publish.md](../interfaces/publish.md). Builds on [publish.md](publish.md) (120: not grown) and [test-run-publish.md](test-run-publish.md) (149: not grown).

### 168 — `PUT /test-runs/{run_id}/restore/{name}` hands a swept Test run's files back, under 120's checks

**The route** (`test_restore_handler`, `src/test_publish.rs`; either token, lease-open) is 120 over a Test run's files. The manifest first: `manifest.dsse.json` is accepted only if its SHA-256 is the `manifest_sha256` of a `published` entry naming this `run_id`, and is staged under `test-runs/<run_id>.publish/restored/<sha>.json`. Then each file a staged manifest names as a subject (`result.json`, `test-run.dsse.json`, `studies/<study_id>/<name>`), accepted only at the digest it names and written where Core keeps it: a study's file into that study's run directory, the other two beside the run's record. `run.json` is checked against its digest and **not written**, since `report-data` rebuilds it from the prepared record. Nothing is written for a refusal.

**Refused:** `404` a run Core never prepared or never ended; `400` a name that is not a plain relative path; `422` a manifest the log never recorded for this run, a name no staged manifest lists (a stray file, a study the run did not make), a wrong digest, or one of the five publish files; `409` a file before any manifest was accepted.

**A half-restored run** is `409` at `report-data`, `publish`, and the pending-file route, naming the first file of the latest staged manifest, in its order, that is not on disk: `ended_run` checks that before anything else of the studies. With no manifest staged a swept run keeps 149's `409` naming the study, now saying what to hand back. Restoring the same files again is harmless.

**After the restore** `report-data` and `publish` run unchanged: the second publish is revision 2 and names revision 1 and its manifest hash. The sweep takes only a study's directory, so `result.json` and the record are normally still there and restoring them is a match, not a write. **A resumed pair** restores through the later run's id, since the earlier run's files are subjects of its manifest ([149](test-run-publish.md)); no test restores one. `embarch-api` sends a single run's files from the earlier zip (its decision 156).

**Measured:** unit tests over the real routes: a published, swept run (studies, result and record gone) is restored from its kept manifest and files and republished as revision 2 naming revision 1; a forged manifest, an unlisted file, a wrong digest and a publish file are refused with nothing written; `report-data` on a half-restored run names the first missing file. **Not run:** a real Test run swept by retention, the native Windows build.
