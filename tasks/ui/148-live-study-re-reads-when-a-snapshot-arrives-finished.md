# 148 — The Live Study tab re-reads when a snapshot arrives finished

**State:** done — lsApplySnapshot re-reads once via lsOnFinished when the record was read mid-run; drive_snapshot_finished.py fails without the fix (1 read vs 2), passes with it
**Source:** EMB-671 — Live Study tab skips the post-run re-read when the run finished before attach
**Issue:** EMB-671
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`lsOpenStudy` in `assets/app.js` reads a study's record, sees the job
`running`, then calls `lsAttach`. If the session finished in between, the first
frame is a `snapshot` whose status carries `finished: true`. `lsApplySnapshot`
renders it, but only the `status` frame path calls `lsOnFinished`, so the Data
and console cards keep their mid-run contents and nothing re-reads the record.
When this is done, a snapshot carrying `finished` that follows a record read
made mid-run triggers the same post-run re-read a `status` frame does, and a
browser script under `tests/browser/` proves it against the stub.

## Why now

Found by the worker on `ui/146` while fixing the stub timing in the Live Study
post-run browser checks; that unit made the stub hold its end until the tab
opens the study, which hides this race rather than exercising it.

## Done when

- [x] A snapshot with `finished: true`, after a mid-run record read, calls the
      post-run re-read path once; a snapshot of a study already finished at
      open does not re-read twice.
- [x] A browser script under `tests/browser/` drives that case against
      `stub_core.py` and fails without the fix.
- [x] Gate green (`../../embarch-fleet/gate.md`); `changelog.d/` fragment;
      `spec.md`/`decisions.md` updated if the Live Study behaviour they state
      changes.
