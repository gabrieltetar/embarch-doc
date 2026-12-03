# embarch-umbrella: open

**Status:** active, 2026-12-03.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

- **Check 13's `umbrella/034` fixes are unverified on a real bench** (decision 47). **Hardware debt:** one `doctor` run on the primary bench: unconfigured fails with a `setup --dev-bench-repo` fix; a `firmware_version` git can't find is `unresolvable`, not `stale`.

- **Check 15's `binary_sha256` comparison (decision 56) has never met a live pair.** **Hardware debt:** one `doctor` run against the installed Core showing a same-version match as the closed-gap Pass, and one against a stale same-version reinstall showing the Warn.

- **`--prune` stays deferred by choice** ([decision 26](decisions/prune-policy.md)): `build_dir_name` on `list-targets` covers the default build only.

- **Check 17's reworded fix lines and stopped arm are unverified live** (decision 22, `umbrella/095`). **Hardware debt, owner-run**: with Core 106 deployed, register `--bind 127.0.0.1`, stop it, run `doctor` in the guest: `bound-narrow` says "stopped and bound narrow"; the printed `install --service --bind 0.0.0.0` then widens it. `bind-too-narrow` is unmeasured mirrored.

- **`apply_plan` clears `saved.host` on a non-`remote` `setup` conclusion** ([decision 51](decisions/sticky-host.md)). **Hardware debt:** decision 51's three-step protocol, live.

- **Check 5's not-permitted fail has never met a real permission-denied probe** (decision 18): synthetic tree only, and the primary topology (Core on Windows) skips the scan. Settle: Core native on Linux, udev rules removed: Fail `probe-not-permitted`, Pass with them back. **The nine vendor IDs are unmeasured** ([decision 49](decisions/probe-vendors.md)).

- **Config includes** (decision 10) wait on `embarch-api`'s loader. **Mirrored-mode WSL2 networking has no evidence;** only NAT has run (decisions 30, 53). **macOS is unvalidated, no machine;** Gatekeeper may break "download and run" (unsigned aarch64).

- **Check 10 spawns the MCP server in `doctor`'s environment, not the agent CLI's** ([decision 40](decisions/mcp.md)); unexercised.

- **`setup`'s desk steps (decision 58) have never run for real;** both commands are mocked. **Owner debt:** one `embarch setup` with `embarch-desk` and `claude` present: both steps report done (and `claude plugin install embarch-desk@embarch` works with the marketplace added), then `setup --uninstall` removes both. It restarts the live desk.

- **`install-core` has never run elevated** (decisions 61, 69, 70). **Owner debt:** (a) Windows, elevated shell: all six steps OK, `sc qc` shows `NT SERVICE\com.embarch.core`, store ACL: service, SYSTEM, Administrators; `core-fingerprint` matches `keyid`. (b) Linux, `sudo embarch install-core <release>` in a scratch systemd distro: seven steps OK, unit `User=embarch`, `store` `0700`, tokens `0640 embarch:embarch-users`, `logs/` holds a dated core log and `/logs/recent` returns lines, you read one after re-login, fingerprint matches `keyid`; a root-made store is refused. (c) a tampered release writes nothing. Unbuilt: self-elevation, WSL2 hosts, staging pruning.

- **`--agent-in-container`'s grant and its revoke have never run** (decisions 72, 77). **Owner debt:** (a) Windows: `sc sdshow com.embarch.core` shows one new `(A;;RPWPLC;;;<your SID>)`; unelevated, `sc stop`, `sc start`, `sc query` succeed and `sc config ... start= demand` is refused; if stop or start is refused, try adding `LO`. (b) Linux: as you, `systemctl stop` and `start` succeed with no prompt, `restart` and a unit edit are refused. (c) a second install, with or without the flag, keeps the grant and the record keeps `agent_in_container`. (d) `install --service` on a re-install keeps the descriptor. (e) `embarch revoke-grant`: on Windows that ACE alone goes and unelevated `sc stop` is refused; on Linux, as root, the rule file goes and `stop` prompts; on both the record is cleared and check 20 reads `agree`.

- **The container statement (decision 75) has never met a real Core.** **Owner debt**, first container-topology run: `init --container` offers and `yes` records it (`embarch-api person statement` reads yes); `install-core --agent-in-container` prints `STEP 8 OK statement`, or a NOTE and the command; `doctor` check 20 warns on a grant with no statement and passes the rest; `embarch down` stops unelevated only with it stated.

- **The `core-fingerprint` copies have never been written** (decision 74). **Owner debt**, first container-topology run: after `install-core` and `embarch fingerprints --refresh`, `<repo>/embarch/core-fingerprint` and the container definition folder's copy exist and equal the host file. Windows: Administrators and SYSTEM full, Users read. A WSL repo: `ls -l` shows `root` `0644`, as on Linux, where unelevated `--refresh` refuses and prints its line.
