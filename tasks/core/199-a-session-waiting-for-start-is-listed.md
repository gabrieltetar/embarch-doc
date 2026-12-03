# 199 — A session study waiting for its Start is in Core's study list

**State:** done — GET /studies lists a session study waiting at Start as running
**Source:** Linear EMB-567, found during the first analog session on a dev bench started from `embarch-api`.
**Issue:** EMB-567
**Scope:** core
**Hardware:** none
**Owner:** no

## What

A study submitted with a `session` waits for its person's Start (Core decision 127) and reads `running` from `GET /study/{id}`, but `GET /studies` does not list it, so `embarch-api list-studies` shows it nowhere. `embarch-ui`'s `watch_running` follows every `pending` or `running` study it finds in that list (`embarch-ui` decision 69), so its prompt stream stays empty and the Start prompt never opens unless someone opens that study by id.

Make `GET /studies` list a session study waiting at its Start prompt as `pending` or `running`, consistent with what `GET /study/{id}` reports for it. Find what decides a study is listed (its results folder, its start time) and `src/session_run.rs`, and fix it in Core. `embarch-ui` is read-only context: once Core lists the study, `watch_running` should follow it with no UI change; if you find the UI needs one too, say so in the task file rather than reaching across.

## Why now

Every session study started from `embarch-api` hides its own Start prompt from the UI, which is the prompt the person has to answer for the study to run.

## Done when

- [x] A Core test submits a session study, leaves it waiting at Start, and finds it in `GET /studies` as `pending` or `running`.
- [x] Core's docs that say what `GET /studies` lists (its interface doc and spec) say a study waiting at Start is included; edit in place.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped. The native Windows build of `embarch-core` is a debt for the owner, recorded here.

## Dispatch note

No `embarch-core` file is in size reserve. Decisions over or near their limit, if you edit one: `signing#110` -2615 B, `analog-capture#127` -1180 B (decision 127 is the session's wait for Start, so cite it rather than amending it), `host-study#95` -799 B, `definitions#133` -233 B, `lease#93` -144 B, `stopping-a-study#128` -114 B, `run-log#111` 120 B, `test-run-go#135` 132 B, `call-log#122` 141 B, `instruments#104` 144 B left.

## Done

`GET /studies` read results directories only, and a session study has none until its Start is answered (`run_session_study` creates it after the prompt), so its job-registry row was never seen. `studies_handler` now prepends a `running` row for each registry job in `pending`/`running` with no directory on disk (`live_without_results_rows`, `src/study.rs`), no `steps`/`taps`/times and a `note`. Test: `a_session_study_waiting_at_start_is_listed_as_running_before_it_has_a_results_directory`. Interface doc `interfaces/studies.md` edited in place; spec does not describe the listing.

`embarch-ui` needs no change: `watch_running` follows `running` rows. Not verified against a live UI.

Debt for the owner: native Windows build of `embarch-core` (main checkout, `cargo.exe` over UNC) not run.
