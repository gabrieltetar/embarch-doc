# 198 — Core fails to build when topology's safe-off line cap and its own write cap disagree

**State:** done — const assertion in exchange.rs ties MAX_WRITE_BYTES to topology MAX_SAFE_OFF_LINE_LEN
**Source:** Fleet Ready issue; `embarch-topology/src/hardware/instrument.rs` `MAX_SAFE_OFF_LINE_LEN` ("assumed equal") checked against `embarch-core/src/exchange.rs` `MAX_WRITE_BYTES` on `main`
**Issue:** EMB-625
**Scope:** core
**Hardware:** none
**Owner:** no

## What

`embarch-topology` accepts a declared safe-off line of up to
`MAX_SAFE_OFF_LINE_LEN` (4096) bytes, and its own note says the number mirrors
the write cap Core puts on an exchange's line, "assumed equal", because
topology cannot depend on Core. Core's cap is `MAX_WRITE_BYTES` (4096) in
`src/exchange.rs`, enforced there and in `src/instrument.rs`'s line check.
Nothing compares the two. If Core's cap ever drops, a safe-off accepted at
declaration is refused at the moment a study's stop or abort has to switch a
load or supply off.

Core already depends on `embarch-topology` with the `hardware` feature, where
the constant is public as
`embarch_topology::hardware::instrument::MAX_SAFE_OFF_LINE_LEN`. When this is
done, Core asserts at compile time that the two agree (a `const` assertion
beside `MAX_WRITE_BYTES`), or derives one from the other, so changing either
constant alone fails `cargo build` in `embarch-core`.

## Notes for the worker

- Code repo `embarch-core` plus its `embarch-doc` worktree. `embarch-topology`
  is read-only context: the dependency only runs Core to topology, so the check
  lives in Core.
- Prove it once by hand: change one constant (say which side in the commit
  message), watch `cargo build` fail, restore. Do not commit the broken state.
- No new numbered decision is expected and this leg takes none (stop and say
  so in the task file if one turns out to be needed). If `embarch-core`'s spec
  states the safe-off length limit, make it say the two caps are checked equal.
- Size: `embarch-core`'s `decisions/` has several files over their pin
  (`signing#110`, `analog-capture#127`, `host-study#95`, `definitions#133`,
  `lease#93`, `stopping-a-study#128`); this unit has no reason to touch any of
  them.
- The native Windows build of `embarch-core` is a debt the owner runs, not a
  gate item (`gate.md`); record it in the task file.

## Done when

- [x] Changing either constant alone fails `cargo build` in `embarch-core`.
- [x] The commit message says which side was changed by hand to check it.
- [x] Gate green (`../../embarch-fleet/protocol.md` §10).
- [x] `changelog.d/` fragment dropped; spec updated if it states the limit.

## Notes

Native Windows build of embarch-core not run (owner's debt, gate.md). Spec does not state the safe-off length limit, so it is unchanged. Hand check: Core-side `MAX_WRITE_BYTES` set to 4095, `cargo build` failed on the assertion, restored.
