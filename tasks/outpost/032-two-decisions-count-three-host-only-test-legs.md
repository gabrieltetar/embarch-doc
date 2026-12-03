# 032 — Two decisions count three toolchain-free test legs, not two

**State:** claimed by agent/outpost/032-two-decisions-count-three-host-only-test-legs, 2026-12-03 12:06
**Source:** Linear EMB-643 (a reviewer's note on `outpost/030`); `embarch-outpost/open.md` already says three.
**Issue:** EMB-643
**Scope:** outpost
**Hardware:** none
**Owner:** no

## What

Since `outpost/030` (`embarch-outpost` `67e6eaa`), `host-tests.yml` runs three host-only legs, `decoder_unit.py`, `vocab_check.py` and `cmake -P tests/build_id_compose.cmake`, and `tests/run-all.sh` runs all three, plus the cross-decoder, above its `WEST` guard. Two decisions still say two:

- `embarch-outpost/decisions/testing.md` decision 22's title, "Both toolchain-free test legs run above `run-all.sh`'s `WEST` guard", and wherever its body counts two.
- `suite/decisions/tooling.md` decision 2: "running the two host-only legs of `tests/run-all.sh` — `decoder_unit.py` (31 tests) and `vocab_check.py`".

When this is done both name the three legs, amended in place: no new decision, and each decision's reasoning kept as it stands. This unit changes no code.

## Why now

A reader checking CI against the decisions finds a leg the decisions do not name.

## Dispatch note

- Docs only: there is no code worktree for this unit, only `embarch-doc`.
- `embarch-outpost/decisions/testing.md` has 55 B left under its limit. Keep the amendment to decision 22 near byte-neutral; if it cannot fit, say so in your report rather than spilling into another file.
- `suite/decisions/tooling.md` is not yours: write a `status.d/` fragment naming decision 2 and the exact change (three legs, the `cmake -P tests/build_id_compose.cmake` leg added, since `embarch-outpost` `67e6eaa`), and the supervisor folds it.

## Done when

- [ ] `embarch-outpost/decisions/testing.md` decision 22's title and body no longer say there are two toolchain-free legs.
- [ ] A `status.d/` fragment asks for `suite/decisions/tooling.md` decision 2 to name the three host-only legs CI runs.
- [ ] `python3 scripts/check-docs.py` green, `changelog.d/` fragment dropped if the repo's history should carry it.
