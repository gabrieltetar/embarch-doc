# 254 — `dev-bench-link` and its MCP tool clear a declared serial or interface

**State:** claimed by agent/api/254-dev-bench-link-clears-a-declared-serial-or-interface, 2026-12-04 16:27 — Core's half landed as `core/219` (embarch-core `aef7c3a`, decision 171; fields `clear_serial`, `clear_interface`).
**Source:** EMB-641 — a declared dev-bench link serial or interface cannot be cleared while Core runs
**Issue:** EMB-641
**Scope:** api
**Hardware:** none
**Owner:** no

## What

Once `tasks/core/219` lets `POST /dev-bench/link` clear a declared link serial
and a declared interface, `embarch-api dev-bench-link` gains `--clear-serial`
and `--clear-interface` and the MCP `dev_bench_link` tool the same two fields,
through `embarch-core-client`'s `set_dev_bench_link`. Read the request field
names from `embarch-core`'s `interfaces.md`, which that task updates. A flag
that both sets and clears one fact is refused before the round trip, the way
`--control-port` with `--clear-control-port` already is
(`src/dev_bench_link.rs`, `LinkArgs`). The success JSON reports both clears.

## Why now

Second of three steps for EMB-641; `tasks/topology/079` rewords the
declared-fact messages to name these flags once this lands.

## Done when

- [ ] `dev-bench-link --clear-serial` and `--clear-interface`, and the MCP
      tool's fields, send Core's clears; a contradictory pair is refused
      locally; tests cover both.
- [ ] Gate green (`gate.md`); `spec.md`/`interfaces.md` for the CLI and MCP
      surface; `changelog.d/` fragment.
