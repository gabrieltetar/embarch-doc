# 212 — compact `embarch-core/decisions/publish.md`

**State:** blocked — publish is still moving: the verify pair api/244 lands with core/211

**Unparks when:** api/244 and core/211 are landed and no further publish unit is queued
**Scope:** core
**Hardware:** none
**Owner:** no
**Compacts:** embarch-core/decisions/publish.md
**Size debt due:** 2027-01-02
**In flux:** yes
**Must not delete:** decision 116's two-route contract and its refusals; decision 118's head-under-lock rule; decision 120's restore refusals; decision 170's label rule and its reason order.

## What

`decisions/publish.md` is at 11,522 of 12,288 B (reserve starts inside the last 1,229 B) after `core/211` added decision 170. Decisions 116 and 119 carry the longest paragraphs and restate the file lists that `interfaces/publish.md` holds.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can 116's file lists shrink to a pointer at `interfaces/publish.md`?
