# embarch-umbrella: open

**Status:** active, 2026-12-03.

Unresolved only. Truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

- **Check 13's `umbrella/034` fixes are unverified on a real bench** (decision 47). **Hardware debt:** one `doctor` run on the primary bench: unconfigured fails with a `setup --dev-bench-repo` fix; a `firmware_version` git can't find is `unresolvable`.

- **Check 15's `binary_sha256` comparison (decision 56) has never met a live pair.** **Hardware debt:** one `doctor` run against the installed Core showing a same-version match as Pass, and one against a stale same-version reinstall showing the Warn.

- **`--prune` stays deferred by choice** ([decision 26](decisions/prune-policy.md)): `build_dir_name` on `list-targets` covers the default build only.

- **Check 17's reworded fix lines and stopped arm are unverified live** (decision 22, `umbrella/095`). **Hardware debt, owner-run**: with Core 106 deployed, register `--bind 127.0.0.1`, stop it, run `doctor` in the guest: `bound-narrow` says "stopped and bound narrow"; the printed `install --service --bind 0.0.0.0` widens it.

- **`apply_plan` clears `saved.host` on a non-`remote` `setup` conclusion** ([decision 51](decisions/sticky-host.md)). **Hardware debt:** decision 51's three-step protocol, live.

- **Check 5's not-permitted fail has never met a real permission-denied probe** (decision 18): synthetic tree only, and the primary topology (Core on Windows) skips the scan. Settle: Core native on Linux, udev rules removed. **The nine vendor IDs are unmeasured** ([decision 49](decisions/probe-vendors.md)).

- **Config includes** (decision 10) wait on `embarch-api`. **Mirrored-mode WSL2 networking has no evidence;** only NAT has run (decisions 30, 53). **macOS is unvalidated, no machine;** Gatekeeper may break "download and run".

- **Check 10 spawns the MCP server in `doctor`'s environment, not the agent CLI's** ([decision 40](decisions/mcp.md)).

- **`setup`'s desk steps (decision 58) have never run for real;** both commands are mocked. **Owner debt:** one `embarch setup` with `embarch-desk` and `claude` present: both steps report done, then `setup --uninstall` removes both.

- **`install-core`, its grant and its revoke have never run elevated** (decisions 61, 69, 70, 72, 77). **Owner debt, Windows** (elevated shell): all six steps OK, `sc qc` shows `NT SERVICE\com.embarch.core`, store ACL: service, SYSTEM, Administrators. With `--agent-in-container`, `sc sdshow` gains one `(A;;RPWPLC;;;<your SID>)`, unelevated `sc stop`/`start`/`query` work, `sc config` is refused. `embarch revoke-grant` removes that ACE alone; unelevated `sc stop` is refused. **Linux** (scratch systemd distro, run as root from your login): seven steps OK, unit `User=embarch`, `store` `0700`, a root-made store is refused. With the flag, `systemctl stop`/`start` need no prompt, `restart` is refused; `revoke-grant` deletes the rule, then `stop` prompts. **Both:** a second install keeps the grant and `agent_in_container`; revoke clears it and `doctor` check 20 reads `agree`. Unbuilt: self-elevation, WSL2 hosts.

- **The container statement (decision 75) has never met a real Core.** **Owner debt**, first container-topology run: `init --container` offers and `yes` records it; `install-core --agent-in-container` prints `STEP 8 OK statement` or a NOTE; `doctor` check 20 warns on a grant with no statement; `embarch down` stops unelevated only with it stated.

- **The `core-fingerprint` copies have never been written** (decision 74). **Owner debt**, first container-topology run: after `install-core` and `embarch fingerprints --refresh`, `<repo>/embarch/core-fingerprint` and the container definition folder's copy equal the host file; Windows ACL: Administrators and SYSTEM full, Users read; Linux and a WSL repo: `root` `0644`.
