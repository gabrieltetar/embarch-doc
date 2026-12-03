# 109 — compact `embarch-study-designer/interfaces/hil-pdf.md`

**State:** done — hil-pdf.md 11,190 to 10,964 B, out of reserve; footer rule confirmed built in embarch-api
**Scope:** study-designer
**Hardware:** none
**Owner:** no
**Compacts:** embarch-study-designer/interfaces/hil-pdf.md
**Size debt due:** 2026-12-18
**In flux:** no
**Must not delete:** the five tick fixtures and their note on `f64` slack, the opaque-word rule, the footer band measurement, the `OutOfRange` refusal line.

## What

`hil-pdf.md` is at 11,233 of 12,288 B, inside the reserve, after `study-designer/108` added the refusal of tick texts past `u64`. The built halves and the still-design footer rule share one file, and the built part can shrink once the footer rule is built.

**Unparked 2026-12-03, from the refill sweep after `ui/141`'s fold.** The condition was "the footer rule is built": in `embarch-api`, `src/report_pdf.rs`'s `WRAPPER` prints the centred page-number footer, `src/publish.rs` refuses a `report.typ` that sets its own footer, and `src/verify_report.rs`'s `footer_word` admits one run by the 5 mm centre and 8 to 16 mm baseline band and fails a page whose footer is not its index (embarch-api decision 123). So hil-pdf.md's status line, "the footer rule is still design", is stale: check the three files, correct that line, and let the footer section say what is built.

## Done when

- [x] The file is out of reserve (`scripts/check-doc-size.py --pressure`) and every `Must not delete:` item survives.
- [x] The human question is answered in the commit message: can a reader tell what is built from what is design after the pass?
