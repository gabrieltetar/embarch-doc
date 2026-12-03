# 213 — `open/designed-not-built.md` drops the restart reconcile Core built

**State:** done — restart reconcile removed from the open list; main.rs:480 calls seal_interrupted at start; other gaps still unbuilt per code
**Source:** `embarch-core/open/designed-not-built.md` — "The Test run executor's gaps (decisions 136, 137): a reconcile of a run a restart left `started`"; `embarch-core/decisions/test-run-record.md` — "A run Core's restart left (`<id>.started.json`, no record) is sealed at the next start as `interrupted`" (decision 153).
**Scope:** core
**Hardware:** none
**Owner:** no

## What

The open list still names, as designed and not built, the reconcile of a Test run a restart left `started`; decision 153 built it (sealed as `interrupted` at the next start). Read the code that seals it to confirm, then delete that gap from the bullet and keep the others (`power_cycle` and `detach`, the bench-board signal by part id and the `idle` `until`, dev-bench studies in a run) exactly as they are. Check the same bullet's other gaps against the decisions that followed 136 and 137 while you are there, and say in the commit what each one's state is; remove only what the code shows built.

## Why now

Found by a refill sweep on 2026-12-03: an open list that names built work as unbuilt sends the next reader to design something that exists.

## Done when

- [x] `open/designed-not-built.md` no longer lists the restart reconcile; every gap it keeps is still unbuilt per the code.
- [x] Gate green; `changelog.d/` fragment dropped.
