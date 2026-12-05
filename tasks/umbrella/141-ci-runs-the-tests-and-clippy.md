# 141 — `embarch-umbrella`'s CI runs its tests and clippy

**State:** blocked — workflow done; branch run red on a tree test that needs a WSL2 host, filed as EMB-672

**Unparks when:** EMB-672 lands and a build-check run on the branch is green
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

- [x] `build-check.yml`'s Linux x86_64 leg runs `cargo test --locked` and
      clippy; the other legs are unchanged.
- [ ] This unit's own branch push ran the workflow and it passed; the run's
      URL is written here (`gh run list --branch <branch>`). A red that is the
      tree's, not the workflow's, is reported, not papered over.
- [ ] `status.d/` fragment for `suite/decisions/tooling.md`; `changelog.d/`
      fragment; gate green (`../../embarch-fleet/gate.md`).

## Blocked

The workflow change is done and `cargo test --locked` plus clippy pass locally (507 tests; clippy clean). The branch push's run, https://github.com/gabrieltetar/embarch-umbrella/actions/runs/47452460819, is red on the tree, not the workflow:

- Linux x86_64 leg, Test step: `setup::tests::token_path_translates_for_a_windows_core_seen_from_wsl2` fails (506 passed, 1 failed) because it reads the real Windows host's `%ProgramData%`, which a Linux runner lacks. Filed as EMB-672. The Clippy step was skipped behind it, so clippy on CI is unverified (it is clean locally).
- aarch64-apple-darwin leg: `The configuration 'macos-14-arm64-us-default' is not supported`, failing in 1 s; main's recent Build check runs show the same leg cancelled. Not touched by this unit and not filed here.
- Windows and aarch64 Linux legs: success, unchanged.

The second Done-when box stays open until EMB-672 lands and a push runs green.

**Kept for the resume (supervisor, at the fold):** nothing landed. Both branches stay pushed as `agent/umbrella/141-ci-runs-the-tests-and-clippy`: `embarch-umbrella` `d39ed86` (the two workflow steps) and `embarch-doc` `d7c1f81c` (this file, `status.d/umbrella-ci-tests.md`, `changelog.d/umbrella-ci-tests.changed.md`). Resume onto that branch, rebase it on `origin/main` once EMB-672's fix is there, push, record the green run, and land code and doc together; the `status.d` fragment folds into `suite/decisions/tooling.md` decision 2 then. The worktrees were removed.
