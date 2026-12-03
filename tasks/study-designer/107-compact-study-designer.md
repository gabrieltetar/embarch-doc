# 107 — compact `embarch-study-designer/spec.md`

**State:** claimed by agent/study-designer/107-compact-study-designer, 2026-12-03 15:55
**Scope:** study-designer
**Hardware:** none
**Owner:** no
**Compacts:** embarch-study-designer/spec.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** the feature name and interface-doc link of each built half (reducers, verdicts, hil-image, declarations, hil-test, pdf-text with plot_ticks, analog).

## What

`spec.md` is at 9,050 of 10,240 B, inside the reserve, after `study-designer/106` added `plot_ticks` to the `pdf-text` sentence. The index paragraph grows with every HIL half the crate gains, and several more are queued.

**Unparked 2026-12-03, from the refill sweep after `suite/067`'s fold.** One of the two conditions was "the study-designer unit queue empties": no `study-designer` task is open (only this one, `109` and the hardware-gated `007`, all parked), Fleet Ready is empty, and `spec.md` has not changed since `study-designer/106` (10:38). So the answer is now no.

## Done when

- [ ] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [ ] The human question is answered in the commit message: can `spec.md` alone say what the shared crate holds today?
