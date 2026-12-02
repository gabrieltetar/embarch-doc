# 230 — A build variant added to `embarch.toml` during a session builds without restarting the server

**State:** claimed by agent/api/230-a-build-variant-added-mid-session-is-found, 2026-12-02 09:50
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

- [ ] A variant appended to `embarch.toml` after a build call in the same server process is accepted by the next `build_each` call, proven by a host-side test.
- [ ] The refusal, when a variant really is missing, names the config file path it read.
- [ ] Gate green (`../../embarch-fleet/protocol.md` §10).
- [ ] `spec.md`/`decisions.md` updated where they state when configuration is read; `changelog.d/` fragment dropped.
