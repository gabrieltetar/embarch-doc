# 057 — `open.md` links `open/analog.md`

**State:** claimed by agent/dev-bench/057-open-links-its-analog-open-file, 2026-12-03 18:41
**Source:** `embarch-dev-bench/open.md` never links `open/analog.md` (created 2026-11-24, amended by `dev-bench/056` and `doc/104` on 2026-12-03), so the seven analog-capture open items (block rate at 32 ksps, CDC ACM throughput, noise floor and VDD accuracy, port order, the 1 Mbaud control-port setting and SMP update, a non-divisor rate, the post-decision-70 VDD and input check) are reachable only from `spec/analog.md`. Every other sub-project with an `open/` folder indexes it from `open.md`.
**Scope:** dev-bench
**Hardware:** none
**Owner:** no

## What

Add one pointer from `open.md` to `open/analog.md`, in the place and style the file already uses for its sections, without enumerating the items (an enumerated index drifts as items are added, as `api/250` and `core/217` found). Do not edit `open/analog.md` or any other file's items.

Doc size: `open.md` is 3,841 B, 78 B under the reserve line (5,120 B cap); keep the pointer short enough to stay out of it, or file `tasks/dev-bench/<NNN>-compact-dev-bench.md` in the same commit. **`spec.md` is in reserve and parked under `tasks/dev-bench/052` (`In flux: yes`); this task does not touch it.** Decisions are not touched by this task.

## Done when

- [ ] `open.md` links `open/analog.md`.
- [ ] Gate green; `changelog.d/` fragment dropped.
