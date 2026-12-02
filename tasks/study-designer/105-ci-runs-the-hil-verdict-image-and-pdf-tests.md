# 105 — CI runs the tests behind `hil-test`, `hil-image`, `verdicts` and `pdf-text`, and fails on a feature with no test cell

**State:** done — CI runs the four missing cells and a guard step fails on an untested feature; README and decision 64 updated
**Source:** Fleet Ready issue; `embarch-study-designer/.github/workflows/test.yml` checked against `Cargo.toml`'s `[features]` and the crate-level `#![cfg(feature = …)]` on `tests/*.rs`, on `main`
**Issue:** EMB-617
**Scope:** study-designer
**Hardware:** none
**Owner:** no

## What

`test.yml` runs `cargo test` for `default`, `alloc`, `std`, `gatt-extract`,
`study-ui`, `eap-parse` and `reducers`, and clippy with `--all-features`,
which compiles every feature but runs no test. Seven test files carry a
crate-level `#![cfg(feature = …)]` for a feature no test cell enables, so CI
compiles them to nothing: `tests/hil_checks.rs`, `tests/hil_tests.rs`,
`tests/hil_expand.rs` and `tests/hil_judge.rs` (`hil-test`),
`tests/hil_image.rs` (`hil-image`), `tests/verdicts.rs` (`verdicts`) and
`tests/pdf_text.rs` (`pdf-text`). `embarch-core` links `hil-image` and
`hil-test`, and `embarch-api` links `hil-test`, so a green check is read as
covering code it never ran.

When this is done the workflow runs one named
`cargo test --locked --no-default-features --features <f>` step per missing
feature, in the file's existing shape; a step fails the workflow when
`Cargo.toml` declares a feature that has no test cell, the way the release
guard step already guards its own case; `README.md`'s "Features" section
describes all eleven features; and `decisions/ci.md` decision 64, which says
"six cells", states the cells as they are.

## Notes for the worker

- Code repo `embarch-study-designer` plus its `embarch-doc` worktree. Do not
  write outside `embarch-study-designer` and `embarch-doc/embarch-study-designer/`.
- Run each new cell locally with `--locked` and say in the task file that it
  passed. If a feature's tests need another feature to build, enable what the
  test file's own `cfg` needs and say so.
- Decision 64 is amended to state the current matrix; that is an edit to an
  existing decision, not a new one. This leg takes no new numbered decision.
- Prove the guard once by hand: add a dummy feature to `Cargo.toml`, run the
  guard step's command, watch it fail, restore. Do not commit the broken state.
- Size: `decisions/ci.md` is not near its pin; `versioning#12` (27 B),
  `streams#39`, `seals#17` and others are, and this unit has no reason to
  touch them.

## Done when

- [x] `test.yml` runs the tests under `hil-test`, `hil-image`, `verdicts` and `pdf-text`, each green locally with `--locked`.
- [x] A feature added to `Cargo.toml` with no test cell fails the workflow.
- [x] `README.md` describes all eleven features.
- [x] Decision 64 states the cells as they are.
- [x] Gate green (`../../embarch-fleet/protocol.md` §10).
- [x] `changelog.d/` fragment dropped.

## Result

Each new cell ran locally with `--locked --no-default-features --features <f>` and passed: `hil-test`, `hil-image`, `verdicts`, `pdf-text` (every test binary ok, none failed). No cell needed another feature enabled beyond what the feature itself implies. The guard step was proved by hand: a dummy `dummyfeat = []` in `Cargo.toml` made the guard's loop print the missing-cell error for `dummyfeat`; `Cargo.toml` restored, not committed. The workflow itself was not run on a GitHub runner (not possible here).
