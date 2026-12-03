# 202 — A run's signed record names the container statement in force

**State:** done — observed.statement and changed_during_run sealed into the run record (decision 166); hardware none; native Windows build debt for the owner
**Source:** Linear EMB-452; `notes/hil/12-prevention.md` (the report "says what Core saw, not where the agent ran", the label carrying "the engineer's statement ... shown with its date"); `notes/hil/06-report-and-publish.md` ("Publish": `report-data.json` is written from Core's run log and signed records).
**Issue:** EMB-452
**Scope:** core
**Hardware:** none
**Owner:** no

## What

Core keeps the engineer's statement of where the agent runs as a chained run-log entry `type: "statement"` (decision 165, `core/200`; `run_log.rs` `statement`, `statement_view`). A run's signed record does not carry it: `seal` writes `predicate.observed` with `image_status`, `declarations` and the call-log range, and `SealJob` carries the kind, the build claims, the submitting scope and the call log as the run began (`src/signing.rs`). The report's label is decided from the signed records, so the statement in force during a run has to be in that run's record, not looked up at publish.

- `SealJob` gains `statement`: the latest statement entry when the run begins, as `{seq, agent_in_container, date}`, or none. Both kinds build it where they build their `SealJob` (`src/study.rs`, `src/host_study.rs`).
- At seal, `observed.statement` holds it, plus `changed_during_run`: the seqs of any statement entry between the run's first and last run-log seq, empty when there is none.
- A record sealed with no statement in force carries `observed.statement: null`; a record sealed before this change has no field. Both read as "none stated", and an older record still verifies.
- The record's subject list is unchanged.

## Why now

The container-statement chain is being built issue by issue; Core's statement landed in `core/200`, and the report label (EMB-454) waits on this field.

## Done when

- [x] A fixture run with a statement made before it seals `observed.statement` with that entry's seq and date.
- [x] A fixture run with a statement entry appended mid-run names its seq in `changed_during_run`.
- [x] A run with no statement seals `null`, and a record sealed before this change still verifies.
- [x] `embarch-doc/embarch-core/interfaces/signing.md` gives the field; the decision that records it is named in `spec.md` where signing is described.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

In reserve for `embarch-core`: `interfaces/hardware.md`, 1176 B left (filed as `tasks/core/201`; leave it alone). **Decision 110 (`decisions/signing.md`) is 2615 B over its per-decision limit**: do not grow it. Record the new field in a new numbered decision in `decisions/signing.md` that cites 110 and 165, unless that file has no room, in which case say so in the task file. Also over: `host-study#95` (799 B), `analog-capture#127`, `definitions#133`, `lease#93`, `stopping-a-study#128`; near: `run-log#111` 120 B left. If your work pushes a file into reserve, file `tasks/core/<NNN>-compact-core.md` in the same commit.

## Debts

- Native Windows build of embarch-core not run (unrunnable from a worktree); the owner runs it from the main checkout.
