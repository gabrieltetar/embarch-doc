# 031 — Promptu forks F6 to F10 are recorded as decided

**State:** done — F6 to F10 decided as built, decision 49; open lists no decided fork; contract cites fixed
**Source:** EMB-629 — Promptu forks F6 to F10 are listed as open though decided
**Issue:** EMB-629
**Scope:** promptu
**Hardware:** none
**Owner:** no

## What

`embarch-promptu/docs/forks.md` lists F6 to F10 under "Can wait", on
provisional defaults since 2026-10-29, and `embarch-promptu/open/steps-1-3.md`
says six forks wait for the owner (F5 to F10), though F5 was decided on
2026-11-23. The owner's call (2026-12-04): each is decided as recommended,
option (a):

- F6: auto memory only, until a subagent-memory or personal-memory folder is
  in use.
- F7: labels are checked on every write to a topic file.
- F8: warnings go to Claude only.
- F9: a `CLAUDE.md` gets one memory-menu entry per `## ` section.
- F10: the 24-bit memory ids are accepted.

`promptu/030` withdrew step 5's L1, L18, L19 and L21, and `docs/contract.md`
still cites "forks L1–L22" in three places (lines 3, 643 and 825 at
`embarch-promptu` `6de0dc3`); bring those to the range `spec.md` now states.

When this is done, each is marked decided with the date in `forks.md`,
recorded in this sub-project's decisions (numbered per `DOC-CONVENTIONS.md`),
and `open/steps-1-3.md` lists no decided fork.

## Why now

The provisional defaults are what is built; the docs still present them as
open questions.

## Done when

- [x] F6 to F10 are marked decided in `docs/forks.md` and recorded in
      `embarch-promptu/decisions` (one entry or five, the worker's call).
- [x] `open/steps-1-3.md` lists no decided fork, F5 included, and
      `open.md`'s index still matches it.
- [x] Gate green (`../../embarch-fleet/gate.md`); `changelog.d/` fragment.
