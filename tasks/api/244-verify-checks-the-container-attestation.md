# 244 — `verify` and the report check the container attestation label

**State:** done — verify recomputes the container attestation; decision 162; both copies land with core/211
**Source:** Linear EMB-454; `embarch-api` decision 124 (`decisions/verify-report.md`); `notes/hil/06-report-and-publish.md`, "The audit appendix" and "Verify"; `embarch-core/interfaces/signing.md`'s `observed.statement` and `observed.changed_during_run`.
**Issue:** EMB-454
**Scope:** api
**Hardware:** none
**Owner:** no

## What

A report's attestation label is one of a closed list (`notes/hil/06`): "passkey"; "person-scoped token, agent in a container (the engineer's statement)"; "person's acts not protected"; "agent-scoped only". Core picks between the last two from whether a person acted, and `verify` checks 5 and 6 recompute exactly that (`src/verify_report.rs`, `attestation_claim`; `src/verify_test.rs`, `attestation_label`). Core's signed record already carries the engineer's container statement in force when the run began (`observed.statement`, `{seq, agent_in_container, date}` or `null`) and the statement entries made during the run (`observed.changed_during_run`).

This unit is the `embarch-api` half of a pair. **`core/211` is the `embarch-core` half, dispatched in the same wave and landed together with this one by the supervisor.** Do not wait on it and do not reach into `embarch-core`: both halves implement the rule below, which is identical in both task files, and nothing else.

When this is done, `verify` checks 5 and 6 recompute the label and the new `attestation.statement` by the rule below from the signed record and the run log's segment, check 5 compares the report's first-page attestation line with the recomputed label, and the report's first page and the appendix (`src/publish_report.rs`) print the statement with its date.

## The rule (identical in `api/244` and `core/211`)

- It applies to an attestation whose signed record's `observed` has a `release` key (the `{label, core_mode, release, reason}` shape from EMB-332). A record with no `observed.release` keeps today's shape and label rule, unchanged.
- The attestation gains `statement`: present exactly when the record's `observed` has a `statement` key; `{agent_in_container, date}` copied from `observed.statement` (its `seq` dropped), or `null` when `observed.statement` is `null`. Absent when the record has no `statement` key (sealed before `core/202`).
- The label:
  - no act was the person's (the go, the publish, an adoption, a declaration: today's `person_acted`): `agent-scoped only`;
  - an act was the person's, and all of these hold: `observed.mode` is `service`; `observed.statement` is not `null` and its `agent_in_container` is `true`; `observed.changed_during_run` is `[]`; and the last `statement` entry in the run log before the publish's own entry is the one `observed.statement.seq` names: `person-scoped token, agent in a container (the engineer's statement)`;
  - otherwise: `person's acts not protected`, with a `reason` naming the first condition that failed, in this order: a development Core; no container stated; the statement changed during the run; the statement changed before the publish.
  - `passkey` stays unreachable.
- `reason` stays Core's wording and is not compared (decision 124). The label and `statement` are compared, and a differing key is named (`attestation.statement`).
- No `schema` bump. A zip whose record carries `observed.statement` but whose `report-data.json` has no `attestation.statement` (published by a Core between `core/202` and this pair) fails check 6 naming `attestation.statement`: the same accepted cost decision 124 records for `observed.call_log`.
- A Test run's attestation goes through the same helpers. It follows this rule only if a Test run's signed record carries `observed.statement`; if it does not, a Test run keeps today's shape and label, and your decision says which it is.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01). Clap `///` help text on a subcommand or flag is the file's convention and is allowed.
- Decision entries at or over their size limit: `lease` (90, 504 B over), `test-plans` (134, 231 B over); near it: `verify-test-run` (146, 94 B left), `ledger` (98, 15 B left). Do not grow 146: put any Test-run sentence in your new decision. `decisions/verify-report.md` has room for the new decision, which amends 124 by pointer.
- `embarch-api/interfaces/studies.md` is in reserve (11,110 of 12,288 B) with its compaction `tasks/api/241` open; do not grow it. `interfaces/verify.md` (rows 5 and 6, and the Test-run row) is where the shape is documented.
- The verifier recomputes; it does not call Core's builder (decision 124). Build your fixtures in the tests, as the existing ones are.

## Done when

- [x] One fixture publish per label and per "not protected" reason (a development Core, no container stated, changed during the run, changed before the publish), each passing checks 5 and 6.
- [x] The same zip with `attestation.statement.date` altered in `report-data.json` fails check 6, naming `attestation.statement`.
- [x] A milestone-1 fixture zip and an EMB-332-shape zip whose record has no `statement` key still pass.
- [x] The report's first page and the appendix print the statement with its date, and `verify` holds the first page's attestation line, statement included, to the recomputed one (the issue names check 5; decision 124 already holds the PDF's label in check 6, so keep it in one check and say which).
- [x] A new decision records the rule and amends 124 by pointer; `interfaces/verify.md` rows 5 and 6 match.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Notes

- The PDF is held in check 6 (the label and statement row anywhere, the whole line on page 1 of a generated report), not check 5; check 5 recomputes the label only (decision 162).
- A Study's own `report.typ` has no embarch first page, so only its appendix prints the statement.
- A Test run follows the rule through the shared helpers when its record carries `observed.statement`; whether Core writes it there was not checked (`[Assumed]`), and the Test-run path is tested only with the key absent.
- Debt: none for hardware; pair with core/211 must agree on the first-page line shape only in what each prints, not in what verify checks.
