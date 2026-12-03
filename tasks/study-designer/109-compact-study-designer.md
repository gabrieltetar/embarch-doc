# 109 — compact `embarch-study-designer/interfaces/hil-pdf.md`

**State:** blocked — the footer rule is still design and `verify` (M1.11) has not yet called the shared tick algorithm
**Unparks when:** `tasks/api/237` has landed and the footer rule is built, or a leg that edits hil-pdf.md finds both settled
**Scope:** study-designer
**Hardware:** none
**Owner:** no
**Compacts:** embarch-study-designer/interfaces/hil-pdf.md
**Size debt due:** 2026-12-18
**In flux:** yes
**Must not delete:** the five tick fixtures and their note on `f64` slack, the opaque-word rule, the footer band measurement, the `OutOfRange` refusal line.

## What

`hil-pdf.md` is at 11,233 of 12,288 B, inside the reserve, after `study-designer/108` added the refusal of tick texts past `u64`. The built halves and the still-design footer rule share one file, and the built part can shrink once the footer rule is built.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can a reader tell what is built from what is design after the pass?
