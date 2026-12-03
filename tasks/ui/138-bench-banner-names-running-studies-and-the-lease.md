# 138 — The desk's bench banner names a running study and the lease holder

**State:** claimed by agent/ui/138-bench-banner-names-running-studies-and-the-lease, 2026-12-03 01:03
**Source:** Linear EMB-608, found reading `embarch-desk/open.md` ("Is the bench busy?" sees studies only) and finding the UI no longer checks studies either.
**Issue:** EMB-608
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

Selecting a desk with a saved bench calls `showBenchBanner(desk)` in `assets/app.js`; "Review it on Topology" calls `window.embarchBench.showBench(desk.bench, …)` in `assets/bench.js`, which puts the bench on the canvas. Nothing in that path reads Core's study list or its lease. Commit `e97b7f5` fetched `/api/studies`, filtered `status === "running"` and named the study before loading; `c52124f` (bench editor phase 4, round 1) replaced the load and the check went with it. Decision 57 (`embarch-ui/decisions/shell.md`) still says the banner names any study Core lists as running first.

Bring the check back, before anything is put on the canvas, and name the bench lease's holder too: a flash or bootload is not in the study list, and since `embarch-core` decision 93 every such call by a leasing session runs under the lease, served at Core's `GET /lease` (404 when none is live). If the page has no route to it, add a proxy beside `studies_api::api_studies` in `src/main.rs`.

## Why now

The banner's promise in decision 57 is false, and a person can put a bench on the canvas while a study or a flash holds it.

## Done when

- [ ] With a study Core lists as `running`, selecting a desk with a saved bench shows the study's name or id in the banner before anything is put on the canvas, checked by a UI test against a stubbed `/api/studies` (`tests/browser/drive_desk.py` already reaches the banner).
- [ ] With a lease live, the banner names its holder; with none (404) or Core unreachable, it says so in a line rather than staying silent.
- [ ] With no running study and no lease, the banner reads as today.
- [ ] Decision 57 describes what the banner names; the stale comment above `showBenchBanner` goes.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.

## Dispatch note

Leave `embarch-desk/open.md` alone: it is another scope, and the supervisor resolves its "Is the bench busy?" bullet at the fold. No `embarch-ui` file is in size reserve and `shell#57` is not near its limit; near-limit decisions, if you edit one: `bench-live#90` 12 B, `tab-folders#100` 113 B, `topology-tab#43` 207 B left. If your work pushes a file into reserve, file `tasks/ui/<NNN>-compact-ui.md` in the same commit.
