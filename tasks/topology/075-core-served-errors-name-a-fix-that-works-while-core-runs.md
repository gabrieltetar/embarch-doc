# 075 — Core-served topology errors name a fix that works while Core runs

**State:** claimed by agent/topology/075-core-served-errors-name-a-fix-that-works-while-core-runs, 2026-12-02 04:29
**Source:** `embarch-topology/open.md` — the `NotFound` zero-ports lead-in bullet, checked against the code
**Issue:** EMB-613
**Scope:** topology
**Hardware:** none
**Owner:** no

## What

The `hardware` half of this crate runs inside `embarch-core`, whose
`/validate` and `/dev-bench/port` handlers answer `404` with these errors'
text verbatim. Each fix line names a mutating `embarch-topology` subcommand,
and `bin/main.rs` `refuse_if_core_reachable` (decision 28) refuses every one of
them while a Core answers, which it just did. The zero-ports lead-in also names
`embarch-topology status`, which the suite release does not ship.

Messages concerned:

- `NotEnrolled`'s `Display` and the two "probe '…' is not enrolled — enroll it
  first" messages in `src/hardware/validate.rs`.
- `NotFound`'s `Display` in `src/hardware/port.rs`: the zero-ports WSL2
  lead-in, and the `DeclaredSerial`, `DeclaredInterface` and `Other` arms
  (`set-dev-bench-link --clear-serial`, `--serial`, `--clear-interface`,
  `--interface`, `enroll --role dev-bench`).
- The ambiguous dev-bench detection `bail!` in `port.rs`.

When this is done every message built in `src/hardware/` names a fix that
works while Core is running: the UI's Topology tab, `embarch-api`'s commands
and MCP tools that go through Core (`enroll-probe`, `set-role-board`,
`dev-bench-link`; MCP `enroll_probe`, `set_role_board`, `dev_bench_link`), or
`embarch status` for the host check. `embarch-core` needs no change: it passes
the text through and no consumer test asserts on it.

## Why now

EMB-298 asks whether the CLI's mutating half should go; either answer leaves
these messages wrong, so this does not wait on it.

## Notes for the worker

- Burndown leg: **no new numbered decision.** Rewording what decision 27 says
  the lead-in points at is an amendment to 27, which is fine; anything needing
  a new number stops and is written into this file instead.
- `embarch-topology` is a shared crate: run `cargo build`, `test` and `clippy
  --all-targets -- -D warnings` under every feature set a consumer builds it
  with (`../../embarch-fleet/gate.md`): `--no-default-features` with
  `software,wire` and with `hardware`, plus the defaults.
- No file of yours is in the size reserve. `embarch-topology` decisions near
  their limit: `storage#23` already 492 B over, `enrollment#35` 14 B,
  `link-declares#20` 29 B, `validation-classifier#25` 95 B,
  `instruments#49` 115 B. Do not grow any of them; `#27`, if you amend it,
  stays the same size or shorter.

## Done when

- [ ] No message built in `src/hardware/` names `embarch-topology enroll`,
      `unenroll`, `set-board`, `validate`, `set-dev-bench-link` or `status`.
- [ ] Each of those messages names a surface that works while Core is running.
- [ ] A unit test renders each message and checks the fix it names.
- [ ] `embarch-topology/open.md`'s `NotFound` bullet updated or removed to
      match; `spec`/`decisions` text naming the old fix lines updated.
- [ ] `changelog.d/` fragment dropped.
- [ ] Gate green (`../../embarch-fleet/gate.md`).
