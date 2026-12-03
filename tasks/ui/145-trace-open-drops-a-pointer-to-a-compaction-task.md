# 145 — `open/trace.md` drops a pointer to a compaction task

**State:** claimed by agent/ui/145-trace-open-drops-a-pointer-to-a-compaction-task, 2026-12-03 16:29
**Source:** `embarch-ui/open/trace.md`, the "live Time chart has never been driven by a trace" item: "**Trigger:** the outpost bridge attached and the signal re-declared against it. Unparks `tasks/core/093`." `tasks/core/093` was filed on 2026-09-18 as `compact-core-streams-decisions`, a verbatim split of `embarch-core/decisions/streams.md`, and folded on 2026-09-28 (`fc08de8f`). No task under that number ever carried a traced live-chart run.
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

"Unparks `tasks/core/093`" names a doc split that is long done, so the item promises an unpark that cannot happen. Search `tasks/` for a queued task that runs the traced half (a study with the `outpost` signal re-declared against a present device). If one exists, name it in place of `core/093`; if none does, drop the sentence and leave the trigger as written. Do not file a bench task to fill the gap: bench work is a leg's or the owner's. Leave the rest of the item alone.

Doc size: nothing in `embarch-ui/` is in reserve. `spec/tabs.md` sits 7 B under the line; this task does not touch it.

## Done when

- [ ] The item no longer names `tasks/core/093`.
- [ ] Gate green; `changelog.d/` fragment dropped.
