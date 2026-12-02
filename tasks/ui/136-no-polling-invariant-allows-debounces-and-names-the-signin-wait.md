# 136 — The no-polling invariant states a property the three page scripts have

**State:** claimed by agent/ui/136-no-polling-invariant-allows-debounces-and-names-the-signin-wait, 2026-12-02 09:32
**Source:** Fleet Ready issue (a reviewer's finding on `ui/135`); checked against `embarch-ui` `bac57c7`'s `assets/app.js`, `bench.js` and `desk.js`
**Issue:** EMB-642
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-ui/spec.md`'s Invariants bullet "**Everything live reaches the
browser as SSE**" now says "no client-side timer fetches from a server"
(`ui/135`, `1f4829bf`). That is false at `embarch-ui` `bac57c7`:

- `app.js`: the analog check is debounced with
  `sdAnalogCheckTimer = setTimeout(sdRunAnalogCheck, 250)`, and
  `sdRunAnalogCheck` posts `/api/study-designer/analog-check`.
- `bench.js`: `checkTimer = setTimeout(...)` posts `/api/bench/check`;
  `decisions/bench-editing.md` decision 81 itself calls it "a debounce and
  not a poll".
- `desk.js`: the Linear sign-in wait is a `setTimeout` loop that calls
  `GET /linear/signin/<state>` every 2 s until it resolves. That is a real
  client-side poll.

The rule the bullet is meant to state is narrower, and `decisions/wiring.md`
decision 6 states it: "no client-side interval polling anywhere" — nothing
live is delivered by a browser-side polling loop. When this is done the bullet
states that, says a debounce before a user-triggered check is not polling,
and is true of all three scripts at `main`.

## Notes for the worker

- Doc-only: an `embarch-doc` worktree, no code worktree. Read the three
  scripts in the main checkout's `embarch-ui/assets/`; do not write there.
  Re-check every `setTimeout`/`setInterval` in all three before you write the
  sentence: `ui/135`'s worker was told to stop if another timer fetched, and
  the bullet it wrote is the one this task fixes.
- **The sign-in wait is a code question, not a wording one.** It is a
  client poll decision 6 does not exempt. Do not write it into the spec as
  an exception and do not amend decision 6: file it as its own issue with
  `scripts/fleet-linear.py file --from worker --project embarch-ui` (the poll,
  where it is, which decision it breaks, and the two ways out: an SSE or
  long-poll wait served by the binary, or a decision naming it as the one
  exception), and name the key in your report. The spec bullet may say the
  sign-in wait is tracked under that key.
- Size: `spec.md` is not in reserve. UI decisions near their limit are not
  this unit's to touch.

## Done when

- [ ] The bullet no longer claims no client-side timer fetches, and states a property `app.js`, `bench.js` and `desk.js` have at `main`.
- [ ] The `desk.js` sign-in poll is filed as its own issue and its key named in the report.
- [ ] Gate green (`../../embarch-fleet/protocol.md` §10).
- [ ] `changelog.d/` fragment dropped.
