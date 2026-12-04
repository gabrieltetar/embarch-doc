# 150 — `embarch-ui` gets a CI workflow that runs its tests and clippy

**State:** open
**Source:** EMB-633 — embarch-ui and embarch-umbrella run no tests in CI
**Issue:** EMB-633
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-ui` has no `.github/workflows/` at any commit. The owner's call
(2026-12-04): a `test.yml` that checks out the sibling repos its path
dependencies need (`embarch-study-designer`, `embarch-api`,
`embarch-topology`, `embarch-core`, `embarch-desk`; confirm the list against
`Cargo.toml` and the crates it reaches), runs `cargo test --locked` and
`cargo clippy --all-targets -- -D warnings`, and installs `libudev-dev` only if
the tree needs it. Trigger it on a push to every branch, the way
`embarch-umbrella`'s `build-check.yml` does, so this unit's own push proves
it. Every sibling is a public repository (checked 2026-12-04 with
`gh repo view`), so the checkouts need no token; add no secret.

The suite's record of CI positions is `suite/decisions/tooling.md` decision 2,
which this scope does not write: drop a `status.d/ui-ci-tests.md` fragment
naming that doc and stating the UI's position, and the supervisor folds it.

## Why now

A green status on this repo reads as tested and is not.

## Done when

- [ ] `.github/workflows/test.yml` runs the tests and clippy against the
      siblings it checks out.
- [ ] This unit's own branch push ran it and it passed; the run's URL is
      written here (`gh run list --branch <branch>`). If a test needs
      something the runner cannot have, the unit says what and does not skip
      the test silently.
- [ ] `status.d/` fragment for `suite/decisions/tooling.md`; `changelog.d/`
      fragment; gate green (`../../embarch-fleet/gate.md`).
