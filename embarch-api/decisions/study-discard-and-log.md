# embarch-api decisions: discarding a study and reading its run log

**Status:** active, 2026-12-03 (EMB-664, `tasks/api/238`).

Decision 157. Index: [../decisions.md](../decisions.md). Core's routes: [core 112](../../embarch-core/decisions/run-log.md). Interface: [../interfaces/studies.md](../interfaces/studies.md).

### 157 - `CoreClient::discard_study` and `study_log` are the person's surface; no MCP tool or CLI verb calls them

`discard_study(study_id)` sends `POST /study/{study_id}/discard` with the client's own bearer and returns Core's JSON; `study_log(study_id)` sends `GET /study/{study_id}/log` and returns Core's JSON (the run's entry, its latest publish and its discard). Both resolve `base_url = "auto"` and the token as every other method does, and the id is percent-encoded. A refusal is `embarch-core returned {status}: {body}`, as `test_run_go` reports one: Core answers `403` to the agent's token for a run that failed, errored, timed out, was inconclusive or was published, `409` for a run still running or already discarded, and `404` for a run its log does not have (the tests stub the `403` and the `409`).

**The discard is the person's surface until EMB-605.** That names the caller, not the token: Core 112 still lets the agent's token discard a clean, unpublished run. The first caller is `embarch-ui`, through the client crate, so the UI needs no second HTTP client. `tests/run_test_cli.rs` fails if `src/tools.rs`, `src/cli.rs` or `src/hil_run.rs` names `discard_study`, the way it does for `test_run_go`. EMB-605 adds the agent-side discard with its own gate and lifts that guard for the call it adds.

**Pinned by** `tests/core_client_http.rs` against a mock Core: each call's route and bearer, the `403` and `409` texts of a discard, and the bearer sweep naming both routes. **Not verified:** against a real Core.
