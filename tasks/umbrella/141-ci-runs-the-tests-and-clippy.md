# 141 — `embarch-umbrella`'s CI runs its tests and clippy

**State:** claimed by agent/umbrella/141-ci-runs-the-tests-and-clippy, 2026-12-04 17:07
**Source:** EMB-633 — embarch-ui and embarch-umbrella run no tests in CI
**Issue:** EMB-633
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

`.github/workflows/build-check.yml` builds four release targets on every
branch push, and `release.yml` runs on a tag; neither runs a test.
`embarch-topology`, `embarch-study-designer`, `embarch-smp` and
`embarch-atlas` each have a `test.yml`. The owner's call (2026-12-04): add a
`cargo test --locked` step and a `cargo clippy --all-targets -- -D warnings`
step to the **Linux x86_64 leg** of `build-check.yml`, which already checks out
its sibling repos. The other legs are unchanged.

The suite's record of CI positions is `suite/decisions/tooling.md` decision 2,
which this scope does not write: drop a `status.d/umbrella-ci-tests.md`
fragment naming that doc and stating umbrella's position (which workflow,
which leg, which commands), and the supervisor folds it.

## Why now

A green status on this repo reads as tested and is not.

## Done when

- [ ] `build-check.yml`'s Linux x86_64 leg runs `cargo test --locked` and
      clippy; the other legs are unchanged.
- [ ] This unit's own branch push ran the workflow and it passed; the run's
      URL is written here (`gh run list --branch <branch>`). A red that is the
      tree's, not the workflow's, is reported, not papered over.
- [ ] `status.d/` fragment for `suite/decisions/tooling.md`; `changelog.d/`
      fragment; gate green (`../../embarch-fleet/gate.md`).
