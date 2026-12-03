# 211 — Publish labels a person's acts by Core's mode and the container statement

**State:** done — attestation takes the record statement and the log; decision 170; unit-tested
**Source:** Linear EMB-454; `embarch-core` decisions/publish.md (the attestation paragraph and its `[Assumed]` line); `notes/hil/06-report-and-publish.md`, "The audit appendix"; `embarch-core/interfaces/signing.md`'s `observed.statement` and `observed.changed_during_run`.
**Issue:** EMB-454
**Scope:** core
**Hardware:** none
**Owner:** no

## What

A report's attestation label is one of a closed list (`notes/hil/06`): "passkey"; "person-scoped token, agent in a container (the engineer's statement)"; "person's acts not protected"; "agent-scoped only". `attestation(person_acted, observed)` in `src/publish.rs` gives only the last two, and `decisions/publish.md` says the labels needing a container statement are not reachable. The signed record already carries what the third label needs: `observed.mode`, the statement in force when the run began (`observed.statement`, `{seq, agent_in_container, date}` or `null`) and the statement entries made during the run (`observed.changed_during_run`).

This unit is the `embarch-core` half of a pair. **`api/244` is the `embarch-api` half (`verify` checks 5 and 6, the report's first page and appendix), dispatched in the same wave and landed together with this one by the supervisor.** Do not wait on it and do not reach into `embarch-api`: both halves implement the rule below, which is identical in both task files, and nothing else.

When this is done, `report-data.json`'s attestation is built by the rule below, for a Study's publish and, where its record allows, a Test run's (`src/test_publish.rs` uses the same `attestation`).

## The rule (identical in `api/244` and `core/211`)

- It applies to an attestation whose signed record's `observed` has a `release` key (the `{label, core_mode, release, reason}` shape from EMB-332). A record with no `observed.release` keeps today's shape and label rule, unchanged.
- The attestation gains `statement`: present exactly when the record's `observed` has a `statement` key; `{agent_in_container, date}` copied from `observed.statement` (its `seq` dropped), or `null` when `observed.statement` is `null`. Absent when the record has no `statement` key (sealed before `core/202`).
- The label:
  - no act was the person's (the go, the publish, an adoption, a declaration: today's `person_acted`): `agent-scoped only`;
  - an act was the person's, and all of these hold: `observed.mode` is `service`; `observed.statement` is not `null` and its `agent_in_container` is `true`; `observed.changed_during_run` is `[]`; and the last `statement` entry in the run log before the publish's own entry is the one `observed.statement.seq` names: `person-scoped token, agent in a container (the engineer's statement)`;
  - otherwise: `person's acts not protected`, with a `reason` naming the first condition that failed, in this order: a development Core; no container stated; the statement changed during the run; the statement changed before the publish.
  - `passkey` stays unreachable.
- `reason` stays Core's wording and is not compared by `verify` (`embarch-api` decision 124). The label and `statement` are compared, and a differing key is named (`attestation.statement`).
- No `schema` bump. A zip whose record carries `observed.statement` but whose `report-data.json` has no `attestation.statement` (published by a Core between `core/202` and this pair) fails `verify`'s check 6 naming `attestation.statement`: the same accepted cost `embarch-api` decision 124 records for `observed.call_log`.
- A Test run's attestation goes through the same helper. It follows this rule only if a Test run's signed record carries `observed.statement`; if it does not, a Test run keeps today's shape and label, and your decision says which it is.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01).
- `report-data.json` is recomputed byte for byte at publish, so the new inputs (the record's `observed`, the run log up to the publish) must be the ones `publish` already reads; it carries no clock and no log head, and must not start to.
- Decision entries over their size limit: `signing` (110, 2,616 B over), `analog-capture` (127), `host-study` (95), `definitions` (133), `lease` (93), `stopping-a-study` (128); near it: `run-log` (111, 120 B left), `test-run-go` (135, 132 B left). Do not grow any of them. `decisions/publish.md` has room for the new decision; replace its `[Assumed]` line rather than adding beside it.
- `embarch-core/spec.md` is in reserve with its compaction `tasks/core/210` parked; do not grow it. `decisions/test-run-publish.md` is in reserve with `tasks/core/207` open; do not grow it either: a Test-run sentence goes in your new decision.

## Done when

- [x] `attestation` takes Core's mode, the record's statement and the person's acts; one test per label and per "not protected" reason (a development Core, no container stated, changed during the run, changed before the publish).
- [x] A record with no `observed.statement` key gets no `attestation.statement` and today's label; a record with no `observed.release` keeps the milestone-1 shape; both tested.
- [x] A new decision in `decisions/publish.md` records the rule; `interfaces/publish.md`'s attestation shape lists `statement` and the third label.
- [x] Gate green (`../../embarch-fleet/gate.md`, the native Windows build recorded as a debt), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Hardware-verification debt

None for hardware. Native Windows build of `embarch-core` not run (hidapi `build.rs` on Linux; worktree symlinks on Windows). A real service Core's publish after a statement entry is not run; the unit tests cover the rule.
