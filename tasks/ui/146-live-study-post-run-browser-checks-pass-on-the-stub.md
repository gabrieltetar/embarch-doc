# 146 — The Live Study browser tests' post-run checks pass against the stub

**State:** done — stub run held until the tab opens it; both post-run checks pass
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

- [x] `drive_table_refresh.py` and `drive_race.py` both print `every check
      passed` against a fresh stub and UI built from the branch.
- [x] Every other browser script that drives the Live Study tab still passes.
- [x] Gate green (`gate.md`), `changelog.d/` fragment dropped; `spec.md` or a
      decision updated only if behaviour changed.

## Outcome

The break was the stub, not the tab. embarch-ui follows every running study from its own start (the prompt modal's follow, ui/124 era), before any browser is open, so `stub_core.py`'s timer-driven run finished at about 2 s and its record flag reset at about 7 s, both before the scripts' click at about 6-8 s. The tab then attached to a session whose snapshot already said `finished`, so no `status` frame reached `lsOnFinished`. Fix: the stub's running study holds its last step and terminal status until the first read of its `/log` (what opening it in the tab does). No UI change; `drive_table_refresh.py`, `drive_race.py`, `drive.py`, `drive_prompt.py`, `drive_live_analog.py`, `drive_time_chart_caps.py`, `drive_payload_mode.py` pass. `tests/browser/README.md`'s config example also lacked `person_token`, without which the UI gets 401 from the stub and every list is empty.

Found, not fixed: a real, rarer race in `assets/app.js` `lsApplySnapshot`: a record read while the run was running, then a snapshot already `finished`, leaves the mid-run cards (no re-read). Not needed for these tests; `drive_prompt_bench.py` writes a config without `person_token` and was not run.
