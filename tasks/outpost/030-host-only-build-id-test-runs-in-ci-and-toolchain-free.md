# 030 — The host-only build-ID test runs in CI and in a toolchain-free `run-all.sh`

**State:** claimed by agent/outpost/030-host-only-build-id-test-runs-in-ci-and-toolchain-free, 2026-12-02 05:13
**Source:** Fleet Ready issue; `cmake -P tests/build_id_compose.cmake` measured passing with no Zephyr, `west` or SDK on 2026-12-02 by its filer
**Issue:** EMB-615
**Scope:** outpost
**Hardware:** none
**Owner:** no

## What

`tests/build_id_compose.cmake` (outpost 027, `9b95b94`) is host-only:
`cmake -P tests/build_id_compose.cmake` needs only `cmake`. Three places miss
it:

- `.github/workflows/host-tests.yml` runs `decoder_unit.py` and
  `vocab_check.py` only. Its own header says a new host-only leg added to
  `run-all.sh` must be added there in the same commit; this one was not.
- `tests/run-all.sh` runs the build-ID leg after the `WEST="${WEST:?…}"` and
  `ZEPHYR_BASE` guards, so a toolchain-free run exits before reaching it,
  though the script's header orders host legs first for exactly that reason.
- `README.md`'s test list names `decoder_unit.py`, `vocab_check.py`,
  `cross_decoder.py`, `tests/unit` and `tests/native_sim_stream`, and neither
  `tests/build_id_compose.cmake` nor `tests/overflow_block` (also outpost
  027).

When this is done `host-tests.yml` has a job running `cmake -P
tests/build_id_compose.cmake` and its header lists three host legs;
`run-all.sh` runs the build-ID leg before the `WEST` guard, so
`WEST= ZEPHYR_BASE= tests/run-all.sh` reaches and passes it; the README
describes both missing tests and its "A green check means …" sentence is true;
and `embarch-doc/embarch-outpost/open.md`'s line about what `host-tests.yml`
runs names all three legs.

## Notes for the worker

- Run `cmake -P tests/build_id_compose.cmake` yourself, and
  `WEST= ZEPHYR_BASE= tests/run-all.sh` before and after the move, and quote
  the relevant exit lines in your report. Do not run any Zephyr or `west`
  build: that is a toolchain leg, not yours.
- The CI job: use a runner image that already has `cmake`, or install it in
  the job; the worker's call. You cannot run the workflow; say so rather than
  claiming it green.
- `embarch-outpost` links `embarch-core`, `embarch-ui` and
  `embarch-study-designer` beside your worktree for `cross_decoder.py` and
  `vocab_check.py`; the gate is `../../embarch-fleet/gate.md`.
- No file of yours is in the size reserve. Decisions near their limit:
  `manifest#9` 3 B, `wire#23` 4 B, `clocks#17` 26 B, `testing#26` 55 B. Do
  not touch them; if `testing#26` would need a line, it does not get one in
  this unit.
- Burndown leg: no new numbered decision.

## Done when

- [ ] `host-tests.yml` has a job running `cmake -P tests/build_id_compose.cmake`, and its header lists three host legs.
- [ ] `tests/run-all.sh` runs the build-ID leg before the `WEST` guard.
- [ ] `README.md` describes `tests/build_id_compose.cmake` and `tests/overflow_block`.
- [ ] `embarch-doc/embarch-outpost/open.md` names the legs the workflow runs.
- [ ] `changelog.d/` fragment dropped.
- [ ] Gate green (`../../embarch-fleet/gate.md`).
