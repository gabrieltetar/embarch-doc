# 031 — compact `embarch-outpost/open.md`

**State:** done — open.md 3,989 -> 3,800 B, out of reserve; Must-not-delete bullet intact
**Scope:** outpost
**Hardware:** none
**Owner:** no
**Compacts:** embarch-outpost/open.md
**Size debt due:** 2026-12-10
**In flux:** no
**Must not delete:** the host-tests.yml bullet's statement of which legs CI runs and which it does not, and its reversal condition reference (suite/decisions.md 2).

## What

`open.md` is at 3,989 of 5,120 B after `outpost/030` named the three host legs, which puts it in reserve. Answered by the unit that just worked in it: **the test-and-CI area is not moving**; the workflow and `run-all.sh` now agree, so compacting is safe.

## Done when

- [x] `open.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [x] The human question is answered in the commit message: can `open.md` alone answer what someone needs to work on this component today?
