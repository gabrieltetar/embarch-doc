# 219 — `POST /dev-bench/link` clears a declared link serial or interface

**State:** done — POST /dev-bench/link takes clear_serial and clear_interface; set+clear is a 400; unit-tested; native Windows build is a debt
**Source:** EMB-641 — a declared dev-bench link serial or interface cannot be cleared while Core runs
**Issue:** EMB-641
**Scope:** core
**Hardware:** none
**Owner:** no

## What

While Core runs, nothing can unset a dev bench's declared link port serial or
interface; the only clear is `embarch-topology set-dev-bench-link
--clear-serial` / `--clear-interface`, which refuses while Core answers.
`POST /dev-bench/link` (`src/api.rs`, `SetDevBenchLinkRequest`) only sets them.

When this is done the handler accepts a clear for each fact, through
`embarch-topology`'s existing `clear_dev_bench_link_port_serial` /
`clear_dev_bench_link_port_interface` (`src/hardware/mod.rs`), under the same
`hw_lock` it takes to set them, so the next detection falls back to the
enrolled probe's own serial. A request that both sets and clears one fact is
refused with a 400, the way `control_port` with `clear_control_port` already is.
Old callers that send neither clear behave exactly as today (`#[serde(default)]`).

This is the first of three steps: `tasks/api/254` gives `embarch-api
dev-bench-link` and its MCP tool the flags once this lands, and
`tasks/topology/079` rewords `NotFound`'s two declared-fact messages to name
them. Record the new request fields in `interfaces.md` so the api step can read
them from there.

## Why now

`embarch-topology` decision 27 says a declared link fact can be unset again,
and since `topology/076` its `NotFound` messages say Core has no clear yet. An
engineer whose declared serial went stale after an adapter swap can only
replace it, never fall back to the probe's own.

## Done when

- [x] `POST /dev-bench/link` with a serial clear and with an interface clear
      each unset that fact in the enrollment file; a request that sets and
      clears the same fact gets a 400; tests cover all three.
- [x] `interfaces.md` names the two request fields.
- [x] Gate green (`gate.md`; the native Windows build is a recorded debt, not
      a gate item); decision where the handler's contract changed;
      `changelog.d/` fragment.

## Hardware and platform debt

Native Windows build of `embarch-core` not run (gate.md: recorded debt). No hardware or live Core touched; the handler's clear path is covered by unit tests of `link_fact_change` only, so a live `POST /dev-bench/link {"clear_serial":true}` against a running Core is unverified.
