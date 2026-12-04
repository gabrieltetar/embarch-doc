# 217 — `open.md` indexes what its `open/` files hold

**State:** claimed by agent/core/217-open-indexes-what-its-open-files-hold, 2026-12-03 18:41
**Source:** `embarch-core/open.md`, two index bullets. (1) "**Seven paths never met their real counterpart** (`POST /bootload`, signal tap, 35, 106, 89, 92, 93), each with an owner step: [open/never-exercised.md]". That file holds eight items: the eighth is "`measurements.json` (decisions 113 to 115) has met fixtures only", added by `core/132` on 2026-11-22. (2) "`core.toml` (11), the `{code, message, cause}` error body (12), an `Alert` subject discriminator (30), a `dev-bench.log` surface (37), a `truncated` byte count (58, rejected): [open/designed-not-built.md]". That file also holds "The Test run executor's gaps (decisions 136, 137)", added by `core/160` on 2026-11-25.
**Scope:** core
**Hardware:** none
**Owner:** no

## What

A reader of `open.md` alone misses two open items: the measurements reduction that has met no real capture, and the Test run executor's unbuilt commands. Make each bullet agree with its file, either by naming every item in it or by wording that does not count or enumerate them. Do not edit the `open/` files themselves, and leave every other bullet alone.

Doc size: `open.md` is 3,916 B, **3 B under the reserve line** (5,120 B cap), compacted there by `core/216` this afternoon. Prefer the wording that does not enumerate, which also stops this drift recurring. If the file still ends in reserve, file `tasks/core/<NNN>-compact-core.md` in the same commit (`tasks/README.md` has the shape). Decisions are not touched by this task.

## Done when

- [ ] Both bullets agree with `open/never-exercised.md` and `open/designed-not-built.md`.
- [ ] Gate green; `changelog.d/` fragment dropped.
