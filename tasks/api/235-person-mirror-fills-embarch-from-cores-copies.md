# 235 — `embarch-api person mirror` fills the person's `embarch/` from Core's copies and the agent's outbox

**State:** done — person mirror built: Core definitions, results, call log and outbox through the confined writer; mock Core only
**Source:** Linear EMB-458; `notes/hil/12-prevention.md` ("The repo is the boundary's one door"); decision 132 (`embarch-api/decisions/person-mirror.md`); `embarch-core` decision 167 (`GET /definitions`).
**Issue:** EMB-458
**Scope:** api
**Hardware:** none
**Owner:** no

## What

In the container topology the agent's studies, tests and plans live in its clone, and a git fetch carries no `embarch/`. Nothing in the person's account writes the person's `embarch/`. Decision 132 built the confined writer (`src/person_writer.rs`) ahead of any command that uses it; `core/203` landed `GET /definitions` (`[{hash, kind, name, scope, time, run_ids}]`), and `GET /definitions/{hash}` already exists.

- `embarch-api person mirror [--repo <path>]` under the `person` verb (`src/person_cli.rs`), refused in container mode through `container::detect` before any token is read.
- **From Core:** `GET /definitions`, then each definition of a kind the writer knows by `GET /definitions/{hash}`, written through the writer under its name. A name already holding other bytes: show the diff, write on a typed `yes`.
- **Result mirrors:** the test results (the test-ledger renderer) and the live log (the `call-log` renderer, `src/live_log.rs`) written from Core's logs into the person's `embarch/` through the writer.
- **From the outbox** (`<exchange>/outbox/embarch/`, plan choice 2 in `notes/hil/14-implementation-plan.md`): new lines of `atlas/measured.jsonl` and new or changed `topologies/*.json`, shown as a diff and written through the writer on a typed `yes`. Any other outbox file is ignored and named. Nothing from the outbox or Core is run.
- Amend decision 132's file or add a decision beside it, and document the subcommand as a row in `interfaces/tools-person.md` (the `person` verb's table since `api/233`).

## Done when

- [x] Against a fake Core and a temp outbox, a study, a test, a plan, the test results and the live log land in the person's `embarch/`.
- [x] A conflicting name and an outbox change each show a diff; without a typed `yes` nothing is written.
- [x] An outbox file of an unknown kind is ignored and named.
- [x] In container mode the subcommand refuses.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

New client methods for `GET /definitions` go in the shared crate `embarch-core-client` and must be additive: nothing another consumer builds against may change shape. The supervisor reads that diff before merging. Decisions near or over their limit: `lease#90` (504 B over), `test-plans#134` (231 B over), `ledger#98` (15 B left), `bench-exchange#89` (122 B left), `verify-test-run#146` (158 B left), `failure-reporting#67` (192 B left); do not grow them. No api doc is in reserve. If a plan choice the issue cites is not settled in `notes/hil/`, take the narrowest reading, record it in your decision, and say so in your report. If your work pushes a file into reserve, file `tasks/api/<NNN>-compact-api.md` in the same commit.
