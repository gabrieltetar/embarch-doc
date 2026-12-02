# 102 — The README's module table lists every module

**State:** claimed by agent/study-designer/102-readme-module-table-lists-every-module, 2026-12-02 04:52
**Source:** `embarch-study-designer/README.md` "## Layout", checked against `src/`
**Issue:** EMB-639
**Scope:** study-designer
**Hardware:** none
**Owner:** no

## What

The `| Module | Contents |` table under "## Layout" in
`embarch-study-designer/README.md` has 23 rows against 37 modules in `src/`.
These have none: `analog`, `eap_repo`, `hil_check`, `hil_expand`, `hil_image`,
`hil_judge`, `hil_test`, `host_study`, `measures`, `number_grammar`,
`pdf_text`, `reducers`, `session`, `verdicts`. Re-list `src/` yourself rather
than trusting this list.

When this is done every module in `src/` other than `lib.rs` has one row in
the table's existing shape: what it holds, the feature that gates it where one
does (read `src/lib.rs`'s `#[cfg(feature = …)]` lines), and the decision it
implements where one does (cite by number, as the existing rows do).

## Why now

A reader looking for where a run's verdict, a host study or a session's shape
lives cannot find it from the README.

## Notes for the worker

- README only; no code change. The README's "Features" section and CI cells
  are EMB-617's, not this task's: leave them.
- `embarch-study-designer` is a shared crate. A README-only diff needs no
  feature-set matrix, but the gate still runs `cargo build`, `test` and
  `clippy --all-targets -- -D warnings` once.
- No file of yours is in the size reserve. Decisions near their limit:
  `streams#39` 64 B left, `versioning#12` 67 B, `seals#17` 72 B,
  `protocols#58` 121 B; do not grow any of them.

## Done when

- [ ] Every module in `src/` other than `lib.rs` has a row, naming its gating
      feature where it has one.
- [ ] `changelog.d/` fragment dropped, if the repo's changelog takes README
      fixes (check `changelog.d/README.md`).
- [ ] Gate green (`../../embarch-fleet/gate.md`).
