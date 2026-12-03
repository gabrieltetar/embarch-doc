# 055 — compact `embarch-dev-bench/open.md`

**State:** done — open.md 4,041 to 3,841 B, out of reserve; Must-not-delete items intact
**Scope:** dev-bench
**Hardware:** none
**Owner:** no
**Compacts:** embarch-dev-bench/open.md
**Size debt due:** 2026-12-17
**In flux:** no
**Must not delete:** the "Root-caused, not fixed" section's evidence and rejected-hypothesis lines, and every "Never exercised" bullet that is still unverified.

## What

`open.md` is at 4,041 of 5,120 B after `dev-bench/054` reworded the fatal-error bullet, which puts it in reserve. Answered by the unit that just worked in it: **the open items are not moving**; the mid-transmission reset diagnosis is waiting on a bench run, not on edits, so compaction would not state something about to change.

## Done when

- [x] `open.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [x] The human question is answered in the commit message: can `open.md` alone answer what is still unknown or unfixed about the dev bench today?
