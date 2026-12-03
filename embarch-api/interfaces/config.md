# embarch-api: configuration schema

**Status:** active, 2026-09-05.

Current truth: [../spec.md](../spec.md). Why the shape is this: [../decisions.md](../decisions.md). See `config.example.toml` in the repo for a runnable version with real values.

## Where the config comes from

In order: **`--config <path>`**, then **`EMBARCH_API_CONFIG`**, then **a cwd-upward search through every ancestor for `embarch/embarch.toml`** ([../decisions](../decisions/shape.md) 25). An explicit path or env var always wins outright; one naming a missing file is an error naming it, and an empty variable reads as unset. The one rule lives in `embarch-core-client`'s `config_discovery` ([../decisions](../decisions/config-discovery.md) 152).


**Conventional location: `<firmware-repo>/embarch/embarch.toml`**, one complete config per repo, scaffolded by `embarch init`. Two consequences: a repo-scoped config means `list_projects` can only offer that repo's projects, and `[core]` is duplicated into every such file.

**Resolution happens once, at process start**, binding an MCP session to whichever repo spawned it. Switching repos mid-session means reconnecting the client.

## `[core]` — one instance

| Field | Type | Req | Default | Notes |
|---|---|---|---|---|
| `base_url` | URL, or the literal `"auto"` | yes | — | `"auto"` defers resolution to first use ([../spec.md](../spec.md) §4) instead of naming an address |
| `host` | string | no | — | Only consulted by `"auto"`, as its **last** candidate: a Core on a genuinely separate machine |
| `port` | integer | no | 4884 | Only consulted by `"auto"` when building candidates |
| `token` | string | no | — | Inline bearer token |
| `token_env` | string | no | — | Env var to read the token from instead. **Wins if both are set.** If neither resolves, machine-wide token-file discovery runs before failing |
| `person_token` | string | no | — | The person's token, inline. Read only by a client built for the person's scope: the `person` verb and the UI, never the MCP server or another verb ([../decisions](../decisions/client-crate.md) 109) |
| `person_token_env` | string | no | — | Env var for the person's token; wins over `person_token`. Then `EMBARCH_PERSON_TOKEN`, then the `person-token` file beside the agent's. Never the agent's token |
| `status_timeout_secs` | integer | no | 10 | |
| `reset_timeout_secs` | integer | no | 10 | |
| `flash_timeout_secs` | integer | no | 120 | Its own budget: flashing takes far longer than a status check |
| `serial_timeout_secs` | integer | no | 15 | |
| `bootload_timeout_secs` | integer | no | 300 | `bootload` alone: two re-enumerations and a default-buffer upload outlast a flash ([../decisions](../decisions/bootload.md) 80) |

**Container mode** (inside the agent's container, found by `/etc/embarch-agent/container.toml`, [../decisions](../decisions/container-mode.md) 153): `base_url`, `host` and `port` are not used to find Core. The address is `/etc/embarch-agent/start/core-addr` with `core_port` from `container.toml` (`port` if absent), the agent token `/run/embarch/token`, the fingerprint copy `/etc/embarch-agent/core-fingerprint`, the development token `/run/embarch/dev-token` when mounted. A person-scoped client errors. `status` prints the container's `name`.

## `[[projects]]` — zero or more

| Field | Type | Req | Default | Notes |
|---|---|---|---|---|
| `name` | string | yes | — | Unique; a duplicate fails config load |
| `source_path` | path | yes | — | Must exist at config-load time |
| `discovery` | `"static"` \| `"zephyr-west"` | no | `"static"` | `"zephyr-west"` replaces the stored `chip`/`artifact_path`/`build_command` with a live per-call scan |
| `build_cwd` | path | no | none | Joined onto `source_path` to form the build directory — **and** the directory `artifact_path` resolves from. Usually wrong to set — [../decisions](../decisions/build.md) 5 |
| `build_command` | array of strings | yes (static) | — | argv, no shell interposed |
| `artifact_path` | path | yes (static) | — | Relative to the build directory, not to `source_path` alone |
| `chip` | string | yes (static) | — | Opaque probe-rs target name |
| `flash_format` | string | **yes, every project** | — | Opaque; Core parses it. A bare `String` with no default, so a `zephyr-west` project that omits it fails config load with a missing-field error |
| `base_address` | integer | no | none | Flash offset. **Required in practice for `flash_format = "bin"`**, which carries no offset of its own; ignored by Core for a self-locating format. Advice, not a check ([../decisions](../decisions/flash-address.md) 42) |
| `build_timeout_secs` | integer | no | 300 | |
| `env` | table string→string | no | empty | **Additive** over the inherited environment, not a replacement. PATH and toolchain setup stay with whatever launches this process |
| `serial_port` / `serial_baud` | string / integer | no | none | Fallbacks for `serial_log`'s params; baud then defaults to 115200 |
| `probe_serial` | string | no | none | Passed through on flash/reset — disambiguates the DUT probe when a second is attached. Omitted, Core falls back to first-probe-found |
| `[projects.default_target]` | table (`board?`, `variant?`, `revision?`, `app?`) | no | none | `zephyr-west` only; **refused at config load** on a `static` project (below) and when the table is empty. The **base** selection a call's own params narrow further, **per field** (below). `list_targets` reports it |
| `[projects.bootload]` | table: `entry_command?`, `entry_line_ending?` (`lf`\|`cr`\|`crlf`), `artifact?` (default `zephyr.signed.bin`), `buffer_size?` | no | none | DUT facts for `bootload`, all declared: the shell command that reboots into serial recovery, its line ending, the signed image's file name inside the application's `zephyr/` directory, and the DUT's `CONFIG_BOOT_SERIAL_MAX_RECEIVE_SIZE`. Absent, only a DUT already in its bootloader can be bootloaded, at the slow default buffer. A value that cannot be honoured, or an unknown key, fails config load ([../decisions](../decisions/bootload.md) 80) |
| `[projects.snapshots.<name>]` | table: `steps` (array of `{signal, write, until?, timeout_ms?, delay_ms?}`), `listen?` (signals), `tail_ms?` | no | none | A named list of status commands across declared signals, run by `bench_exchange`'s `snapshot` param after its own steps ([../decisions](../decisions/bench-exchange.md) 89). Load refuses an empty `steps`, an empty signal/write/`until`, or an unknown key; whether each signal is declared is checked when it runs |
| `[projects.build_variants.<name>]` | table: `extra_conf_files?`, `overlays?`, `defines?` (`NAME=VALUE`) | no | none | A named build in its own directory, **both discovery kinds**, passed after `west build`'s `--`; directories and what load refuses: [tools-build-flash.md](tools-build-flash.md) |
| `version_command` | array of strings | no | `git describe --always --dirty --abbrev=8` | Only consulted by a DUT reflash. argv, run in `source_path`, trimmed stdout becomes the version this run reports flashing. **It describes the tree that was built, not the image running on the board.** A `git` argv naming a tree-mutating subcommand is **refused, wherever in the argv it appears** |
| `soc_chip_overrides` | — | — | — | **Retired unbuilt 2026-09-05** ([../decisions](../decisions/zephyr-scan.md) 13). A SoC→chip escape hatch nothing ever deserialized, on either kind; a config declaring it now **fails at load** naming the retirement. An unmapped SoC stops at Core's 404 — add it to Core's table, `chip-list` finds the string |
| `[[projects.targets]]` | — | — | — | **Retired 2026-09-05** ([../decisions](../decisions/config-retirement.md) 53). A menu nothing ever selected from; a config still declaring one **fails at load naming the retirement**, advice per `discovery`: `static` declares one `[[projects]]` entry per target, `zephyr-west` deletes the rows — it resolves targets live per call |

**Target selection** — what a `zephyr-west` project stores (nothing the repo can answer), a `static` project's refusals and load-time errors, how `board`/`variant`/`revision`/`app` narrow per field after `default_target`, `snippets` and `["none"]`, `extra_args`, the build directory name and `target.json` — is in [config-selection.md](config-selection.md).

`[dev_bench]` — zero or one, EmbArch's own rig rather than a `[[projects]]` entry: [dev-bench-config.md](dev-bench-config.md).

**Deliberately absent:** config fragments/`include` (`[core]` is 3 lines), a file watcher (instead, the MCP server re-reads the file on a project lookup whenever its modification time or size changed, so a project or build variant added during a session is found by the next call without a reconnect; a file that no longer parses refuses the call naming its path; `[core]`, `[dev_bench]` and `[publish]` are still read at startup), and a project-adding tool (the list barely churns; `zephyr-west` needs none for board, variant, revision, app) — all manual TOML editing.
