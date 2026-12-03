# 237 — `report_pdf` calls the shared crate's `plot_ticks` and deletes its copy

**State:** open — `embarch-study-designer` exports `plot_ticks` under `pdf-text` since `study-designer/106` landed; `embarch-api`'s `pdf` feature already turns `pdf-text` on.
**Source:** Linear EMB-627; `embarch-study-designer/interfaces/hil-pdf.md` ("One implementation"); `embarch-api/open/unmeasured-details.md` ("`plot_ticks` still lives here").
**Issue:** EMB-627
**Scope:** api
**Hardware:** none
**Owner:** no

## What

Once `tasks/study-designer/106` puts `plot_ticks`, `Ticks` and `TickError` in `embarch-study-designer` under `pdf-text`, `embarch-api` calls that copy and deletes its own.

- `src/report_pdf.rs` deletes `plot_ticks`, `Ticks`, `TickError`, `step_of` and `pow10`, and calls or re-exports the shared function; `src/verify_report.rs` imports it from there.
- `tests/report_pdf.rs` keeps the test that holds the Typst helper's copy equal to the Rust one, now against the shared function.
- `embarch-api/open/unmeasured-details.md` no longer says `plot_ticks` lives here, and decision 110 says where it lives.

## Done when

- [ ] `embarch-api` builds against the shared `plot_ticks` with its own copy deleted.
- [ ] `cargo test` in `embarch-api`, with its default `pdf` feature on, passes, the Typst-equality test included.
- [ ] `embarch-api/open/unmeasured-details.md` no longer says it lives in `embarch-api`.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
