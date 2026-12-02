# bench-box: the search for the first hunt's real regression

**Status:** draft, 2026-12-02.

The owner chose a real regression in real firmware for the first hunt ([round 12](../01-interview.md#round-12-the-proposal-accepted-then-its-open-items)). This is what the search for one found, on 2026-12-02, **under WSL, not on the T480**: a regression that passes at an earlier commit and fails at a later one, decided by a test on native_sim. Every fact here was measured or read from the repositories' history; the owner confirmed the outpost case ([embarch-os decision 58](../../../embarch-os/decisions.md)). A range's commit count includes both ends.

## `embarch-dev-bench`

- **No such regression.** Every bug fixed with a test was born with the code its test exercises, so the test never passed earlier.
- **Its best case is a fix hunt**: the length-prefix wrap fixed by `61c96c2`, over `d3b4f62`–`11280de`, 32 commits, about 1 s per incremental step.
- **Its `pd-bench` app has none either.**

## `embarch-outpost`

- **One true regression.** At the Kconfig floor the ring takes more RAM than its budget: 16 slots of 20 B, 320 B against 256 B.
- **Its history**: it passes at `3007626` and `404039d`, comes back with the merge `fd3c9af`, which took the side branch's header wholesale and dropped the size guard and its ztest, and is fixed at `9b95b94`.
- **The check**: a 13-line ztest grafted onto each commit decides it.
- **The range** `404039d`–`6e07fc8`: 30 commits, none unbuildable, about 13 s per clean build on an idle machine.
- **The bisect mode decides the answer.** `git bisect --first-parent` names the merge `fd3c9af`. A plain bisect names `706aeb1` on the side branch, because its parent `332948f` counts as good, as an ancestor of the good commit, though it fails.

## Open

1. **Answered by the owner, 2026-12-02: the outpost regression is the first hunt's case**, bisected with `--first-parent` ([embarch-os decision 58](../../../embarch-os/decisions.md)).
2. Whether a native_sim ztest can fail as a host study on the nRF54L15 DK, as M5 needs. Untried.
3. How the result names the grafted test as an input. The runner's `bisect` ran first-parent on the T480 and found `fd3c9af` ([the first hunt](t480-measured.md#the-first-hunt)).
