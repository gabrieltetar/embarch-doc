# 137 — A struct tap's chart values reach the Live Study feed rate-limited

**State:** done — struct tap chart values reach the feed one row per second of the tap clock via take_feed_counts
**Source:** Linear EMB-655, filed by a worker while fixing the same per-event feed flood for analog `SampleBatch` frames (EMB-653).
**Issue:** EMB-655
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-ui/src/live_study.rs` `ingest`, the `StudyEvent::StructChartValue` arm, calls `state.push_feed("struct_chart", …)` once per decoded value. At 100 notifications a second the `MAX_FEED_EVENTS` (5,000) ring holds only the last 50 s, and a browser that opens or reloads the Live Study tab mid-run gets a snapshot feed made of nothing but `struct_chart` rows, its step and status rows already evicted.

Make a struct tap's values reach the feed at a bounded rate, the way `SampleBatch` rows already do: one feed row per tap per second of the tap's own clock, carrying the count since the previous row, through the same `Series::take_feed_counts` mechanism (or a shared helper over it, not a second copy). Every value still reaches the plot through the `samples` frame; only the feed is thinned.

## Why now

The feed ring is what a reopened tab reads, so at a fast notify rate a struct tap erases the run's own history from it within a minute. The `SampleBatch` arm already had this fix; the struct arm was left behind.

## Done when

- [x] A unit test feeds 3 s of `StructChartValue` events at 100 per second and the session's feed holds at most 4 rows from that tap.
- [x] Every one of those events still produces a `samples` frame that carries its point (asserted in the same or a sibling test).
- [x] `embarch-ui`'s docs that describe the feed's rate limit (spec or the decision the `SampleBatch` fix amended) name struct taps too; edit in place, no new decision unless the behaviour differs from the `SampleBatch` rule.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.

## Dispatch note

No `embarch-ui` file is in size reserve. Decisions within 256 B of their limit, if you edit one: `trace-view#10` 0 B, `gatt-capture#17` 4 B, `bench-live#90` 12 B, `trace-chart#10` 14 B, `tab-folders#100` 113 B, `topology-tab#10` 141 B, `trace-transfer#18` 203 B, `topology-tab#43` 207 B left.
