# 106 — `plot_ticks` lives in the shared crate's `pdf-text` half

**State:** done — plot_ticks, Ticks, TickError, TICK_TARGET ported into the shared crate under pdf-text; fixtures and refusals tested; hil-pdf.md updated
**Source:** Linear EMB-627; `embarch-study-designer/interfaces/hil-pdf.md` ("One implementation"; "The plot helper's tick algorithm"); `embarch-api` decision 110.
**Issue:** EMB-627
**Scope:** study-designer
**Hardware:** none
**Owner:** no

## What

`hil-pdf.md` says the extractor's contract, the number grammar and `plot_ticks` live once in the shared crate's host-only half, so the report's plot helper and `verify` cannot disagree, and that `plot_ticks` lives in `embarch-api`'s `report_pdf` until it moves here. The extractor and the grammar are already here (`src/pdf_text.rs`, `src/number_grammar.rs`, feature `pdf-text`); `plot_ticks` is not.

- Add `pub fn plot_ticks(lo: f64, hi: f64) -> Result<Ticks, TickError>`, with `Ticks`, `TickError` and their private helpers, under the `pdf-text` feature, ported from `embarch-api/src/report_pdf.rs` (`plot_ticks`, `Ticks`, `TickError`, `step_of`, `pow10`). Keep the two refinements `embarch-api` decision 110 records: the f64 compare-corrections, and a step below 1 computed as `m / 10^-e`.
- `hil-pdf.md`'s five hand-computed fixtures and the refusal cases are unit tests here.
- `hil-pdf.md` says `plot_ticks` now lives here and that `embarch-api` still holds its own copy until `tasks/api/237` switches it over.

This unit changes only `embarch-study-designer`. Deleting `embarch-api`'s copy is `tasks/api/237`, which lands after this.

## Done when

- [x] `cargo test --features pdf-text` exports `plot_ticks` and reproduces `hil-pdf.md`'s five fixtures, and refuses `lo > hi`, NaN and infinity.
- [x] The crate builds and tests with and without `pdf-text`, and its other feature sets are unchanged.
- [x] `hil-pdf.md` says where `plot_ticks` lives now.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

This is a shared crate: the change is additive, and no existing public item may change shape, since `embarch-api`, `embarch-core`, `embarch-ui` and `embarch-umbrella` build it. The values must match `embarch-api`'s copy exactly; `tasks/api/237` will hold them equal through `embarch-api`'s Typst-equality test. Decisions near their limit: `ci#64` (over), `versioning#12` (27 B left), `streams#39` (64 B), `seals#17` (82 B), `protocols#58` (121 B), `authoring#73` (130 B), `declares#40` (146 B), `protocol-exec#60` (177 B), `host-parse#108` (188 B), `ble#44` (229 B); do not grow them. No file in `embarch-doc/embarch-study-designer/` is in reserve; if your work pushes one in, file `tasks/study-designer/<NNN>-compact-study-designer.md` in the same commit.
