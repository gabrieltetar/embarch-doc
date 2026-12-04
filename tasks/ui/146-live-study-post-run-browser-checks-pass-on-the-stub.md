# 146 — The Live Study browser tests' post-run checks pass against the stub

**State:** claimed by agent/ui/146-live-study-post-run-browser-checks-pass-on-the-stub, 2026-12-04 14:43
**Source:** EMB-650 — two Live Study browser tests' post-run checks fail on main against the stub
**Issue:** EMB-650
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

On a freshly started `tests/browser/stub_core.py` and UI built from `main`,
two checks fail while every other check in both scripts passes:

- `drive_table_refresh.py`: `FAIL the post-run re-read shows the full table (40 rows)`
- `drive_race.py`: `FAIL the post-run re-read started` (`window.__seen` stays below 2)

Both wait for the Live Study tab's re-read of the running study after its run
ends (`lsOnFinished` on a `status` frame carrying `finished`, in
`assets/app.js`, reached through `lsApplyFrame`). When this is done both
scripts print `every check passed` against a fresh stub and UI, or each says
why its post-run half cannot run.

Find where the break is before fixing anything: the stub's end of the running
study (does it send the `finished` status frame the tab waits for, and when),
the tab's handling of that frame, or the scripts' own waits. Fix it where it is
wrong. If the cause is a UI behaviour change rather than a stale test, say which
commit changed it in your report.

## Why now

Filed by the owner from a run of these tests around a layout change to the
Live Study tab; a red check on `main` hides the next real regression in the
same tab.

## Done when

- [ ] `drive_table_refresh.py` and `drive_race.py` both print `every check
      passed` against a fresh stub and UI built from the branch.
- [ ] Every other browser script that drives the Live Study tab still passes.
- [ ] Gate green (`gate.md`), `changelog.d/` fragment dropped; `spec.md` or a
      decision updated only if behaviour changed.
