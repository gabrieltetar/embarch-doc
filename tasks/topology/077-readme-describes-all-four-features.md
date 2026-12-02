# 077 — The README describes all four features, `wire` included

**State:** done — README describes software, hardware, wire, bin; software,wire dep line and test run added; gate green in all three feature cells; spec already states the three features so doc tree untouched
**Source:** Fleet Ready issue, checked against `embarch-topology/Cargo.toml` on `main`
**Issue:** EMB-637
**Scope:** topology
**Hardware:** none
**Owner:** no

## What

`embarch-topology/README.md` describes two of the crate's four features:
`software` (default) and `hardware` (opt-in, Core only), plus the `bin`
binary. It never mentions `wire`, the serde-only wire types the hardware half
produces, which `hardware` implies and which a consumer that may not link
`probe-rs` enables to name the types Core serves (decision 31).
`embarch-api/crates/embarch-core-client/Cargo.toml` depends on this crate with
`default-features = false, features = ["software", "wire"]`, and
`embarch-ui` and `embarch-umbrella` get that build through it. The
`[features]` header in `Cargo.toml` calls the `software,wire` build a gate
item; the README's test section lists three `cargo test` lines and not that
one.

When this is done the README's "What this is" describes `software`,
`hardware`, `wire` and `bin`; "Depending on this crate" shows a third line,
`default-features = false, features = ["software", "wire"]`, and says who
uses it; and "Testing" includes the `--no-default-features --features
software,wire` run. Take the feature descriptions from the comments in
`Cargo.toml` rather than writing new ones.

## Why now

A reader copying the README's examples gets the wrong build for every
consumer except Core and the default. EMB-620 (CI never builds the
`software,wire` cell) is separate and not this unit's; the README's test
line stands whichever way that lands.

## Notes for the worker

- README-only in the code repo is the expected shape. If
  `embarch-doc/embarch-topology/` restates the feature list somewhere and is
  now wrong, fix it there too; otherwise leave the doc tree alone and say so.
- `embarch-topology` is a shared crate: the gate runs `cargo build`, `test`
  and `clippy --all-targets -- -D warnings` under the defaults,
  `--no-default-features --features software,wire` and
  `--no-default-features --features hardware` (`../../embarch-fleet/gate.md`).
- No file of yours is in the size reserve. Decisions near their limit:
  `storage#23` already 492 B over, `enrollment#35` 14 B, `link-declares#20`
  29 B, `validation-classifier#25` 95 B, `instruments#49` 115 B. This unit
  should not need to touch any of them.
- Burndown leg: no new numbered decision.

## Done when

- [x] The README describes `software`, `hardware`, `wire` and `bin`.
- [x] It shows the `software,wire` dependency line and names who uses it.
- [x] Its test section includes the `--no-default-features --features software,wire` run.
- [x] `changelog.d/` fragment dropped.
- [x] Gate green (`../../embarch-fleet/gate.md`).
