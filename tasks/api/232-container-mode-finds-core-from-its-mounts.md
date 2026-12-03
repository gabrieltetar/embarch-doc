# 232 — embarch-api in the agent's container finds Core from its mounts

**State:** done — container mode built in embarch-core-client, tests and docs; hardware debt recorded
**Source:** Linear EMB-455, found while planning the HIL standalone container pass from `notes/hil/14-implementation-plan.md` and reading the client's WSL2 detection.
**Issue:** EMB-455
**Scope:** api
**Hardware:** verify-only
**Owner:** no

## What

Inside the agent's container `embarch-api` must find Core, read the mounted agent token, check Core's key against the fingerprint copy and send firmware as bytes. Today `base_url = "auto"` probes loopback, then the default gateway when WSL2 is detected, and WSL2 is detected from "microsoft" in `/proc/version` or `WSL_DISTRO_NAME` (`embarch-topology/src/wsl2.rs` `detect`). A container on a WSL2 kernel reads the same `/proc/version`, so the client would take the WSL2 path there, including the `cmd.exe` shell-out for `%ProgramData%` in `crates/embarch-core-client/src/token_discovery.rs`. A declared `base_url` is classed `Local`, which sends `flash` a path, not bytes (`src/client.rs` `resolved_address`, `flash`).

Add a container mode, per the issue's direction (plan choices 18 and 19):

- `container::detect(root)`: container mode when `<root>/etc/embarch-agent/container.toml` exists; `root` is `/` in the binary and a temp folder in tests. Never an environment variable, never `/proc/version`.
- Core's address from `/etc/embarch-agent/start/core-addr`, classed `Remote`, so `flash` and `bootload` send bytes through the existing multipart upload; no candidate probing.
- The agent tokens from `/run/embarch/token` and, when present, `/run/embarch/dev-token`; the existing challenge (`crates/embarch-core-client/src/attest.rs`) checks against `/etc/embarch-agent/core-fingerprint`. No WSL2 shell-out.
- A person-scoped client errors in container mode, "the person's token is never in the agent's container", without looking for a file.
- `status` prints the container's name from `container.toml`.

The mount layout is umbrella's (`embarch-umbrella/decisions/agent-container.md`), read-only context. `embarch-topology`'s `TopologyClass` (`src/software.rs`) is read-only context too: if the mode needs a change there, stop and say so in this file rather than reaching across.

## Why now

Every tool call the agent makes from its container depends on it, and EMB-459 and EMB-463 wait on it.

## Done when

- [x] With a temp root holding the mount files, the client reads Core's address, the agent token and the fingerprint copy from them, and a fixture `/proc/version` saying "microsoft" changes nothing.
- [x] A flash against a fake Core arrives as multipart.
- [x] A `person-token` file beside the agent token is never opened, and a person-scoped client errors.
- [x] Outside container mode, every existing test passes unchanged.
- [x] `embarch-api/decisions/client-crate.md` and `interfaces/config.md` describe container mode.
- [x] A hardware-verification debt is left here for the first container session.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.

## Dispatch note

No `embarch-api` file is in size reserve. Decisions over or near their limit, if you edit one: `lease#90` -504 B, `test-plans#134` -231 B, `ledger#98` 15 B, `bench-exchange#89` 122 B, `verify-test-run#146` 158 B, `failure-reporting#67` 192 B left. If your work pushes a file into reserve, file `tasks/api/<NNN>-compact-api.md` in the same commit.

## Hardware-verification debt

For the first container session: in a started agent container (`embarch agent up`), run `embarch-api status` and expect `container: <name>`, token mode `matched` against the service Core; run a `flash` of a real image to a bench board and confirm Core received multipart bytes; run `embarch-api person ...` and confirm it refuses with "the person's token is never in the agent's container". Unverified on a real container: the `core-addr` format (taken as a bare host, with the port from `container.toml` `core_port`), and that the Core in the WSL-host topology answers on that address.

## Notes

`embarch-core-client` gained a `toml` dependency (the manifest of a consumer such as `embarch-ui` resolves it from the shared registry; its lockfile may need `cargo update -p embarch-core-client` on its next build). No change was needed in `embarch-topology`.
