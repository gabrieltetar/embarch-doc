# 143 — The Topology tab's Signals form takes a direct signal's baud

**State:** done — Signals form takes a direct signal baud; Rust test and drive_topology.py check added
**Source:** Linear EMB-396; `suite/studies-guide.md` §4 step 1 ("the form has no `baud` field yet"); `embarch-topology` decision 37.
**Issue:** EMB-396
**Scope:** ui
**Hardware:** none
**Owner:** no

## What

`embarch-ui/assets/app.js` builds the declare body for `POST /api/signals` from name, direction, route and origin only (around line 5912). The proxy, `api_declare_signal` in `src/main.rs`, already takes `embarch_core_client::SignalLink`, which carries `baud: Option<u32>` from `embarch-topology`, so the field passes through to Core unchanged. Core opens a direct signal at its own `baud` (`signal_baud_for` in `embarch-core/src/stream_store.rs`, after `embarch-topology` decision 37); `embarch-api declare-signal --baud` and the `declare_signal` tool both set it. A signal declared from the tab has none, so Core falls back to `EMBARCH_SIGNAL_BAUD`.

When this is done, the Signals form has a `baud` field for a direct route, sent in the declare body when filled and omitted when empty, and the signal list shows a signal's `baud` when it has one. A routed (non-direct) signal's form is unchanged.

## Why now

The tab is the one human surface for declaring a wire (`embarch-ui` decision 10), and a DUT console at 115200 beside an outpost at 1 Mbaud cannot be declared there today.

## Dispatch note

- `embarch-ui/spec/tabs.md` is in reserve (9,264 of 10,240 B, out of reserve at 9,039 B or less), parked under `tasks/ui/141` (`blocked`, `In flux: yes`, the Confirm tab still changing). Prefer not to edit it. If you must, compact `tabs.md` in the same unit, leaving the Confirm row alone and keeping 141's `Must not delete:` list, and say so in your report.
- Decisions near their limit: `topology-tab` 10 (141 B left) and 43 (207 B), `trace-view` 10 (0 B), `bench-live` 90 (12 B), `tab-folders` 100 (113 B).
- `suite/studies-guide.md` is not yours: write a `status.d/` fragment asking for §4 step 1's "no `baud` field yet" sentence to go, and the supervisor folds it.

## Done when

- [x] A test shows a direct signal declared through `POST /api/signals` with a `baud` reaches the stub Core's declare with that `baud`, and one declared without it sends none.
- [x] The form's `baud` field appears only for a direct route, and the signal list shows a stored `baud`.
- [x] `embarch-ui`'s spec or decisions say the form takes a direct signal's `baud`.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for `suite/studies-guide.md`.
