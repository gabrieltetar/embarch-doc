# 236 — a Test-run publish restores a swept run's files before it republishes

**State:** done — Test-run publish restores a swept run from the earlier zip through core 168 route; mock Core only
**Source:** Linear EMB-660; `embarch-core` decision 168 (`embarch-core/decisions/test-run-restore.md`); `embarch-api` decision 126 (`embarch-api/decisions/publish-revisions.md`).
**Issue:** EMB-660
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`embarch-core` now takes a swept Test run's files back through `PUT /test-runs/{run_id}/restore/{*name}` (decision 168): first the earlier revision's `manifest.dsse.json`, accepted only if its SHA-256 is the `manifest_sha256` of a `published` run-log entry naming that `run_id`, then each subject that manifest lists (`result.json`, `test-run.dsse.json`, `studies/<study_id>/<name>`) at the digest it names. `run.json` is checked and not written. A forged manifest, an unlisted name or a wrong digest is a `422`, a file before any manifest a `409`, a malformed name a `400`; nothing is written on a refusal. Until every listed file is back, `report-data`, `publish` and the pending-file route answer `409` naming the first missing file.

`embarch-api`'s Study publish already answers that `409` from the earlier revision's zip (decision 126, `src/publish.rs`). Its Test-run publish (`src/publish_test.rs`) does not, so a Test run whose studies the retention sweep took cannot be republished from the CLI or the MCP tool.

- When Core's Test-run `report-data` or `publish` answers the swept-run `409` and the caller names the earlier revision's zip, send its `manifest.dsse.json` first, then each subject the manifest lists, to the restore route, then retry once.
- Reuse the Study restore's zip reading where it fits. A new `embarch-core-client` method is additive only: no existing type or signature changes shape.
- A refusal from Core is reported with Core's status and words, and nothing is retried after it.

## Done when

- [x] Against a fake Core that answers the swept-run `409`, publishing with the earlier zip restores its manifest and files and republishes as revision 2 naming revision 1.
- [x] A zip whose manifest Core refuses is reported with Core's words, and nothing is retried.
- [x] The Test-run publish row in `embarch-doc/embarch-api/interfaces/` describes the step and cites `embarch-core` decision 168.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

`embarch-core-client` is a shared crate: keep the change additive, and say in your report which consumers build it (`embarch-ui`, `embarch-umbrella`) and whether their lockfiles move. Decisions near their limit, do not grow them: `lease#90` (over), `test-plans#134` (over), `ledger#98` (15 B left), `bench-exchange#89` (122 B), `verify-test-run#146` (158 B), `failure-reporting#67` (192 B). If 126 cannot take the change within its limit, write a new decision beside it and point to it. No file in `embarch-doc/embarch-api/` is in reserve; if your work pushes one in, file `tasks/api/<NNN>-compact-api.md` in the same commit. A resumed pair (`embarch-core` decision 153) is out of scope: `core/205` is changing how a pair publishes in the same leg, so do not code against a two-run manifest.
