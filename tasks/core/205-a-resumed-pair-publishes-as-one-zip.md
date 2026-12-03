# 205 — a resumed Test run publishes as one zip with the run it resumes

**State:** done — a resumed pair publishes as one zip under the later run id; host-side only, native Windows build unrun
**Source:** Linear EMB-609; decisions 149 (`embarch-core/decisions/test-run-publish.md`, last paragraph) and 153 (`decisions/test-run-resume.md`); `embarch-core/open.md` ("A resumed pair is not published as one zip (153)").
**Issue:** EMB-609
**Scope:** core
**Hardware:** none
**Owner:** no

## What

Decision 153 lets `POST /test-runs/{run_id}/resume` prepare a new run of the tests an interrupted run left, linked by `resumes`. Decision 149 designs how the two publish: `report-data` reads the earlier record through that link and reports each test's latest verdict across the pair, the manifest names both records, both `result.json` and both runs' study files, and a `published` entry is made for each run id so retention releases both. Today `resumes` is written into the record (`src/test_run_record.rs`) and copied into `report-data.json` as a bare id (`src/test_publish.rs` `test_report_data`), and nothing reads the earlier run: publishing the later run reports only its own tests, and the earlier run's captures are released only if it is published separately.

- Write the pair's zip layout (where the earlier run's record and `result.json` sit) in `embarch-doc/embarch-core/interfaces/test-runs.md` first.
- In `test_report_data`, when the record names `resumes`, load the earlier run's record and `result.json` (ended `interrupted` and sealed, as `ended_run` checks for the later one) and report each test's latest verdict across the pair; a test kept from the earlier run says which run judged it.
- In `publish_run`, put both records, both `result.json` and both runs' study files in the manifest, and append a `published` entry for each `run_id`.
- Refuse a pair whose earlier run's captures were discarded or swept, as a single run is refused today.

## Done when

- [x] A unit test seals an interrupted run with one finished test, resumes it, ends the resume and publishes it: `report-data.json` lists every selected test once with its latest verdict, and the manifest names both records and both `result.json`.
- [x] The run log gets a `published` entry for each of the two run ids, and retention releases both runs' studies.
- [x] Publishing a run with no `resumes` produces the same `report-data.json` and manifest as before (existing tests unchanged).
- [x] The pair's layout is in `interfaces/test-runs.md`; decision 149 and `open.md` say it is built.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

Do not touch `embarch-api`: its Test-run verifier (`src/verify_test.rs`, decision 146) needs its own unit to read the pair's layout, and the supervisor files it once this lands. Restoring a swept pair through decision 168's route is out of scope; say in `open.md` whether 168 covers a pair. `embarch-core/interfaces/hardware.md` is in reserve (11,112 of 12,288 B) and filed against `tasks/core/201-compact-core.md` (open); leave it alone. Decisions over their limit: `signing#110`, `analog-capture#127`, `host-study#95`, `definitions#133`, `lease#93`, `stopping-a-study#128`; near it: `run-log#111` (120 B left), `test-run-go#135` (132 B), `call-log#122` (141 B), `instruments#104` (144 B). Do not grow them; if 149 or 153 cannot take the change within their limits, write a new decision beside 149 and point to it. If your work pushes a file into reserve, file `tasks/core/<NNN>-compact-core.md` in the same commit.

## Hardware-verification debt

The native Windows build of embarch-core was not run (the owner's: Windows `cargo.exe` from the main checkout). No board is involved. A real resumed run's publish was not run; the pair is tested over the router with fixture runs only. embarch-api's verifier (`src/verify_test.rs`, decision 146) does not yet read `resumed/<run_id>/`, `judged_by_run` or `resumed_runs`: the supervisor files that unit.
