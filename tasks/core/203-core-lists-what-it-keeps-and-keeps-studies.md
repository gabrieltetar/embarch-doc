# 203 — Core lists the definitions it keeps, and keeps a study by its hash before it runs

**State:** done — GET /definitions and study kinds on POST /definitions; decision 167
**Source:** Linear EMB-453; `notes/hil/12-prevention.md` ("The repo is the boundary's one door"); decision 133 (`embarch-core/decisions/definitions.md`) and `interfaces/definitions.md`.
**Issue:** EMB-453
**Scope:** core
**Hardware:** none
**Owner:** no

## What

Decision 133 keeps a test, suite, plan, bench, capability or hook mapping by hash (`POST /definitions`, `GET /definitions/{hash}`, `src/definitions.rs`) with no way to list them, and takes no study. Core keeps each study it runs as `study.json` in the run's folder (`src/host_study.rs` `STUDY_FILE`; `src/study.rs` for a dev-bench study). Nothing lists either, so the person's mirror cannot fill the person's `embarch/` from Core's copies.

- `POST /definitions` also takes `kind: "study"` (a dev-bench study) and `kind: "host_study"`, each checked by `embarch-study-designer`'s own validation (`Study::validate`, `HostStudy::validate`), and kept by hash like the rest.
- `GET /definitions` (either token): `[{hash, kind, name, scope, time}]`, optionally `?kind=`, sorted by time. A study kept in a run's folder is listed too, with its `run_id`, hashed as kept.
- The same study posted twice, or posted and then run, is listed once, with each `run_id` it ran under.
- A new decision in `decisions/definitions.md` citing 133, and the route in `interfaces/definitions.md`.

## Why now

The person's mirror (EMB-458, waiting in Fleet Ready) is blocked on it.

## Done when

- [x] A host study posted twice is kept once and listed once.
- [x] A study that ran is listed with its `run_id`, and its hash equals its `study.json`'s.
- [x] An invalid study is refused with the crate's reason.
- [x] `?kind=` filters, and the route is documented.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

`embarch-core/interfaces/hardware.md` is in reserve (11,112 of 12,288 B, 1,176 B left) and filed against `tasks/core/201-compact-core.md` (open); leave it alone unless this route must be listed there. Decision 133 is already 233 B over its limit: do not grow it; write the new decision beside it and point to it. Other over-limit decisions: `signing#110`, `analog-capture#127`, `host-study#95`, `lease#93`, `stopping-a-study#128`. `embarch-study-designer` is a sibling path-dep: call its validation, do not write it. If the route count Core documents moves, move it. If your work pushes a file into reserve, file `tasks/core/<NNN>-compact-core.md` in the same commit.

## Hardware and Windows debt

None for hardware. The native Windows build of `embarch-core` was not run (unrunnable from a worktree); the owner runs it from the main checkout.
