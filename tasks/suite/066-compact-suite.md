# 066 — `embarch.md` is in reserve

**State:** open
**Source:** EmbArchOS's rows in §3 and §6, the proposal's §6 row replaced when it folded into `embarch-os/` (2026-12-01): 23,027 B before, 23,427 B after; the reserve starts at 23,040 B (cap 25,600 B).
**Scope:** suite
**Hardware:** none
**Owner:** no

**Compacts:** embarch.md
**Size debt due:** 2026-12-15
**In flux:** no
**Must not delete:** any §6 row, since an index is useful only while exhaustive ([DOC-PROTOCOL.md](../../DOC-PROTOCOL.md) §5); §3's status column for every sub-project.

## What

Bring `embarch.md` out of reserve. §6 grows by one row for every new top-level file, so the next proposal meets the same wall: a split that moves one section verbatim into `suite/` with a pointer left behind is the default remedy ([DOC-BUDGET.md](../../DOC-BUDGET.md)), with §4's architecture sketch or §5's principles the likely seam.

## Why now

`check-doc-size.py` fails on a file in reserve with no debt filed.

## Done when

- [ ] `scripts/check-doc-size.py --pressure` does not list `embarch.md`.
- [ ] Moved text is byte-identical in its new file; `check-links.py` green.
- [ ] Gate green (`../../embarch-fleet/gate.md`).
