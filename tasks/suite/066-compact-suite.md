# 066 — `embarch.md` is in reserve

**State:** claimed by agent/suite/066-compact-suite, 2026-12-03 01:39 — window ts 1796283092.303539 closed 01:01, silent
**Source:** EmbArchOS's rows in §3 and §6, the proposal's §6 row replaced when it folded into `embarch-os/` (2026-12-01): 23,027 B before, 23,427 B after; the reserve starts at 23,040 B (cap 25,600 B).
**Scope:** suite
**Hardware:** none
**Owner:** no

**Compacts:** embarch.md
**Size debt due:** 2026-12-15
**In flux:** no
**Must not delete:** any §6 row, since an index is useful only while exhaustive ([DOC-PROTOCOL.md](../../DOC-PROTOCOL.md) §5); §3's status column for every sub-project.
**Announced:** `#embarch-fleet` `ts` `1796283092.303539`, 2026-12-03 00:31, by the leg that split EMB-655, EMB-622, EMB-564 and EMB-567. Plan: §4 Architecture sketch moved byte-identical to `suite/architecture.md`, a pointer left in its place. The window closes at 01:01 with no objection; until then the task stays `open` and parked. A leg that finds this line with the window closed and no reply in that thread may run it without re-announcing.

## What

Bring `embarch.md` out of reserve. §6 grows by one row for every new top-level file, so the next proposal meets the same wall: a split that moves one section verbatim into `suite/` with a pointer left behind is the default remedy ([DOC-BUDGET.md](../../DOC-BUDGET.md)), with §4's architecture sketch or §5's principles the likely seam.

## Why now

`check-doc-size.py` fails on a file in reserve with no debt filed.

## Done when

- [ ] `scripts/check-doc-size.py --pressure` does not list `embarch.md`.
- [ ] Moved text is byte-identical in its new file; `check-links.py` green.
- [ ] Gate green (`../../embarch-fleet/gate.md`).
