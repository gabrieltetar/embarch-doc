# 249 — compact `embarch-api/open.md`

**State:** done — open.md compacted 3,976 to 3,873 B, out of reserve
**Scope:** api
**Hardware:** none
**Owner:** no
**Compacts:** embarch-api/open.md
**Size debt due:** 2026-12-17
**In flux:** no

## What

`open.md` is at 3,976 of 5,120 B after `api/248` rewrote its first bullet, which puts it in reserve. Answered by the unit that just worked in it: the first bullet's subsystem (`verify`, Test run recompute) is not moving, so a compaction is safe now.

**Headroom (dispatch note):** `open.md` is 3,976 B and leaves reserve at 3,919 B or less. Cut wording, not items: every open item stays, with its decision references. `decisions/verify-test-run.md` is within 94 B of its limit; do not edit it.

## Done when

- [x] `open.md` is out of reserve (`scripts/check-doc-size.py --pressure`).
- [x] The human question is answered in the commit message: can `open.md` alone say what is still unfinished in the api?
