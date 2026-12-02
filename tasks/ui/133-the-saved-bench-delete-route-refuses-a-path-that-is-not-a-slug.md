# 133 — The saved-bench delete route refuses a path that is not a slug

**State:** claimed by agent/ui/133-the-saved-bench-delete-route-refuses-a-path-that-is-not-a-slug, 2026-12-02 04:29
**Source:** `embarch-ui/open/bench.md` — "The old `/api/topology/profiles/{slug}` delete still slugifies the URL path"
**Issue:** EMB-611
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`DELETE /api/topology/profiles/{slug}` (`embarch-ui/src/topology.rs`,
`api_delete_profile`) runs the path segment through `slugify` before it looks
for the file, so a path that is not a slug is rewritten into another bench's
name and that bench is deleted: `Bench-A`, `bench a` and `../bench-a` all reach
`embarch/topologies/bench-a.toml`. Every `/api/bench` route already refuses such
a path with `400` through `path_slug` (`src/bench/routes.rs`, backed by
`is_slug` in `src/bench/files.rs`): "a path is never slugified into another
bench's name".

When this is done the old delete route follows the same rule: a path that is
not a slug answers `400` naming the slug rule and deletes nothing, and a path
that is a slug behaves as today. Reuse the existing predicate and refusal
rather than writing a second one; widening `path_slug`'s visibility from
`pub(super)` so the topology module can call it is in scope.

## Why now

Filed from the UI's own open list, checked against the code at `embarch-ui`
`d45e4e3`: the bullet is still true, and the effect is deleting a bench the
caller did not name.

## Notes for the worker

- Burndown leg: **no new numbered decision.** If the fix seems to need one,
  stop and say so in this file instead.
- No file of yours is in the size reserve. `embarch-ui` decisions near their
  limit (from `check-doc-size.py --pressure`): `trace-view#10` 0 B pinned,
  `gatt-capture#17` 4 B pinned, `bench-live#90` 12 B, `tab-folders#100` 113 B,
  `topology-tab#10` 141 B, `topology-tab#43` 207 B. Do not grow any of them.

## Done when

- [ ] `DELETE /api/topology/profiles/Bench-A` answers `400` naming the slug
      rule, and `embarch/topologies/bench-a.toml` still exists afterwards.
- [ ] `DELETE /api/topology/profiles/bench-a` still removes that file, as the
      existing test in `src/main.rs` pins.
- [ ] A test covers both cases.
- [ ] The bullet is gone from `embarch-doc/embarch-ui/open/bench.md`; any
      `spec`/`interfaces` text describing this route says it refuses a
      non-slug path.
- [ ] `changelog.d/` fragment dropped.
- [ ] Gate green (`../../embarch-fleet/gate.md`).
