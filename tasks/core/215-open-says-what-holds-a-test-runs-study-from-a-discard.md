# 215 — `open.md` says what holds a Test run's study from a discard

**State:** done — open.md item and decision 112 sentence rewritten to say what holds a Test run study from an agent discard; doc-only
**Source:** `embarch-core/open.md`: "**\"A pending requirement\" has no store** (no Test phase): `RunLog::discard`'s `clean` test is where a requirement would hold a run. Not built." Decision 111 (`decisions/run-log.md`) says the same: "a Test-phase notion milestone 1 does not have".
**Scope:** core
**Hardware:** none
**Owner:** no

## What

"No Test phase" is no longer true. Core has a Test run (decisions 136 onward); its signed record carries each test's `requirements` (decision 144, `decisions/test-run-record.md`); and `RunLog::discard` in `src/run_log.rs` now refuses an agent's discard of a study run whose Test run is published, through `test_run_units()` (decisions 112, 149). Retention holds a Test run's captures until it is published (144, 149), which is a separate path from a discard.

Read `discard` and the retention hold in the code, then rewrite the `open.md` item and decision 111's sentence in place so each says what holds a run from an agent's discard today and what does not. As read for this task (check it): a clean study run that belongs to a Test run **not yet published** is not refused to the agent's token, and nothing stores a requirement as pending.

**Headroom (dispatch note):** `decisions/run-log.md` has 120 B left at decision 111, so amend 111's sentence in place at about its present length; `spec.md` sits 12 B under its reserve line, so leave it alone. If an edit puts a file in reserve, file `tasks/core/<NNN>-compact-core.md` in the same commit.

**Doc-only unit.** If you judge the unpublished case a defect, do not change Core's behaviour here: file it with `python3 scripts/fleet-linear.py file --from worker --project embarch-core ...` and say so in this file.

## Done when

- [ ] `open.md`'s item and decision 111 no longer say Core has no Test phase, and each names what holds a Test run's study from a discard today, citing the code and decisions.
- [ ] Gate green; `changelog.d/` fragment dropped.
