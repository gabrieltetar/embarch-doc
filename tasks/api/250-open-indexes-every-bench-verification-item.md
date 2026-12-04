# 250 — `open.md` indexes every bench-verification item

**State:** done — bullet no longer enumerates; says every item, naming test-plan and Test-run tools
**Source:** `embarch-api/open.md`, the "Real-hardware and real-toolchain verification debts" bullet: "(bootload, `bench_exchange`, `study_watch`, ledger, lease, build verdict, `build --each`, the live log) live in [open/bench-verification.md]". That file also holds "`test_propose` and `test_plan` have met only a mock Core" (decision 134, added by `api/196`, 2026-11-25) and "`run_test` and `test_status` have met only a mock Core" (decision 135, added by `api/200`, 2026-11-25). Neither reached the index.
**Scope:** api
**Hardware:** none
**Owner:** no

## What

A reader of `open.md` alone does not learn that the test-plan tools and the Test-run tools owe a real-Core check. Make the bullet's list name every item `open/bench-verification.md` holds, in that file's order, or replace the list with wording that cannot drift as items are added there. Either is fine; say which in the commit message. Do not edit `open/bench-verification.md` itself, and leave the other bullets alone.

Doc size: `open.md` is 3,873 B, 46 B under the reserve line (5,120 B cap). If the edit puts it in reserve, trim your own words first; if it still sits in reserve, file `tasks/api/<NNN>-compact-api.md` in the same commit (`tasks/README.md` has the shape). Decisions are not touched by this task.

## Done when

- [x] The bullet names every item in `open/bench-verification.md`, or no longer enumerates them.
- [x] Gate green; `changelog.d/` fragment dropped.
