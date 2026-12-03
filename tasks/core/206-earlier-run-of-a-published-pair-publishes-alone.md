# 206 — The earlier run of a published resumed pair, published alone, does not supersede the pair

**State:** done — earlier run of a published pair is refused 409 naming the later run; decision 149, test
**Source:** Linear EMB-663; `embarch-core/decisions/test-run-publish.md` 149, the pair paragraph; found reviewing `core/205`.
**Issue:** EMB-663
**Scope:** core
**Hardware:** none
**Owner:** no

## What

`core/205` publishes a resumed pair as one zip under the later run's id and writes a companion `published` run-log entry for each earlier `run_id`, marked `pair_run_id`, so retention releases both runs. `revision_of` in `src/test_publish.rs` counts `published` entries by `run_id`, so it counts the companion as the earlier run's revision 1. Publishing the earlier run alone afterwards makes revision 2, naming the pair's manifest as the one it supersedes, while no revision directory exists under the earlier run's id. Read from the code at `68140f6`; no test runs this sequence.

When this is done, Core does one of these, and decision 149 says which and why:

- refuses to publish a run alone once a pair has published it, with a `409` naming the later run; or
- numbers the earlier run's own revisions from its own publishes only, ignoring companion entries, so its first publish alone is revision 1 and supersedes nothing.

Whichever it is, `revision_of`'s other callers (retention, discard, the verifier's segment read, which `core/205`'s review traced) still read companion entries the way they do today.

## Why now

A revision that supersedes a manifest of a different run breaks the chain a reader follows from one revision to the next, and the earlier run's revision 2 would have no revision 1 to compare against.

## Dispatch note

`embarch-core/interfaces/hardware.md` is in reserve, filed under `tasks/core/201`; this unit should not touch it. `run-log` decision 111 has 120 B left, if you edit it.

## Done when

- [x] A unit test seals an interrupted run, resumes it, ends the resume, publishes the later run, then publishes the earlier run alone, and gets the behaviour 149 states (its revision number and the manifest it names, or the `409` and its text).
- [x] Decision 149 says what happens when the earlier run of a published pair is published alone.
- [x] `cargo build`, `test`, `clippy --all-targets -- -D warnings` green.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
