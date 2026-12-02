# 104 — Decisions 17 and 12 stop describing the retired FFI surface as live

**State:** done — decisions 17 (seals) and 12 (versioning) say the FFI surface was retired 2026-11-10; 4270 B and 4325 B, under the 4352 B pins
**Source:** Fleet Ready issue; checked against `embarch-study-designer/decisions/seals.md`, `decisions/versioning.md`, `decisions/crate.md` and `spec.md` on `main`
**Issue:** EMB-630
**Scope:** study-designer
**Hardware:** none
**Owner:** no

## What

The FFI staticlib and its `ffi` feature were retired on 2026-11-10
(`spec.md`: "No `extern "C"` surface", decisions 7 and 23). Decision 23 in
`decisions/crate.md` got a dated note ("Retired 2026-11-10 with the FFI
surface (decision 7)."). Two implementation findings elsewhere did not, and
still read in the present tense:

- `decisions/seals.md` decision 17: "**The FFI decode surface still checks the
  first seal only.** ... Left as-is with the reason written at the call
  site." There is no call site left.
- `decisions/versioning.md` decision 12: "**The FFI exposes the wire constant
  only**; dev-bench is not a party to the host hop." The constant now reaches
  dev-bench by its build reading `schema_version.rs` at configure time
  (`open.md`, "No consumer builds this crate `no_std` any more").

When this is done each finding keeps its history and says, in the shape of
decision 23's note, that the surface it describes was retired on 2026-11-10.

## Notes for the worker

- Doc-only: an `embarch-doc` worktree, no code worktree. Confirm the
  retirement in the main checkout's `embarch-study-designer` (no `src/ffi.rs`,
  no `ffi` feature); do not write there.
- **Size is the hard part.** Both decisions are pinned under `DOC-BUDGET.md`'s
  per-decision cap: `seals.md` decision 17 has **72 B** left and
  `versioning.md` decision 12 has **67 B**. A dated note longer than that must
  be paid for inside the same decision, by tightening the finding it annotates
  or a neighbouring sentence, never by moving text to another decision.
  `python3 scripts/check-doc-size.py --decisions` is the check.
- No new numbered decision: this annotates two existing findings.

## Done when

- [x] Neither decision describes the FFI surface in the present tense, and each says when and with what it was retired.
- [x] Both decisions are at or under their pins (`check-doc-size.py --decisions`).
- [x] Gate green (`../../embarch-fleet/protocol.md` §10).
- [x] `changelog.d/` fragment dropped.
