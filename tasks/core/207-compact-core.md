# 207 — compact `embarch-core/decisions/test-run-publish.md`

**State:** done — decision 149 resumed-pair and Measured trimmed; 11,060 to 10,538 B, out of reserve
**Scope:** core
**Hardware:** none
**Owner:** no
**Compacts:** embarch-core/decisions/test-run-publish.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** decision 149's refusal list, the resumed-pair paragraph's companion entry and the earlier-run-alone `409` (`core/206`); decision 150's file-route rules.

## What

`decisions/test-run-publish.md` is at 11,060 of 12,288 B (reserve starts inside the last 1,229 B) after `core/206` added the earlier-run refusal to decision 149. Decision 149's resumed-pair paragraph and Measured block restate each other and can lose repetition, keeping the behaviour and the debts.

## Done when

- [x] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [x] The human question is answered in the commit message: can 149's Measured block shrink to a pointer at the tests?
