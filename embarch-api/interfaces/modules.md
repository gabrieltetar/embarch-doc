# embarch-api: modules

**Status:** active, 2026-09-04.

The module map. Split out of [spec.md](../spec.md) §5 on 2026-09-04 under
[DOC-COMPACTION.md](../../DOC-COMPACTION.md) §9 — a reference table is not cold,
it is loaded deliberately. Read it when you need to know *where* something
lives; `spec.md` alone still answers what is true.

Current truth: [spec.md](../spec.md). Why: [decisions.md](../decisions.md).

| Module | Owns |
|---|---|
| `main.rs` | clap CLI, config resolution, logging init, dispatch to the MCP server or `cli.rs` — and `versions`, answered *before* config resolution so a broken config cannot hide it (`patches` and `stack` likewise: git only, `patches.rs`, `stack.rs`) |
| `config.rs` | TOML schema, load, validation — unique names, path existence, discovery-branched required fields |
| `zephyr.rs` | the live `boards/`/`app/`-or-`apps/` scan (decision 63), target cross-product, file-backing validation, build-dir and artifact-path assembly. **Pure filesystem and YAML reads — no `west`, no network** |
| `resolve.rs` | the one place every front-end branches on `discovery`, turning a project plus a selection into a build plan and a chip |
| `build.rs` | subprocess execution for a discovery-agnostic build plan. The one module behind this package's `lib` target ([decisions](../decisions/tests.md) 46) |
| `reflash.rs` | the check → build → flash → submit sequence, and the no-`git checkout` refusal with its test |
| `study.rs` | the shared seal-recomputation helper both front-ends call |
| `capacity.rs` | decision 27's capacity message — which field overflowed, and its limit. Runs **only after `serde` has already refused** a submission, so it can never reject one `serde` would accept |
| `tools.rs` / `cli.rs` | the two front-ends; thin glue over the same modules |
| `logging.rs` | the rolling per-user logfile |
| `json_out.rs` | the one place a `serde_json` value becomes text, so the only place `schema_version` is stamped |
| `tests/` | the recorded acceptance criteria, one file per area ([decisions](../decisions/tests.md) 46). **No hardware, no live Core, no added dependency** — a mock Core on loopback is the ceiling. `versions` is pinned to answer with no config at all |
| `dev_bench.rs` | turns `[dev_bench]` config into a `resolve::Resolved`, reusing `build.rs`'s `BuildLocks`/`run_build` and `embarch-core-client`'s `CoreClient::flash` unchanged, for `build_dev_bench`/`flash_dev_bench`/`build_and_flash_dev_bench`/`reset_dev_bench`. Deliberately outside `[[projects]]` ([decisions](../decisions/dev-bench.md) 32, 45) |
| `scope.rs` | the seven `scope_*` tools' and subcommands' request bodies and reports, and the waveform CSV and screenshot PNG they write where the API runs; the client half is `crates/embarch-core-client/src/scope.rs`, `CoreClient::scope_call` ([decisions](../decisions/instruments.md) 165) |
| `crates/embarch-core-client/` | `CoreClient` — every Core endpoint, bearer injection, per-call timeouts, the topology-branched flash transport, typed `409`/`404`, and the confirmation routes (`pending_confirmations`, `confirmation_card`, `confirm`: the person's act, so no tool or subcommand relays them; each returns `serde_json::Value` like `post_definition`, a refusal as `embarch-core returned {status}: {body}`) — plus token discovery and the study event stream, whose decoder is byte-fed with no I/O of its own. **A workspace member and default-member of this repo** (decision 56), not merely a path dependency — but `embarch-ui` still path-depends on it from outside this repo, so a change here reaches a repo this one does not own (decision 66) |

One thing no row above captures: `main` puts the tokio runtime on a thread of its own, with a stack far past the default. Why, and the number: [spec.md](../spec.md) §5 and §7.
