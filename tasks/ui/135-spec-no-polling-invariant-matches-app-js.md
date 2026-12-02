# 135 — The spec's no-polling invariant states what `app.js` does today

**State:** claimed by agent/ui/135-spec-no-polling-invariant-matches-app-js, 2026-12-02 05:13
**Source:** Fleet Ready issue, checked against `embarch-ui/assets/app.js` on `main`
**Issue:** EMB-636
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-doc/embarch-ui/spec.md`'s "Invariants" has the bullet
"**Everything live reaches the browser as SSE** served by this binary; no
client-side interval polling (no `setInterval` in `app.js`)." `app.js` has had
one `setInterval` since ui 100 (`cc29076`): `pmShow` runs
`pmTimer = setInterval(pmTick, 500)` while an operator prompt is open, and
`pmTick` only redraws the "Time left" countdown from `performance.now()` and
fetches nothing. The rule holds; its stated proof does not.

When this is done the invariant states a property `app.js` has today: that no
timer fetches from a server. Either the parenthetical says that directly, or
it names the prompt countdown as the one interval and says why it is not
polling. The worker's call on the wording.

## Notes for the worker

- Doc-only: you get an `embarch-doc` worktree and no code worktree. Confirm
  the `setInterval` call and `pmTick`'s body in the main checkout's
  `embarch-ui/assets/app.js`; do not write there. If any other `setInterval`
  or `setTimeout` loop in `app.js` fetches, stop and say so: then the rule
  itself is false and this unit is the wrong fix.
- `bench.js` and `desk.js` have browser-driver checks that they hold no
  interval (`tests/browser/drive_bench.py`, `drive_bench_edit.py`,
  `drive_desk.py`); `app.js` has none. Adding one is code and out of scope
  for this doc-only unit; if you think it is owed, file it with
  `scripts/fleet-linear.py file --from worker --project embarch-ui` and name
  the key in your report.
- Size: `spec.md` is not in reserve. UI decisions near their limit are not
  this unit's to touch.
- Burndown leg: no new numbered decision.

## Done when

- [ ] The invariant states a property `app.js` has today.
- [ ] `changelog.d/` fragment dropped.
- [ ] `python3 scripts/check-docs.py` green.
