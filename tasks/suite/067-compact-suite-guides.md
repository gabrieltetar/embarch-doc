# 067 — `suite/user-guide.md` and `suite/studies-guide.md` are in reserve

**State:** claimed by agent/suite/067-compact-suite-guides, 2026-12-03 15:46 — run by the leg itself; window closed 15:42, no reply in ts 1796335974.772949
**Source:** `doc/105` (EMB-560) added the WinUSB-before-enroll step to both guides, after `doc/104` (EMB-569) rewrote the studies guide's §5: the user guide went from 23,022 to 24,223 B and the studies guide from 22,516 to 23,269 B, both in reserve (cap 25,600 B).
**Scope:** suite
**Hardware:** none
**Owner:** no

**Compacts:** suite/user-guide.md, suite/studies-guide.md
**Size debt due:** 2026-12-18
**In flux:** no
**Announced:** `#embarch-fleet` `ts` `1796335974.772949`, 2026-12-03 15:12, by the leg that filed `api/245`, `core/213` and `promptu/027`. Plan: `suite/studies-guide.md` §5 moved byte-identical to `suite/analog-guide.md`, `suite/user-guide.md` §8 to `suite/troubleshooting.md`, each heading kept with a one-line pointer, inbound references re-pointed, two `embarch.md` §6 rows. The window closes at 15:42 with no objection; until then the task stays `open` and parked. A leg that finds this line with the window closed and no reply in that thread may run it without re-announcing.
**Must not delete:** in both guides, the WinUSB step's quoted probe-rs error, its source (EMB-560, a session on 2026-11-25), the two ways to switch, and both "this guide has not checked" sentences (nRF54L and nRF54H, and SEGGER's own tools), which are what keep the step from claiming more than the issue measured; in the studies guide's §5, the split between the one measured fact (2487 blocks at 32 kHz, all verified, no gap) and everything marked built and not run, and that the session predates `embarch-dev-bench` decision 70.

## What

Bring both guides out of reserve. `DOC-COMPACTION.md` §2 names a verbatim split as the cheaper move where a file holds more than one mission, as `suite/061` moved the studies guide's trace walkthrough to `suite/trace-guide.md` and `suite/030` moved the user guide's agent sections to `suite/agent-guide.md`. Candidates: the studies guide's §5 (the analog walkthrough) as its own guide, and the user guide's troubleshooting table (§8) or its install section. §5's opening note will be rewritten by the first bench session after decision 70, so a split moves it as written and does not reword it.

## Done when

- [ ] `scripts/check-doc-size.py --pressure` shows neither guide in reserve, and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can each guide alone still answer what a first-time reader needs at that step, with the moved part one link away?
