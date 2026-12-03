# 234 — `verify` reads `embarch/core-fingerprint`, and `status` names the container statement

**State:** done — verify reads embarch/core-fingerprint (attested only in container mode); status names the container statement; decision 154
**Source:** Linear EMB-459; `notes/hil/12-prevention.md` ("The root of trust"); decision 153 (`embarch-api/decisions/container-mode.md`) for container mode.
**Issue:** EMB-459
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`verify` calls a zip attested only when `--attested-fingerprint` matches (`src/verify.rs`, `VerifyOptions.attested_fingerprint`, ~259); nothing reads the `embarch/core-fingerprint` file Core's elevated install writes into each registered repo. `status` prints Core's `/status`, which now carries `statement` (`core/200`), and says nothing of it.

- `verify <zip>` with no `--attested-fingerprint`, run inside a repo holding `embarch/core-fingerprint`: use that file, and say where the fingerprint came from.
- **In container mode** (`container::detect`, decision 153), a match reads attested: "fingerprint from `embarch/core-fingerprint`, read-only in this container".
- **Outside container mode**, a match never reads attested: "matches `embarch/core-fingerprint`; fingerprint not protected here: the agent shares this account and could have rewritten the file".
- An explicit `--attested-fingerprint` still wins, as today.
- `status` (CLI and MCP tool) prints "agent in a container: stated <date>" or "no container stated", from `/status`'s `statement`.
- A new decision in `embarch-doc/embarch-api/decisions/verify.md`; `interfaces/verify.md` for the result, `interfaces/tools.md` for `status`.

## Why now

The atlas's study and test facts (EMB-462, waiting in Fleet Ready) run `verify` and are blocked on this.

## Done when

- [x] A fixture zip with a matching file reads attested in container mode, and not attested, with the "not protected here" line, outside it.
- [x] An explicit flag wins over the file.
- [x] With no file and no flag, the result is today's.
- [x] `status` prints the statement or its absence against a fake Core.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

No `embarch-api` file is in size reserve. Decisions over their limit, if you edit one: `lease#90` (504 B over), `test-plans#134` (231 B over); near it: `ledger#98` 15 B, `bench-exchange#89` 122 B, `verify-test-run#146` 158 B left. Do not grow an over-limit decision. `crates/embarch-core-client` is a shared crate: keep any change there additive. If your work pushes a file into reserve, file `tasks/api/<NNN>-compact-api.md` in the same commit.
