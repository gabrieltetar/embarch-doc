# 230 — A build variant added to `embarch.toml` during a session builds without restarting the server

**State:** done — variant list re-read on file change; refusal names the config path
**Source:** Fleet Ready issue (an audit finding); the project config loading behind `build`, `build_each`, `build_and_flash` and `flash`'s `build_variant` in `embarch-api`
**Issue:** EMB-601
**Scope:** api
**Hardware:** none
**Owner:** no

## What

`build_each` called with `build_variant` naming a variant that was added to
the project's `embarch/embarch.toml` after earlier build calls in the same MCP
server process is refused: `project '<name>' has no build variant '<variant>'
(configured: …; "default" is the build with none)`. The file parses and lists
the new variant, and a variant present before the process's first build call
is found. So the server reads the variant list once and keeps it.

To reproduce: call `build_each` once for a project with a variant `a`; append
`[projects.build_variants.b]` with `extra_conf_files` and `defines` to the same
file; call `build_each` with `build_variant: "b"`.

When this is done the variant list is read from `embarch.toml` on each call (or
the server notices the file changed), so a variant added during a session
builds without a restart, and the refusal for a variant that really is
missing names the config file path it read.

## Notes for the worker

- Code repo `embarch-api` plus its `embarch-doc` worktree. Find where the
  per-project `embarch.toml` is read and cached; the shared build machinery is
  in `crates/embarch-firmware-build`, which `embarch-ui` and (soon)
  `embarch-umbrella` path-depend on, so a change to a public item there is a
  shared-crate change: keep its public API as it is unless the fix needs
  otherwise, and say so in the task file if it does.
- Cover it with a host-side test that writes a temp `embarch.toml`, resolves a
  variant, appends a second variant, and resolves that one. No build, flash or
  board is needed for the test.
- This leg takes no new numbered decision. If the fix changes a behaviour an
  existing `embarch-api` decision states (for example when configuration is
  read), amend that decision's text to match and say which; if it needs a new
  decision, stop and say so in the task file.
- Size: `embarch-api`'s `decisions/` has `lease#90` and `test-plans#134` over
  their pin, and `ledger#98` (15 B), `bench-exchange#89`,
  `verify-test-run#146` and `failure-reporting#67` near it; name any you edit
  and pay for growth inside it.

## Done when

- [x] A variant appended to `embarch.toml` after a build call in the same server process is accepted by the next `build_each` call, proven by a host-side test.
- [x] The refusal, when a variant really is missing, names the config file path it read.
- [x] Gate green (`../../embarch-fleet/protocol.md` §10).
- [x] `spec.md`/`decisions.md` updated where they state when configuration is read; `changelog.d/` fragment dropped.

## Result

The MCP server re-reads `embarch.toml` on each project lookup when its mtime or size changed (`src/fresh_config.rs`; the server's own config and a desk repo's own), re-applying the worktree rebase (decision 106), so a project or variant added mid-session is found. `[core]`, `[dev_bench]`, `[publish]` stay startup-read. A file that no longer parses refuses the call naming its path. Amended text, no new decision: `interfaces/config.md` (hot-reload line), `decisions/session-desk.md` (loaded once), `decisions/build.md` 106 (once at startup).

Shared-crate change, additive: `embarch-firmware-build`'s `ProjectConfig` gains `pub config_path: Option<PathBuf>` (`#[serde(skip)]`, set by `Config::load_from_path`); the unknown-variant refusal now reads `(configured in <path>: ...)`. A struct-literal `ProjectConfig { .. }` in a consumer would need the field; none in embarch-ui.
