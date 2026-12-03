# 216 — compact `embarch-core/open.md`

**State:** claimed by agent/core/216-compact-core, 2026-12-03 16:29
**Scope:** core
**Hardware:** none
**Owner:** no
**Compacts:** embarch-core/open.md
**Size debt due:** 2026-12-18
**In flux:** no. The Test-run publish and restore item (144, 149, 168) last changed at `core/214` (15:32 on 2026-12-03), and the pending-requirement item at `core/215` (16:17); no task in the queue and no Fleet Ready issue amends either.
**Must not delete:** any item, and any decision number an item cites. The pending-requirement item `core/215` wrote keeps its meaning: what `RunLog::discard` refuses, what it does not hold, and that a pending requirement has no store.

## What

`open.md` is at 4,093 of 5,120 B, inside the reserve, after `core/215` spelled out what holds a Test run's study from an agent's discard. Shorten items whose work has closed.

Unparked by the supervisor on 2026-12-03. Its `Unparks when:` was "the Test-run publish and restore work has gone a leg without an amendment to open.md". The one leg since `core/214` that touched `open.md` amended only the discard item, and nothing is queued against either, so the park was protecting nothing.

Out of reserve means 3,919 B or less. Wording first: shorten items whose work is closed, or move a long one verbatim into the `open/` file it belongs to, leaving a one-line pointer.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`).
- [ ] The human question is answered in the commit message: can a reader tell what is built from what is open after the pass?
