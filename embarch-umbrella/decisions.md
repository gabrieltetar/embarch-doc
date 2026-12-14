# embarch-umbrella: decisions

**Status:** active, 2026-09-06.

Why the onboarding binary is shaped this way. Current truth: [spec.md](spec.md). Unresolved: [open.md](open.md).

Decision numbers are permanent and address this sub-project, not a file. Cite them as `embarch-umbrella decision N`.

| Group | Decisions | What it settles |
|---|---|---|
| [decisions/release.md](decisions/release.md) | 1, 2, 27, 29 | The binary, its name, and the tag-versus-manifest assertion |
| [decisions/install.md](decisions/install.md) | 3, 4, 5, 14, 28, 54 | Core as an autostarting service, `up`/`down` as a fallback, the release archive, and what `setup` really writes |
| [decisions/install-core.md](decisions/install-core.md) | 61, 71, 74 | `install-core` verifies a signed release in an admin-only staging folder, refuses a downgrade, records what it installed (with `binary_sha256`), is the only route `setup` and `doctor` name for a registration, and writes every `core-fingerprint` copy (`fingerprints --refresh` rewrites them) |
| [decisions/install-core-platforms.md](decisions/install-core-platforms.md) | 69, 70, 72 | `install-core` installs Core under its own account by one generated script: elevated PowerShell on Windows, a root `sh` script on Linux; `--agent-in-container` adds one start-and-stop grant (an ACE, a polkit rule), and `down` refuses under a study |
| [decisions/setup-reversal.md](decisions/setup-reversal.md) | 21, 25, 58, 78 | `setup --dry-run` prints the plan first, `setup --uninstall` reverses it, `setup` installs the desk's service and plugin, and under WSL registers the keep-alive logon task that `doctor` check 21 reads |
| [decisions/topology.md](decisions/topology.md) | 6, 7, 8, 9, 30, 38 | Detecting where Core is, elevation, the WSL2 loopback ambiguity, and which `embarch-core` a `wsl-host` machine actually runs |
| [decisions/integration.md](decisions/integration.md) | 10, 12, 59, 60 | Where a repo's `embarch/` config lives, how little of it anyone else can see, and the skill `init` installs |
| [decisions/projects.md](decisions/projects.md) | 13, 17, 41, 65 | What `init` derives from a firmware repo, and what it refuses to guess; the registry of repos and the agent's container folders |
| [decisions/prune-policy.md](decisions/prune-policy.md) | 26 | `doctor` measures `study_results/` and build directories and deletes nothing; what a `--prune` needs first |
| [decisions/serial-port.md](decisions/serial-port.md) | 55 | Why `init` never writes `serial_port`, unlike board and chip |
| [decisions/doctor.md](decisions/doctor.md) | 18, 31, 53 | The check chain, and the states it refuses to conflate; check 20 is [decision 75](decisions/container-statement.md) |
| [decisions/locate-api.md](decisions/locate-api.md) | 42 | How `locate_api` finds `embarch-api` — the agent CLI's registration and `setup`'s install directory, not just `PATH` |
| [decisions/bind.md](decisions/bind.md) | 22 | Check 17: whether Core is listening where this topology can reach it |
| [decisions/sticky-host.md](decisions/sticky-host.md) | 48, 51 | What a saved `--host` attests to, and now, whether `apply_plan` clears it |
| [decisions/probe-vendors.md](decisions/probe-vendors.md) | 49 | Why check 5's vendor-ID list stays here rather than routing to `embarch-core` |
| [decisions/dev-bench-firmware.md](decisions/dev-bench-firmware.md) | 19, 47 | Check 13: the stale-dev-bench-firmware comparison, and the two states it must not conflate |
| [decisions/mcp.md](decisions/mcp.md) | 23, 40 | Check 10: finding our MCP registration in the agent CLI's config, and making it answer |
| [decisions/reporting.md](decisions/reporting.md) | 11, 37, 39, 46 | What `doctor` and `status` hand back, and the fields a consumer reads |
| [decisions/config-discovery.md](decisions/config-discovery.md) | 73 | `doctor` and `status` read the `embarch.toml` the API loads: `--config`, `EMBARCH_API_CONFIG`, then the walk, through the shared resolver |
| [decisions/message-rendering.md](decisions/message-rendering.md) | 43 | Rendering another program's text into a check's `detail`/`fix`, and where normalisation happens |
| [decisions/doc-guard-test.md](decisions/doc-guard-test.md) | 52 | The test that no source file or check text cites a document the four-file split deleted |
| [decisions/budgets.md](decisions/budgets.md) | 44, 45 | How long each remote call is given, and how one that did not come back is named |
| [decisions/schema-skew.md](decisions/schema-skew.md) | 24, 33, 34, 35, 36, 56 | What checks 11 and 15 compare, where each number comes from, and why skew warns |
| [decisions/mirrors.md](decisions/mirrors.md) | 15, 16, 20 | The liftable-copy pattern, and what survived `embarch-topology` |
| [decisions/deploy.md](decisions/deploy.md) | 32, 50, 68 | `deploy-core`: the verification, and the development Core beside the service |
| [decisions/build-identity.md](decisions/build-identity.md) | 57 | Which commit a suite binary is, replacing one that runs, and `doctor` check 18 |
| [decisions/agent-container.md](decisions/agent-container.md) | 62, 63, 64 | The agent's container rendered by pure functions: each mount's mode, the hardening, the forbidden-input scan; the firewall script, its allowlist and Core's address; the image and its west mounts |
| [decisions/agent-clone.md](decisions/agent-clone.md) | 66 | The agent half of the entrypoint: the clone, its one remote, the west config, the `embarch/` link and seed, the skill and the MCP registration, on first start |
| [decisions/agent-runtime.md](decisions/agent-runtime.md) | 67 | `embarch agent up`, `down`, `status` and `shell` over one Docker/Podman adapter, running the vector `init` recorded and checking the definition, fingerprint and firewall |
| [decisions/container-statement.md](decisions/container-statement.md) | 75, 76, 77 | `init --container` offers, and `install-core --agent-in-container` records, the person's container statement; `doctor` check 20 compares it with the grant and `down` takes the unelevated stop only with it; check 20's fix is the statement (76) or `revoke-grant`, which removes the grant and clears the record (77) |
| [decisions/agent-layer.md](decisions/agent-layer.md) | 79, 80, 81, 82, 83 | The Claude Code agent layer: plugins per sub-project installed per login, one MCP name at user scope, the permission split from `embarch-api tools`, `doctor` check 22, the release's `directory` marketplace |

**Decisions 27 and 29 are one decision under two numbers** — an insertion renumbered it. See [release.md](decisions/release.md).
