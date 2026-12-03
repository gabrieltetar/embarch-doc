# 200 — Core keeps the engineer's statement of where the agent runs

**State:** done — statement routes, run-log entry and /status field built; decision 165
**Source:** Linear EMB-468, found while planning the HIL standalone container pass from `notes/hil/14-implementation-plan.md`.
**Issue:** EMB-468
**Scope:** core
**Hardware:** none
**Owner:** no

## What

A person-scoped token proves the person only where the agent cannot read it, so the report's label rests on the engineer's statement that the agent runs in a container: a person's act, kept by Core with its date (`notes/hil/12-prevention.md`, the boundary's last rule; `notes/hil/06-report-and-publish.md`, "The audit appendix" and "Attestation"). Core has no route or run-log entry for it today: `src/run_log.rs` holds `run`, `adopted` and others, and `attestation()` in `src/publish.rs` picks its label only from whether a person acted.

Add the statement, following the issue's direction (plan choices 12, 13 and 26):

- `GET /statement` (either token, not lease-gated): `{stated: true, agent_in_container, date, seq}` or `{stated: false}`.
- `GET /statement/card` (person token; the agent's gets 403): the current statement, the exact text the person states ("Every LLM agent that reaches this Core runs in an EmbArch container, with no read-write path into anything the host runs"), and a single-use nonce from T.12's issuer (EMB-363; find it by `nonce` in `src/confirmations.rs` and `src/token_store.rs`).
- `PUT /statement` `{agent_in_container, nonce}` (person token; the agent's gets 403; a used or expired nonce refused): appends a run-log entry `type: "statement"` with `agent_in_container`, the stated text's SHA-256, `scope: "person"` and Core's time, chained like every entry. Clearing is the same entry with `false`.
- `/status` carries `statement` in the same shape as `GET /statement`.
- Accepted on every Core; whether the report may lean on it is the label's business, not this task's.
- Where a passkey is registered, a change of statement will one day take a touch: the decision says so, and nothing here builds it.

Patterns to follow: `adopt` in `src/run_log.rs` for an entry carrying a scope; `discard_handler` there for 403 by scope (decision 112); `Scope` in `src/token_store.rs`; the route table and `StatusResponse` in `src/api.rs`.

## Why now

Six Fleet Ready issues wait on this one, directly or through EMB-456 and EMB-452: the person's terminal path, the UI's card, the signed record and the report label all read the statement Core does not yet keep.

## Done when

- [x] The agent's token is refused 403 on `GET /statement/card` and `PUT /statement`.
- [x] A put with a fresh nonce appends one chained entry; the same nonce again is refused.
- [x] The chain recomputes over a log holding statement entries.
- [x] `/status` and `GET /statement` show the latest entry, or `stated: false`.
- [x] A new decision in `embarch-core/decisions/run-log.md`, the entry's shape in `interfaces/run-log.md`, and decision 109's list of what is refused by scope (`decisions/auth.md`) give the routes and the entry.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped. The native Windows build of `embarch-core` is a debt for the owner, recorded here.

## Dispatch note

No `embarch-core` file is in size reserve. Decisions over or near their limit, if you edit one: `run-log#111` 120 B left (write the statement as a new decision rather than amending 111), `lease#93` -144 B, `definitions#133` -233 B, `signing#110` -2615 B, `test-run-go#135` 132 B, `call-log#122` 141 B. If your work pushes a file into reserve, file `tasks/core/<NNN>-compact-core.md` in the same commit.

## Debts

- **Native Windows build of `embarch-core` not run** (owner's, per the gate): build from the main checkout with Windows `cargo.exe` after landing. The change is portable Rust, no platform code.
