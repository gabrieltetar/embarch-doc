# embarch-api decisions: Container mode

**Status:** active, 2026-12-03 (`tasks/api/232`, EMB-455).

Index: [../decisions.md](../decisions.md). The client crate: [client-crate.md](client-crate.md). Configuration: [../interfaces/config.md](../interfaces/config.md). The mount layout is `embarch-umbrella`'s ([agent-container](../../embarch-umbrella/decisions/agent-container.md)).

### 153 — Inside the agent's container the client finds Core from its mounts, never from the environment

**`embarch_core_client::container::detect(root)` returns container mode when `<root>/etc/embarch-agent/container.toml` exists.** `root` is `/` in the binary (`CoreClient::new_with_scope`) and a temp folder in tests (`CoreClient::new_in_root`). Never an environment variable and never `/proc/version`: a container on a WSL2 kernel reads the same `/proc/version` as the host, so the WSL2 predicate would have taken its path there, `cmd.exe` shell-out included. A fixture `/proc/version` saying "microsoft" changes nothing.

**What container mode reads.** Core's address from `/etc/embarch-agent/start/core-addr` (a bare host, as `embarch agent up` writes it; the port is `core_port` from `container.toml`, else `[core].port`; a value with `://` is used whole), classed **`Remote`**, so `flash` and `bootload` send bytes through the existing multipart upload. No candidate probing, whatever `base_url` says. The agent token from `/run/embarch/token`; the existing challenge checks Core's key against `/etc/embarch-agent/core-fingerprint`, and a mismatch falls to `/run/embarch/dev-token` when it is mounted. A `token`/`token_env` named in config still wins, as outside a container. No WSL2 shell-out anywhere.

**A person-scoped client errors**, "the person's token is never in the agent's container", at construction, before any file is looked for: `person-token` beside the agent token is never opened. `status` prints `container: <name>` (the `name` in `container.toml`), and its JSON carries `container` (null outside one).

**Outside container mode nothing changes**; every existing test passes as it was. **Measured:** `tests/container_mode.rs` against a mock Core with the mounts in a temp root. **Not run:** a real container; the hardware-verification debt is in `tasks/api/232`.
