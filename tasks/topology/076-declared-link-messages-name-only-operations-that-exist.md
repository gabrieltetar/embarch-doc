# 076 — The declared-link messages name only operations that exist

**State:** claimed by agent/topology/076-declared-link-messages-name-only-operations-that-exist, 2026-12-02 04:52
**Source:** reviewer finding on `topology/075` (`embarch-topology` `50df03e`), checked against `embarch-api` and Core
**Issue:** EMB-640
**Scope:** topology
**Hardware:** none
**Owner:** no

## What

`NotFound`'s `DeclaredSerial` and `DeclaredInterface` arms in
`src/hardware/port.rs` tell the operator to *clear* a stale declared link
serial or interface with `embarch-api dev-bench-link` (MCP `dev_bench_link`)
or the UI's Topology tab. Neither can clear one: `dev-bench-link` takes
`--serial`, `--interface` and the control-port flags (with
`--clear-control-port` only), Core's `POST /dev-bench/link` only sets, and the
UI has no clear control for either fact. Re-declaring the current value
through those surfaces does work.

When this is done, both arms name only operations that exist, and decision
27 (`decisions/link-declares.md`, "a declared link serial/interface can be
unset again") says the same thing the messages do about how a stale declared
serial or interface is replaced or unset while Core runs.

The wording is the worker's call. Two shapes fit: lead with "declare the
current serial/interface" through `dev-bench-link` / `dev_bench_link` / the
Topology tab, and either say plainly that a Core-served clear does not exist
yet, or name the clear that does exist with Core stopped
(`embarch-topology set-dev-bench-link --clear-serial` / `--clear-interface`,
which decision 28 refuses only while Core answers). If the second, keep
`topology/075`'s test helper honest: it asserts no rendered message names a
refused subcommand, so adjust that assertion for these two arms only, with the
"stop Core first" condition in the message, rather than dropping it.

## Why now

`topology/075` landed this text one leg ago; decision 27's body still names
`--clear-serial` / `--clear-interface` and the messages now promise a clear no
Core-served surface has. Fix forward, not revert: the old text named commands
that refuse while Core runs.

## Notes for the worker

- Burndown leg: **no new numbered decision.** Amending decision 27's body in
  place is fine. A Core-served clear (a `dev-bench-link` flag in `embarch-api`
  plus Core's handler) is cross-repo and out of scope: if you think it is
  owed, file it with `scripts/fleet-linear.py file --from worker --project
  embarch-api` and name the key here and in your report.
- `embarch-topology` is a shared crate: `cargo build`, `test` and `clippy
  --all-targets -- -D warnings` under the defaults, `--no-default-features
  --features software,wire` and `--no-default-features --features hardware`
  (`../../embarch-fleet/gate.md`).
- No file of yours is in the size reserve. Decisions near their limit:
  `link-declares#20` 29 B left (do not touch it), `enrollment#35` 14 B,
  `storage#23` already 492 B over, `validation-classifier#25` 95 B,
  `instruments#49` 115 B. Keep `#27` the same size or shorter.

## Done when

- [ ] The `DeclaredSerial` and `DeclaredInterface` messages name only
      operations the named surface actually has.
- [ ] The two existing tests for those arms assert the new text.
- [ ] Decision 27 and the messages agree on how a stale declared
      serial/interface is replaced or unset while Core runs.
- [ ] `changelog.d/` fragment dropped.
- [ ] Gate green (`../../embarch-fleet/gate.md`).
