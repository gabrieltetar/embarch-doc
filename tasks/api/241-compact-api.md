# 241 — compact `embarch-api/interfaces/studies.md`

**State:** done — studies.md out of reserve; two cold clauses cut
**Scope:** api
**Hardware:** none
**Owner:** no
**Compacts:** embarch-api/interfaces/studies.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** the client-call paragraph for `discard_study` and `study_log` (decisions 157 and 159) and its pointer to the tools table.

## What

`interfaces/studies.md` is at 11,110 of 12,288 B (reserve starts inside the last 1,229 B) after `api/240` pointed its discard paragraph at the new verb. The study interface is settled; the compaction can drop restated route detail that decisions 157 and 159 and `tools-host-study.md` already carry.

## Done when

- [x] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [x] The human question is answered in the commit message: is any route described here that no decision or tool table also states?
