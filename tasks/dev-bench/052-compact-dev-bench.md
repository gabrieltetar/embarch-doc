# 052 — compact `embarch-dev-bench/spec.md`

**State:** done — pd-bench paragraph moved verbatim to embarch-dev-bench/spec/pd-bench.md; spec.md 9,138 to 8,645 B, out of reserve; pointer sentence keeps decisions 48, 49, 58, 68
**Scope:** dev-bench
**Hardware:** none
**Owner:** no
**Compacts:** embarch-dev-bench/spec.md
**Size debt due:** 2026-12-10
**In flux:** no, for the remedy this task now takes: a verbatim split restates nothing (`DOC-BUDGET.md`'s split-first rule). The PD bench's own content is still moving until its HIL characterisation session has run `pd idle` and `pd hello` on both shields (decision 68), so the split rewords nothing.
**Must not delete:** the `pd-bench/` paragraph's decision references (48, 49, 58, 68), the `patch-sums.py` and `bench-firmware-list.py` descriptions, and the workspace layout tree.

## What

`spec.md` is at 9,138 of 10,240 B after `dev-bench/051` added the `pd idle` and `pd hello` sentence, which puts it in reserve; it leaves reserve at 9,039 B or less. Parked 2026-12-03 because **the PD bench is still moving** (its shell commands are ahead of the HIL characterisation session), so compacting its paragraph would state something about to change.

**Unparked 2026-12-03 as a split, not a compaction.** A verbatim move restates nothing, so the flux objection does not reach it, and `DOC-BUDGET.md` names a split as the default remedy. Move §1's `pd-bench/` paragraph ("A second app, `pd-bench/`, is a USB PD partner ...") **word for word** into a new `embarch-dev-bench/spec/pd-bench.md`, beside `spec/analog.md`, and leave one short pointer sentence in §1 in its place, the way the nRF52840 paragraph points at `spec/analog.md`. If a different seam sheds more with less churn, take it, still verbatim. Reword nothing that moves, and leave the §2 layout tree where it is. Check inbound links to anything that moves before cutting (`DOC-BUDGET.md`).

## Done when

- [x] `spec.md` is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives, in `spec.md` or in the new file.
- [x] What moved is byte-identical to what it was in `spec.md`, apart from relative links fixed for the new directory.
- [x] The human question is answered in the commit message: can `spec.md` alone answer what someone needs to work on this component today?
