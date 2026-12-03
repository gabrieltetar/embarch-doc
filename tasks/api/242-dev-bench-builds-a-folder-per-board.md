# 242 — Switching the dev bench's board builds without a hand step

**State:** done — bench builds into build/<board>/ and reads artifact_path inside it; decision 160
**Source:** Linear EMB-561; `embarch-api` decision 32 (`decisions/dev-bench.md`); `embarch-api/interfaces/dev-bench-config.md`.
**Issue:** EMB-561
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`embarch-api build-dev-bench` and the `build_dev_bench` MCP tool build the dev-bench firmware with `west build -b <board> app` in the configured workspace (`src/dev_bench.rs` `resolve`), into west's default `build/` folder. One vendor-family workspace serves several boards — an nRF54L15 DK and an nRF52840 DK both build in the Nordic workspace — so after `[dev_bench] board` changes, west refuses the folder ("Build directory ... targets board A, but board B was specified"), and the only way on is deleting it by hand, which also drops the other board's build. `Resolved.pristine` is `None` for the bench, and neither the verb nor the tool takes a pristine option, though project builds do (`BuildChoice.pristine`).

When this is done, changing `[dev_bench] board` and building again succeeds with no hand step. A build folder per board (as project builds get one per variant) is the issue's first choice and keeps each board's last build; a pristine option on the verb and the tool is the other. Pick one, or both, and record the choice and what was rejected as a decision. The artifact path the bench flashes from must follow the folder the build wrote.

## Why now

Found bringing up an nRF52840 DK as the dev bench; the bench is generic across boards, so every board switch on one vendor's workspace hits it.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01). `src/dev_bench.rs` carries a comment saying the bench needs no `-d` because there is one workspace per board; this change makes it false, so delete it.
- `embarch-api` decisions near their size limit: `lease` 90 (504 B over), `test-plans` 134 (231 B over), `ledger` 98 (15 B left), `verify-test-run` 146 (94 B), `bench-exchange` 89 (122 B), `failure-reporting` 67 (192 B). Do not grow any of them; put a new decision where there is room and say where in your report.
- `embarch-api/interfaces/studies.md` is in reserve (`tasks/api/241` is filed for it); this unit should not need it.
- The build-plan shape is in `crates/embarch-firmware-build` (`resolve.rs` `Resolved`, `BuildChoice`); project builds already resolve a folder per variant, so follow that pattern rather than inventing a second one.
- A doc in `embarch-dev-bench/` (its build steps, if it names the shared `build/` folder) is another sub-project's: say what changed in a `status.d/` fragment, do not edit it.

## Done when

- [x] A test resolves the bench build for two boards in one workspace and shows each builds without a refusal from a folder made for the other (no real `west` needed: assert on the command and the folder).
- [x] The artifact path the bench flashes from is the one the build wrote, for each board.
- [x] `embarch-api`'s spec, `interfaces/dev-bench-config.md` and the CLI and tool descriptions say where the bench builds; the choice is a decision.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
