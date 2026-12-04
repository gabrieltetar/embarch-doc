# 151 — Compact embarch-ui/decisions/live-study.md

**State:** open
**Source:** ui/148 spent the reserve (11962/12288 B, 326 B left)
**Scope:** ui
**Hardware:** none
**Owner:** no
**Compacts:** embarch-ui/decisions/live-study.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** decision 117's two tests (the mid-run record read flag and the browser script that fails without it); decision 60's stale-read token rule and its *Not fixed* list; decision 64's re-fetch-on-load contract.

## What

`decisions/live-study.md` is in reserve. Compact it per `DOC-COMPACTION-PASS.md`, keeping every decision number and its conclusion.

## Done when

- [ ] `scripts/check-doc-size.py --pressure` shows the file not in reserve
- [ ] Can `spec.md` alone answer what someone needs to work on the Live Study tab today? Answered in the commit message.
