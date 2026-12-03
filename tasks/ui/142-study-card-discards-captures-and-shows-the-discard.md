# 142 — A finished study's card discards its captures, and the study view shows a discard

**State:** done — person-token Discard on the Live Study card, discard shown from GET /study/{id}/log; decision 116, host-tested against a stub Core
**Source:** Linear EMB-635; `embarch-core/open.md` ("`embarch-ui` alone sends the person's token ... and does not call the discard yet"); `embarch-core` decision 112.
**Issue:** EMB-635
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-core` decision 112 serves `POST /study/{study_id}/discard`: it deletes the run's `streams/` and appends a `discarded` run-log entry carrying the scope of the token that asked, and only the person's token may discard a run that failed, errored, timed out, was inconclusive or was published. `GET /study/{id}/log` returns the run's entry, its latest publish and its discard. `embarch-ui` sends the person's token (its decision 103) but has no route or button that calls `/discard`, and its study list and study view (`src/studies_api.rs`) never read `GET /study/{id}/log`, so nothing shows a discard.

When this is done:

- A UI route proxies `POST /study/{id}/discard` with the person's token, the way `src/confirmations.rs` already sends person-scoped calls to Core.
- A finished study's card has a Discard action that names what is deleted (the captures) and what stays (the run-log entry and the capture hashes), asks for a confirm, sends nothing before it, and shows Core's refusal body unchanged on a `403` or `409`.
- The study view reads `GET /study/{id}/log`; a run with a discard shows "captures discarded" with its scope and time in place of the stream views. A run with no discard reads as today.

An agent-side discard (a verb, tool or person command) is `embarch-api`'s, filed separately as EMB-605; this unit is the person's surface only.

## Why now

The person cleaning up a research session's scans has no way to discard from the UI, and a reader of a run's history cannot see that its captures are gone or which token removed them.

## Dispatch note

- `embarch-ui/spec/tabs.md` is in reserve (9,264 of 10,240 B, out of reserve at 9,039 B or less), parked under `tasks/ui/141` (`blocked`, `In flux: yes`, Confirm tab still changing). If this unit edits it, compact `tabs.md` in the same unit, keeping 141's `Must not delete:` list, and say so in your report; otherwise leave it. Decisions near their limit: `trace-view` 10 (0 B), `bench-live` 90 (12 B), `tab-folders` 100 (113 B).
- `embarch-core/open.md`'s "does not call the discard yet" line is not yours: name it in your report and the supervisor changes it at the fold.

## Done when

- [x] Against a stub Core, the Discard action sends `POST /study/<id>/discard` with the person's token only after a confirm, and shows a `403` or `409` body unchanged.
- [x] A study whose `GET /study/<id>/log` carries a discard shows "captures discarded", its scope and its time, and offers no stream view.
- [x] A study with no discard reads as today.
- [x] `embarch-ui`'s spec or decisions describe the action.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `features.d/` row if it adds a feature, `status.d/` fragment for anything suite-level it made false.

## Unblocked

A first dispatch stopped because `embarch-core-client` had no call for either route (EMB-664). `api/238` added `CoreClient::discard_study(study_id)` and `study_log(study_id)`, each returning Core's JSON and a refusal as `embarch-core returned {status}: {body}` (`embarch-api` decision 157); call those, with the person's token the UI already holds. Core's discard answers `403` to the agent's token for a run only the person may discard, `409` for a run still running or already discarded, and `404` for a run its log does not have. The branch `agent/ui/142-study-card-discards-captures-and-shows-the-discard` from that first dispatch is still pushed with no `embarch-ui` commits; resume onto it or start fresh. The `embarch-core/open.md` line is untouched.
