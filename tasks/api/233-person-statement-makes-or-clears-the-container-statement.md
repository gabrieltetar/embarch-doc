# 233 — `embarch-api person statement` makes or clears the container statement

**State:** claimed by agent/api/233-person-statement-makes-or-clears-the-container-statement, 2026-12-03 01:47
**Source:** Linear EMB-456; `notes/hil/12-prevention.md` ("the CLI covers every act the UI does"; the statement is recorded "with the person's token, at `embarch init` or later on the card").
**Issue:** EMB-456
**Scope:** api
**Hardware:** none
**Owner:** no

## What

Core keeps the engineer's statement of where the agent runs (`embarch-core` decision 165, landed in `core/200`): `GET /statement` answers either token with `{stated: true, agent_in_container, date, seq}` or `{stated: false}`; `GET /statement/card` (person token only) returns the statement, the exact text the person states and a single-use nonce; `PUT /statement` (person token only) spends the nonce and appends the run-log entry. Nothing in `embarch-api` calls them, so a person with no UI open has no way to make the statement.

Add a `statement` subcommand to the existing `person` verb (`src/person_cli.rs`, the verb `src/cli.rs` dispatches as `Commands::Person`):

- `embarch-api person statement` prints Core's current statement and its date, or "no container stated".
- `embarch-api person statement --container yes|no`: `GET /statement/card` with the person's token, print Core's text and the current state, ask for a typed `yes` through the same `ask` the other person acts use, then `PUT /statement` with the card's nonce. No typed yes, nothing is sent.
- **Refused in container mode** (`container::detect`, `embarch-api` decision 153) before any token is read, saying to make the statement from the person's own terminal.
- The MCP server registers none of it; the existing test that the MCP server registers no `person` subcommand covers the new one.
- Client methods for the three routes go in `crates/embarch-core-client` with `TokenScope::Person` where the route needs it, so `embarch-ui` can call the same methods later (EMB-460 is queued behind this).

## Why now

The container-statement chain is being built issue by issue; Core's half landed in `core/200`, and umbrella's `init --container` (EMB-450) waits on this verb.

## Done when

- [ ] Against a fake Core, `--container yes` sends the person's token and the card's nonce, and `--container no` clears it.
- [ ] Without a typed yes, nothing is sent (a fake Core counting `PUT /statement` calls sees zero).
- [ ] In container mode the subcommand refuses before reading any token.
- [ ] The MCP server registers no `person` subcommand, the new one included.
- [ ] `embarch-doc/embarch-api/interfaces/tools.md` documents the subcommand where the `person` verb is documented; `spec.md` and `open.md` updated as they need.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

No `embarch-api` file is in size reserve. Decisions over their limit, if you edit one: `lease#90` (504 B over), `test-plans#134` (231 B over); near it: `ledger#98` 15 B, `bench-exchange#89` 122 B, `verify-test-run#146` 158 B left. Do not grow an over-limit decision; a new numbered decision for this verb is yours to write if it needs one. `crates/embarch-core-client` is a shared crate: keep the change additive. If your work pushes a file into reserve, file `tasks/api/<NNN>-compact-api.md` in the same commit.
