# 240 — An agent and the person can discard a study's captures

**State:** done — discard-study verb and discard_study tool, --as-person act, guard narrowed, decision 159; mock Core only
**Source:** Linear EMB-605; `embarch-core` decision 112 (`embarch-core/decisions/run-log.md`); `embarch-api` decision 157 (`decisions/study-discard-and-log.md`); `embarch-core/open.md`.
**Issue:** EMB-605
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`embarch-core` decision 112 serves `POST /study/{study_id}/discard`: it deletes every file under the run's `streams/` and appends a `discarded` run-log entry, keeping `events.json`, `study.json`, the record and the capture hashes. Either token may discard a run that ended clean and that no publish rests on; only the person's token may discard a failed, errored, timed-out or inconclusive run, or a published one, and the agent's token gets `403` with plain text naming the cause. `CoreClient::discard_study` exists since `api/238` (decision 157), and `embarch-ui` calls it from a finished study's card since `ui/142`. Nothing in `embarch-api` itself reaches it.

When this is done:

- A CLI verb `discard-study <study_id>` and an MCP tool `discard_study` (`src/tools.rs`) call `CoreClient::discard_study` with the agent's token and print Core's entry on success. The tool's description says what is deleted (the run's `streams/` files), what stays (the run-log entry, `study.json`, `events.json`, the record and the capture hashes), and that a refused discard deletes nothing.
- A `403`, `404` or `409` from Core reaches the caller with Core's text unchanged and a non-zero exit (an error result for the tool).
- `embarch-api --as-person discard-study <id>` is admitted by `run_as_person` (`src/cli.rs`, which today admits only `identity_act::IdentityAct` commands, decision 143): it shows the act, sends nothing without a typed `yes`, and sends with the person's token after one. Record this as a person act beside the identity acts in `embarch-api`'s decisions.
- **`tests/run_test_cli.rs`'s guard that fails when `src/tools.rs`, `src/cli.rs` or `src/hil_run.rs` names `discard_study`** (added by `api/238`, decision 157 says why) is lifted for the calls this unit adds, and only for them: keep whatever still guards against an unreviewed caller, or replace it with a test of the new route. Decision 157's sentence about the guard is amended to match.

## Why now

Decision 157 and `embarch-core/open.md` both record that no agent-side verb reaches Core's discard; `notes/hil/13-research-phase.md` makes the discard the research phase's way to drop a scan nobody will cite.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01).
- `embarch-api` decisions near their size limit: `lease` 90 (504 B over), `test-plans` 134 (231 B over), `ledger` 98 (15 B left), `verify-test-run` 146 (94 B), `bench-exchange` 89 (122 B), `failure-reporting` 67 (192 B). Do not grow any of them; put a new decision where there is room and say where in your report.
- `embarch-core/open.md`'s discard bullet (which now says the UI calls it and no agent-side verb does) is another sub-project's file: say what changed in a `status.d/` fragment, do not edit it.
- Core's routes and answers are read-only reference: `embarch-core/src/run_log.rs` `discard_handler`. The pattern for a CLI verb and tool calling Core: `cancel_study` in `src/main.rs` `Commands`, `src/cli.rs` `run_command` and `src/tools.rs`.

## Done when

- [x] Against a mock Core, `embarch-api discard-study <id>` and the `discard_study` tool send `POST /study/<id>/discard` with the agent's token and print Core's entry on success.
- [x] A mock `403` reaches the caller with Core's text unchanged and a non-zero exit; `404` and `409` likewise.
- [x] `embarch-api --as-person discard-study <id>` shows the act, sends nothing without a typed `yes`, and sends with the person's token after one.
- [x] `embarch-api`'s spec and interfaces list the verb and the tool; the person act is a decision; decision 157's guard sentence matches the code.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
