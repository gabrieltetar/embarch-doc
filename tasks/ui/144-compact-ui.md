# 144 — compact `embarch-ui/decisions/live-study.md`

**State:** claimed by agent/ui/144-compact-ui, 2026-12-03 12:58
**Scope:** ui
**Hardware:** none
**Owner:** no
**Compacts:** embarch-ui/decisions/live-study.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** decision 109's Cancel-takes-its-end-from-the-status-frame rule; decision 116's what-goes-and-what-stays confirm text and its refusal pass-through; 60's not-fixed paragraph and 33's terminal-status-is-never-un-said rule.

## What

`decisions/live-study.md` is at 11,994 of 12,288 B (reserve starts inside the last 1,229 B) after `ui/142` added decision 116. Answered by the unit that just worked in it: the Live Study tab's decisions are settled, the agent-side discard being `embarch-api`'s. Decisions 33 and 60 carry long Measured and Not-fixed passages that can shrink to pointers at the tests.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can 33's and 60's measured passages shrink to a pointer at the tests?
