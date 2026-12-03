# 108 — `plot_ticks` refuses a range whose tick step needs more than 19 digits

**State:** claimed by agent/study-designer/108-plot-ticks-refuses-a-step-past-u64, 2026-12-03 11:25
**Source:** Linear EMB-661; `embarch-study-designer/interfaces/hil-pdf.md` ("The plot helper's tick algorithm"); found while porting `plot_ticks` in `study-designer/106`.
**Issue:** EMB-661
**Scope:** study-designer
**Hardware:** none
**Owner:** no

## What

`plot_ticks(0.0, 1e21)` and `plot_ticks(0.0, 1e-25)` pass the `OutOfRange` guard in `src/plot_ticks.rs` and then overflow `10u64.pow` in `tick_text`, because the guard checks only `lo / step` and `hi / step` against `1e15`, while `tick_text` raises 10 to the step's exponent (when it is 0 or more) or to its decimal count (when it is negative). From an exponent or decimal count of 20, `10u64.pow` passes `u64::MAX`: a panic in a debug build, a wrapped and wrong tick in a release build.

Such a range returns `Err(TickError::OutOfRange)` instead, refused before any tick is written, and nothing panics or wraps. **Use the existing `OutOfRange` variant; add no variant and change no public signature** — `tasks/api/237`, running at the same time, moves `embarch-api` onto this function, and a changed shape would break that unit when the two land. The five fixtures in `hil-pdf.md` keep their values.

## Why now

The shared copy is the one every consumer will call once `api/237` lands, and a report whose measured range is that wide or that narrow would crash the plot helper, and `verify` with it, instead of drawing no ticks.

## Dispatch note

- `embarch-study-designer/spec.md` is in reserve (9,050 of 10,240 B, out of reserve at 9,039 B or less), parked under `tasks/study-designer/107` (`blocked`, `In flux: yes`). This unit should not need `spec.md`. If it does edit it, compact it in the same unit, keeping 107's `Must not delete:` list, and say so in your report.
- `embarch-api`'s own copy in `src/report_pdf.rs` is not yours: `api/237` deletes it.

## Done when

- [ ] Unit tests call `plot_ticks(0.0, 1e21)` and `plot_ticks(0.0, 1e-25)` and get `Err(TickError::OutOfRange)`, with no panic in a debug build.
- [ ] `hil-pdf.md`'s five fixtures still pass unchanged.
- [ ] `hil-pdf.md`'s tick-algorithm section says what range is refused, if the refusal is worth a line there.
- [ ] `cargo build`, `test` and `clippy --all-targets -- -D warnings` green under `pdf-text` and `--all-features`.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
