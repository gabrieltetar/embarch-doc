# 079 — The declared-serial and declared-interface messages name the clear

**State:** open — `api/254` landed (embarch-api `8b8eb3d`): `--clear-serial`, `--clear-interface`.
**Source:** EMB-641 — a declared dev-bench link serial or interface cannot be cleared while Core runs
**Issue:** EMB-641
**Scope:** topology
**Hardware:** none
**Owner:** no

## What

Since `topology/076` the `DeclaredSerial` and `DeclaredInterface` arms of
`NotFound`'s `Display` (`src/hardware/port.rs`) say Core has no clear yet. Once
`tasks/core/219` and `tasks/api/254` have landed, both arms name the clear that
now exists: `embarch-api dev-bench-link --clear-serial` / `--clear-interface`
(and the MCP `dev_bench_link` tool) while Core runs, and `embarch-topology
set-dev-bench-link --clear-serial` / `--clear-interface` while it does not.
Decision 27's line about unsetting a declared fact says the same.

## Why now

Last of three steps for EMB-641; without it the message still tells an
engineer a clear does not exist.

## Done when

- [ ] Both arms name the api clear and the offline one; the tests that pin
      their text are updated.
- [ ] Gate green (`gate.md`); decision 27's line; `changelog.d/` fragment.
