# 107 — compact `embarch-study-designer/spec.md`

**State:** blocked — the shared crate is still gaining HIL halves; compact when spec.md settles

**Unparks when:** a leg that touches embarch-study-designer/spec.md and finds the HIL feature list stable, or the study-designer unit queue empties
**Scope:** study-designer
**Hardware:** none
**Owner:** no
**Compacts:** embarch-study-designer/spec.md
**Size debt due:** 2026-12-18
**In flux:** yes
**Must not delete:** the feature name and interface-doc link of each built half (reducers, verdicts, hil-image, declarations, hil-test, pdf-text with plot_ticks, analog).

## What

`spec.md` is at 9,050 of 10,240 B, inside the reserve, after `study-designer/106` added `plot_ticks` to the `pdf-text` sentence. The index paragraph grows with every HIL half the crate gains, and several more are queued.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can `spec.md` alone say what the shared crate holds today?
