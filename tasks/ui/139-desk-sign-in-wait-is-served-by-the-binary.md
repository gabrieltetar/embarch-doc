# 139 — The desk's Linear sign-in wait is served by the binary, not a browser timer

**State:** done — sign-in wait is SSE from desk.rs signin_events; tests added; spec and decision 6 updated
**Source:** Linear EMB-644; `embarch-ui/decisions/wiring.md` decision 6 ("SSE everywhere, not the mixed SSE/polling split").
**Issue:** EMB-644
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`assets/desk.js` `waitForSignIn` runs a recursive `setTimeout` loop that calls `GET /api/desk/linear/signin/<state>` every 2000 ms while the answer is `waiting`, and stops on any other status or the desk's 404 after 10 minutes. It is the only client timer in `app.js`, `bench.js` and `desk.js` that fetches on a schedule rather than after a user action, and decision 6 says there is no client-side interval polling.

The status route belongs to `embarch-desk` (`src/server.rs` `linear_signin_status`); `embarch-ui` reaches it through its one desk proxy (`src/desk.rs`, `/api/desk/{*rest}`). `src/desk.rs` already does the same thing for the desk's view: `GET /api/desk-events` polls the desk from the binary and pushes to the page. Make the sign-in wait work the same way, inside `embarch-ui`:

- The binary waits on the desk for one sign-in `state` and delivers the result to the page as SSE (or a single held request), ending on the first answer that is not `waiting`, the desk's 404, or the desk being unreachable.
- `waitForSignIn` opens that stream once and reacts to its one result exactly as the loop does today (the same messages, the same `POST /sync` then `load` on success). No client timer fetches.
- `embarch-desk` is not changed.

If a server-side wait turns out to be the wrong shape, the other outcome the issue allows is a decision naming this wait as the single exception to decision 6. Say which you chose and why in the decision you write.

## Why now

A worker found it; it is the one place the SSE invariant in `embarch-ui/spec.md` does not hold.

## Done when

- [x] The sign-in wait is delivered by SSE or a held request served by `embarch-ui`, with no client timer loop fetching; or a decision records it as the single named exception.
- [x] A test covers the binary's wait: a fake desk answering `waiting` then `ok` yields one `ok` event; a 404 yields the not-connected result.
- [x] `embarch-ui/spec.md`'s Invariants bullet on SSE matches the result, and decision 6 is either still true or names the exception.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.

## Dispatch note

No `embarch-ui` file is in size reserve. Near-limit decisions, if you edit one: `trace-view#10` 0 B, `gatt-capture#17` 4 B, `bench-live#90` 12 B, `trace-chart#10` 14 B, `tab-folders#100` 113 B left; `wiring.md` decision 6 is not near its limit. If your work pushes a file into reserve, file `tasks/ui/<NNN>-compact-ui.md` in the same commit.
