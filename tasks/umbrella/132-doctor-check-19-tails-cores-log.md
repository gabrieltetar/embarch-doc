# 132 — `doctor`'s check 19 prints the tail of Core's log

**State:** done — check 19 built over /logs/recent, tests green
**Source:** Linear EMB-622; `embarch-umbrella/interfaces/doctor-chain.md` row 19 ("design-only") and `embarch-umbrella/spec.md` ("A nineteenth is designed and unbuilt").
**Issue:** EMB-622
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

`embarch doctor` emits checks 1 to 18; row 19, the tail of Core's log, has been designed and unbuilt since the chain had eighteen checks, and nothing tracks it. The row points at Core's daily-rolling log file, but reading that file breaks on a remote or WSL-host Core, which is why `embarch-ui` never does (`embarch-ui` decision 7). Core now serves `GET /logs/recent?tail=N` (`{lines: [String]}`, `embarch-core/interfaces/logs.md`), and `embarch-core-client` already has `CoreClient::logs_recent(tail)`.

Build check 19 over that route: it calls `logs_recent` with the token check 4 resolved and a small tail, and renders the lines in `detail` normalised one line per decision 43, or in a field `--json` carries. It is informational and never fails the run. It is skipped, saying why, when check 3 or check 4 did not pass. `--json` includes the check, and `JSON_SCHEMA_VERSION` bumps if the output shape changes.

## Why now

A person reading a failing `doctor` run sees checks 2 to 4 and 11 to 15 fail on states Core usually explains in its own log, and today the run ends without it.

## Done when

- [x] `embarch doctor` prints check 19 with the last lines of Core's log when Core is reachable and the token passes.
- [x] It never fails the run, and it says why it was skipped when check 3 or check 4 did not pass.
- [x] Unit tests cover the pass arm and both skip arms without a live Core.
- [x] `interfaces/doctor-chain.md` (row 19 and the "1-18 are what the code emits" paragraph) and `spec.md` ("An ordered chain of eighteen checks") describe nineteen built checks.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level made false.

## Dispatch note

`embarch-umbrella/open.md` is in size reserve (567 B left) and its compaction, `tasks/umbrella/127-compact-umbrella.md`, is parked. This task should not need `open.md`: the issue says nothing there carries check 19. If you do touch it, leave it no larger than you found it. Decisions over or near their limit, if you edit one: `agent-runtime#67` -420 B, `install-core-platforms#72` -117 B, `agent-container#62` -61 B, `prune-policy#26` 19 B, `deploy#32` 29 B, `probe-vendors#49` 140 B, `agent-clone#66` 164 B, `sticky-host#48` 186 B, `budgets#44` 200 B, `projects#65` 250 B. `embarch-core-client` is read-only context here: it lives in `embarch-api`, which this unit does not own.

## Notes

Built over `authed_get` on `/logs/recent?tail=10` (the module's existing authenticated GET, same token as check 4) rather than `CoreClient::logs_recent`, which needs a `CoreConfig` this module never builds. Output shape is unchanged (one more element in `checks`), so `JSON_SCHEMA_VERSION` stays 1. Not run against a live Core: no hardware needed, but no live-Core run was done (debt: run `embarch doctor` against a Core serving `/logs/recent`). `open.md` untouched.
