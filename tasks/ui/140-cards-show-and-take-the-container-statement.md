# 140 — Every page and card shows the engineer's container statement, and a card makes or clears it

**State:** done — header line, both cards and a statement card shipped; host-tested against a fake Core
**Source:** Linear EMB-460; `notes/hil/12-prevention.md` ("The root of trust", the boundary's last rule); `embarch-core/interfaces/hardware.md` and decision 165 for Core's `/statement` routes (`core/200`).
**Issue:** EMB-460
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

Whether a person's act in the UI is protected depends on the engineer's statement that the agent runs in a container. Core keeps that statement (`core/200`): `GET /statement` answers `{stated: true, agent_in_container, date, seq}` or `{stated: false}`, `GET /statement/card` (person token) returns the statement, the exact text the person states and a single-use nonce, and `PUT /statement {agent_in_container, nonce}` (person token) records it. `embarch-core-client` already has `statement`, `statement_card` and `put_statement` (`api/233`). No UI page shows the statement and nothing lets the person make it.

- **The header line**, beside decision 112's Core identity line, on every tab: "Agent in a container: stated by the engineer on <date>" when stated, or "No container stated: the person's acts here are not protected" when not, from `GET /statement` through the person client (`src/config.rs`).
- **The Confirm tab's confirmation and go cards** (decisions 110 and 111) carry the same line above their acts.
- **A statement card**: `GET /statement/card`'s text and the current state, every string escaped the way the Confirm tab escapes the agent's text; a choice of yes or no; submitted with `PUT /statement`, the person's token and the card's nonce; a refusal shown as Core worded it.
- A new decision in `embarch-doc/embarch-ui/decisions/` beside 110 and 111 (in `confirm-tab.md` or a file of its own, whichever keeps both under their limits).

## Why now

`core/200` and `api/233` put Core's routes and the client methods on `main`; this is the UI half of the same chain.

## Done when

- [x] A driven fixture (the browser drive or the route tests the Confirm tab already uses) shows the header line in both states against a fake Core.
- [x] A driven fixture sets the statement once; a second post with the same nonce is refused by the fake Core, and the page shows the refusal.
- [x] The go and confirmation cards show the line.
- [x] A statement text holding markup shows as text.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

No `embarch-ui` file is in size reserve. `confirm-tab.md` is 4,625 B; `core-identity.md` 2,041 B. Near-limit decisions, if you edit one: `trace-view#10` 0 B, `gatt-capture#17` 4 B, `bench-live#90` 12 B, `trace-chart#10` 14 B left. `embarch-api` is a sibling path-dep: read `crates/embarch-core-client`, do not write it. If your work pushes a file into reserve, file `tasks/ui/<NNN>-compact-ui.md` in the same commit.
