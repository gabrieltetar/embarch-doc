# 131 — `doctor` reads a project through `embarch-firmware-build`'s types instead of a hand copy

**State:** done — doctor re-exports embarch_firmware_build::config::ProjectConfig; hand copy and shadow test removed; decision 20 amended in place
**Source:** Fleet Ready issue; `embarch-umbrella/src/config.rs`'s module header and drift test, and `embarch-umbrella` decision 20's second amendment (`decisions/mirrors.md`), checked against `embarch-api/crates/embarch-firmware-build/src/config.rs` on `main`
**Issue:** EMB-624
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

`embarch-umbrella/src/config.rs` declares its own `ProjectConfig` and
`Discovery` as mirrors of `embarch-api`'s, and its header, its drift test's doc
comment and decision 20's second amendment justify the copy the same way: the
real type lives inside `embarch-api`'s binary. That stopped being true when
`embarch-api` `468895e` moved `ProjectConfig`, `Config` and `Discovery` into
`embarch-api/crates/embarch-firmware-build/src/config.rs`; `embarch-ui`
already path-depends on that crate.

The drift guard,
`embarch_api_example_config_has_no_field_this_mirror_does_not_know_about`,
parses `embarch-api/config.example.toml` through a `deny_unknown_fields`
shadow. The real `ProjectConfig` now also has `bootload`, `snapshots` and
`build_variants`, and the real `Config` has `publish`; the shadow lists none of
them and passes only because the example file leaves all four commented out.
The header also names `tests/project_config_fixture.rs`, which does not exist.

When this is done, `doctor` checks 6 to 9 read a project through
`embarch_firmware_build::config`'s own types, the same move decision 20 made
for `CoreConfig` (`pub use embarch_core_client::CoreConfig;`), and the hand
copy and its shadow test are gone. Doctor's per-project reporting (each bad
field reported rather than failing on the first, as the module header says)
stays; only where the type comes from changes.

If linking the crate has to be refused (its dependencies are
`embarch-core-client`, `tokio` with `process`, `serde_yaml`, `toml`, and
`windows-sys` on Windows), record why in decision 20 and make the shadow list
every field the real types declare today.

## Notes for the worker

- Code repo `embarch-umbrella` plus its `embarch-doc` worktree. `embarch-api`
  is read-only context, path-depended on through
  `../embarch-api/crates/embarch-firmware-build`; its sibling link is already
  in the worktree's parent. Do not write outside `embarch-umbrella` and
  `embarch-doc/embarch-umbrella/`.
- **Decision 20 has 32 B left under its pin** (`decisions/mirrors.md`). The
  amendment that says the copy is justified must change to say the copy is
  gone; pay for any growth inside decision 20 itself, and say in the commit
  message what you shortened. Editing decision 20 is not a new decision; this
  leg takes no new numbered decision.
- **`embarch-umbrella/open.md` is in reserve** (4,553 of 5,120 B, 567 B left),
  filed against `tasks/umbrella/127-compact-umbrella.md`, which is `blocked`
  with `In flux: yes`. If this unit has to edit `open.md`, compact `open.md`
  as part of the unit, keeping that task's `Must not delete:` list; otherwise
  leave it alone.
- `prune-policy#26` (19 B), `deploy#32` (29 B) and several `agent-*`
  decisions are at or over their pin; this unit has no reason to touch them.

## Done when

- [x] `doctor` checks 6 to 9 read a project through `embarch-firmware-build`'s types, or decision 20 records why not and the shadow names every current field.
- [x] No comment or doc in `embarch-umbrella` says `ProjectConfig` lives only in `embarch-api`'s binary, or names `tests/project_config_fixture.rs`.
- [x] `cargo build`, `cargo test` and `cargo clippy --all-targets -- -D warnings` pass in `embarch-umbrella`.
- [x] Gate green (`../../embarch-fleet/protocol.md` §10).
- [x] `changelog.d/` fragment dropped; `status.d/` fragment for any suite-level fact made false.
