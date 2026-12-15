# embarch-api: MCP tools and CLI subcommands

**Status:** active, 2026-09-02.

**One table, because these are two front-ends over one implementation** — not two surfaces to keep in sync. That premise held across a single file until this one crossed its size reserve; **split by section 2026-09-10** (`tasks/api/053`, a verbatim move, nothing restated) into the files linked below. The premise still applies across every one of them — it is a property of the crate's tools, not of any one doc file holding their description.

**Naming differs by convention, and it is a real difference a user hits:** MCP tools are `snake_case`, CLI subcommands are `kebab-case` — `list_projects` over MCP, `embarch-api list-projects` on a terminal. Not a design choice so much as `clap` renaming variants and `rmcp` taking the Rust function name verbatim. The CLI is a **superset**: `versions`, `patches` (git-only, [decisions](../decisions/patches.md) 92) `stack` ([interface](stack.md), [decisions](../decisions/stack.md) 96) and `guide` ([interface](guide.md), [decisions](../decisions/guide.md) 108) have no tool, nor do `list-studies` ([studies](studies.md)), `hook` ([interface](hook.md), [decision](../decisions/agent-layer.md) 166) and `tools` (each tool's approval class, [decision](../decisions/agent-layer.md) 167).

`P` below is the project-selection set: `board?`, `variant?`, `revision?`, `app?`, `snippets?`, `extra_args?` (CLI: `--board`, `--variant`, `--revision`, `--app`, repeatable `--snippet`/`--extra-arg`). Selection semantics: [config.md](config.md).

## Sections

- [Config and discovery](tools-discovery.md) — `list_projects`, `list_targets`, `status`, `versions`
- [Build and flash](tools-build-flash.md) — `build`, `flash`, `build_and_flash`, `build_each`, `reset`, `mem_read`, `core_state`, `serial_log`, `list_serial_ports`, `call_log` (Core's call log, [live-log.md](live-log.md))
- [Bundle](tools-bundle.md) — `bundle`
- [Bootload](tools-bootload.md) — `bootload`, `build_and_bootload`, `declare_bootload_ports`, `show_bootload_ports`, `clear_bootload_ports`
- [Studies](studies.md) — `run_study`, `study_status`, `study_watch`, `study_stream_data`, `study_measurements`, `list_study_streams`, `study_stream_load`, `export_audio`. (The three fixed-channel aliases `study_power_data`/`study_waveform_data`/`study_gatt_data` were retired 2026-09-11 — `suite/015`, [decisions/study-reads.md](../decisions/study-reads.md) 39. `study_stream_data` is the forwarding address.)
- [Dev bench](tools-dev-bench.md) — `build_dev_bench`, `flash_dev_bench`, `build_and_flash_dev_bench`, `reset_dev_bench`, `dev_bench_hello`, `dev_bench_link`
- [Topology](tools-topology.md) — `enroll_probe`, `set_role_board`, `unenroll_probe`, `validate`, `alerts`, `declare_signal`, `list_signals`, `remove_signal`, `signal_exchange`
- [Lease](tools-lease.md) — `lease_take`, `lease_renew`, `lease_release`, `lease_show`; and what `status` now carries
- [Capture](tools-capture.md) — `capture_start`, `capture_read`, `capture_stop`, `bench_exchange`
- [Instruments](tools-instruments.md) — `declare_instrument`, `list_instruments`, `remove_instrument`
- [Test ledger](tools-test-ledger.md) — `test_show`, `test_pending`, `test_add`, from Core's run log
- [Tests](tools-tests.md) — `test_propose`, `test_plan`, `run_test`, `resume_test`, `test_status`, and the `embarch/tests/` layout
- [Live log](live-log.md) — the line each hardware call appends to the firmware repo; `call_log`
- [Publish](publish.md) — `publish`, and the zip it writes
- [Person](tools-person.md) — the CLI-only `person` verb: `confirm`, `go`, `answer`, `unit`, `name`; no MCP tool
- [Host studies](tools-host-study.md) — `run_host_study`, `answer_prompt`, `cancel_study`, `discard_study`, and `study_watch` stopping on a waiting prompt

## Error handling

**MCP.** An expected or recoverable failure — nonzero build exit, Core returning 4xx/5xx, a missing artifact — comes back as tool **error content**, never a protocol error, so the agent sees the real failure text. A protocol error is reserved for this crate's config being unloadable at all. **With no config named (no `--config`, no `EMBARCH_API_CONFIG`) and no `embarch/embarch.toml` at or above the folder it starts in, the server still starts, with no project** ([decision 168](../decisions/agent-layer.md)): `tools/list` is the full list, its instructions and every `tools/call` answer, as error content, that the folder is not an EmbArch repo and to run `embarch init`, and nothing reaches Core. A named config that does not load still stops it. **One documented exception:** an unknown project name is `invalid_params`, which exists precisely for "the request is malformed", as distinct from "well-formed but the operation failed".

**CLI.** No protocol layer, so: success → exit `0` and the result on stdout; **any** failure → exit `1` and one line on stderr (under `--json`, stdout — below). Malformed invocation is `clap`'s own exit `2`. **The exit code stays a single `1` for every failure kind (one exception: `signal-exchange` answers a reply that came back wrong with 3, 4 or 5, in [tools-topology.md](tools-topology.md)), and there is no `error_kind` to branch on instead** — retired, never built (decision 50). A script branches on `success` and reads `error`, prose; the prerequisite is in [open.md](../open.md).

**`--json`** switches stdout to a single object carrying the same fields the MCP result does, so a script does not scrape human text. On failure the error goes into **that same object on stdout** — `{"success": false, "error": "…"}` — so a script checks the exit code, not which stream carried it. That holds for a failure *before* the subcommand ran too: unreadable config, unresolvable token.

**Every JSON object this crate emits carries `schema_version: u32`, currently `2`** (since 2026-11-10, when `build`'s default answer dropped `stdout`/`stderr`, decision 102) — the CLI's object, **each NDJSON line** of `study-status --follow` (not only its `summary`), and every JSON MCP result. Bumped by hand on a rename, removal or retype; adding a field is not. The counter starts where the guarantee starts and says nothing about any earlier shape ([decisions](../decisions/surface.md) 24). **Not `versions`' `host_type_schema_version`**, which counts study-designer's host types, not this crate's JSON shape.

**There is deliberately no `doctor` tool here.** Adding one would mean reimplementing `embarch-umbrella`'s whole diagnostic chain or depending on its binary, both breaking the one-way relationship that keeps this crate unaware umbrella exists. An agent hitting a misconfiguration these tools' own errors cannot explain should shell out to `embarch doctor --json`. `versions` is no exception: it reports a constant, it diagnoses nothing.
