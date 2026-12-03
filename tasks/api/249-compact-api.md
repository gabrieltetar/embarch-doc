# 249 — compact `embarch-api/open.md`

**State:** open
**Scope:** api
**Hardware:** none
**Owner:** no
**Compacts:** embarch-api/open.md
**Size debt due:** 2026-12-17
**In flux:** no

## What

`open.md` is at 3,976 of 5,120 B after `api/248` rewrote its first bullet, which puts it in reserve. Answered by the unit that just worked in it: the first bullet's subsystem (`verify`, Test run recompute) is not moving, so a compaction is safe now.

## Done when

- [ ] `open.md` is out of reserve (`scripts/check-doc-size.py --pressure`).
- [ ] The human question is answered in the commit message: can `open.md` alone say what is still unfinished in the api?
