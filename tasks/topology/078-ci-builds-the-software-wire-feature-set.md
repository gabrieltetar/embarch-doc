# 078 — CI builds, tests and lints the `software,wire` feature set its `Cargo.toml` names as a gate item

**State:** done — test.yml runs test and clippy for software,wire; hand check: an unconditional hardware-only re-export fails the new cell
**Source:** Fleet Ready issue; `embarch-topology/Cargo.toml`'s `[features]` header ("GATE ITEM"), checked against `.github/workflows/test.yml` on `main`
**Issue:** EMB-620
**Scope:** topology
**Hardware:** none
**Owner:** no

## What

`embarch-topology/Cargo.toml`'s `[features]` header names
`--no-default-features --features software,wire` as a gate item: build, test
and clippy (`-D warnings`) under it, because it is the one combination that
catches an item that is `hardware`-only but re-exported unconditionally
(`topology/065`). It is also the build every consumer gets:
`embarch-api/crates/embarch-core-client` depends on this crate with
`default-features = false, features = ["software", "wire"]`, and `embarch-ui`
and `embarch-umbrella` get it through that crate.

`.github/workflows/test.yml` runs `cargo test` for the defaults,
`--no-default-features --features hardware`, `--features hardware` and
`--features bin`, and clippy for `bin` and hardware-only. None of them is
`software,wire`, so the gate the header names exists only as an instruction,
and the bug class it exists to catch can land with topology's own CI green.

When this is done `test.yml` runs that combination as a test step and a
clippy step, like its neighbours.

## Notes for the worker

- Code repo `embarch-topology` plus its `embarch-doc` worktree. The consumer
  manifest is read-only context; do not write outside `embarch-topology` and
  `embarch-doc/embarch-topology/`.
- Prove the new cell catches the class once, by hand, and say so in the commit
  message: drop the `cfg(feature = "hardware")` from one re-export out of
  `src/hardware/`, run the new test or clippy invocation, watch it fail,
  restore. Do not commit the broken state.
- If the `[features]` header's GATE ITEM paragraph reads as an instruction
  nothing runs, reword it to say CI runs it. No spec change is expected unless
  the spec states which cells CI runs.
- Size: `embarch-topology/decisions/storage.md`'s decision 23 is over its
  pin and `enrollment.md` decision 35 has 14 B left; this unit has no reason to
  touch either.

## Done when

- [x] `test.yml` runs `cargo test --locked --no-default-features --features software,wire` and `cargo clippy --locked --no-default-features --features software,wire --all-targets -- -D warnings`.
- [x] Both pass locally in the worktree.
- [x] The hand check above is stated in the commit message: an unconditional re-export of a `hardware`-only item fails the new cell.
- [x] Gate green (`../../embarch-fleet/protocol.md` §10), including the three feature sets `gate.md` names for this crate.
- [x] `changelog.d/` fragment dropped.
