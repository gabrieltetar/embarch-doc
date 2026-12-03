# 238 — The Core client discards a study and reads its run log

**State:** claimed by agent/api/238-core-client-discards-a-study-and-reads-its-log, 2026-12-03 12:05
**Source:** Linear EMB-664; `tasks/ui/142` (blocked on these two calls); `embarch-core` decision 112.
**Issue:** EMB-664
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`embarch-core` decision 112 serves `POST /study/{study_id}/discard` (deletes the run's `streams/`, appends a `discarded` run-log entry carrying the asking token's scope; only the person's token may discard a run that failed, errored, timed out, was inconclusive or was published) and `GET /study/{study_id}/log` (the run's entry, its latest publish and its discard). Routes: `embarch-core/src/api.rs`; handlers `study_log_handler` and `discard_handler` in `embarch-core/src/run_log.rs`.

`embarch-core-client` (`embarch-api/crates/embarch-core-client/src/client.rs`) has neither call, and `CoreClient::base_url` and `dispatch` are `pub(crate)`, so `embarch-ui` cannot make them without a second HTTP client.

When this is done, `CoreClient` has:

- `discard_study(&self, study_id: &str)`: sends `POST /study/{study_id}/discard` with the client's own bearer and returns Core's JSON; a refusal comes back as `embarch-core returned {status}: {body}`, the way `test_run_go` reports one.
- `study_log(&self, study_id: &str)`: sends `GET /study/{study_id}/log` and returns Core's JSON.

Both keep the client's `base_url = "auto"` and token discovery as every other method does. No MCP tool or CLI verb calls `discard_study` in this unit: the agent-side discard is EMB-605's, with its own gate.

## Why now

`tasks/ui/142` (the study card's Discard action and the study view's "captures discarded" line) is blocked on exactly these two methods, and EMB-605 will need `discard_study` too.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01). What `test_run_go` says in its doc comment about being the person's surface goes in `embarch-api`'s docs for these two methods, not in the source.
- `embarch-api` decisions near their size limit: `lease` 90 (504 B over), `test-plans` 134 (231 B over), `ledger` 98 (15 B left), `bench-exchange` 89 (122 B), `verify-test-run` 146 (158 B), `failure-reporting` 67 (192 B). Do not grow any of them; if a decision is needed, put it where there is room and say where in your report.
- `tasks/ui/142`'s `Unparks when:` names this task; the supervisor updates it at the fold. Do not edit it.

## Done when

- [ ] `CoreClient::discard_study` and `CoreClient::study_log` exist, with tests against a stub Core showing the bearer each sends and a refusal's text (`403` and `409` for the discard).
- [ ] No MCP tool or CLI verb calls either method.
- [ ] `embarch-api`'s docs name both methods and say the discard is the person's surface until EMB-605.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
