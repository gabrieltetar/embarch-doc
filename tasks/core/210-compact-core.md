# 210 — compact `embarch-core/spec.md`

**State:** claimed by agent/core/210-compact-core, 2026-12-03 15:55
**Scope:** core
**Hardware:** none
**Owner:** no
**Compacts:** embarch-core/spec.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** the one-`hw_lock` and `study_lock` bullet, the "Identity fails closed" bullet with its native-USB exception (decision 169), and the chip-aware identity gate sentence (decision 89).

## What

`spec.md` is at 9,203 of 10,240 B (reserve starts inside the last 1,229 B) after `core/209` added the native-USB exception to the identity bullet. Core's spec is still moving: study, test-run and bench-lease units all edit it.

**Unparked 2026-12-03, from the refill sweep after `suite/067`'s fold.** The condition was "no core unit has edited `embarch-core/spec.md` for a full leg": its last edit is `core/209` (13:10), and `core/211`, `core/212`, `core/213` and `core/214` landed in two later legs without touching it. So the answer is now no.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: which of the spec's mission paragraphs now only repeat their decisions file and can become a pointer?
