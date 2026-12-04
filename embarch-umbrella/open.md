# embarch-umbrella: open

**Status:** active, 2026-12-03.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

- **Check 13's `umbrella/034` fixes are unverified on a real bench** (decision 47). **Hardware debt:** one `doctor` run on the primary bench: unconfigured fails with a `setup --dev-bench-repo` fix (needs no key, so it runs against today's Core); a `dev_bench_version` git can't find is `unresolvable`, not `stale` (waits on `embarch-core` decision 108 reaching the installed Core, which today sends none and gets a rename Warn).

- **Check 15's `binary_sha256` comparison (decision 56) has never met a live pair.** **Hardware debt:** one `doctor` run against the installed Core showing a same-version match as the closed-gap Pass, and one against a stale same-version reinstall showing the Warn.

- **`--prune` stays deferred by choice** ([decision 26](decisions/prune-policy.md)): `build_dir_name` on `list-targets` covers the default build only.

- **Check 17's reworded fix lines and stopped arm are unverified live** (decision 22, `umbrella/095`). **Hardware debt, owner-run**: with Core 106 deployed, register `--bind 127.0.0.1`, stop it, run `doctor` in the guest: `bound-narrow` says "stopped and bound narrow"; the printed `install --service --bind 0.0.0.0` then widens it. `bind-too-narrow` is unmeasured mirrored.

- **`apply_plan` clears `saved.host` on a non-`remote` `setup` conclusion** ([decision 51](decisions/sticky-host.md)). **Hardware debt:** decision 51's three-step protocol, live.

- **Check 5's not-permitted fail has never met a real permission-denied probe** (decision 18): synthetic tree only, and the primary topology (Core on Windows) skips the scan. Settle: Core native on Linux, udev rules removed: Fail `probe-not-permitted`, Pass with them back. **The nine vendor IDs are unmeasured** ([decision 49](decisions/probe-vendors.md)).

- **Config includes** (decision 10) wait on `embarch-api`'s loader. **Mirrored-mode WSL2 networking has no evidence;** only NAT has run (decisions 30, 53). **macOS is unvalidated, no machine;** Gatekeeper may break "download and run" (unsigned aarch64).

- **Check 10 spawns the MCP server in `doctor`'s environment, not the agent CLI's** ([decision 40](decisions/mcp.md)); unexercised.

- **`setup`'s desk steps (decision 58) have never run for real;** both commands are mocked. **Owner debt:** one `embarch setup` with `embarch-desk` and `claude` present: both steps report done (and `claude plugin install embarch-desk@embarch` works with the marketplace added), then `setup --uninstall` removes both. It restarts the live desk.

- **`install-core` and its grant, revoke, container statement and fingerprint copies have never run for real** (decisions 61, 69, 70, 72, 74, 75, 77), each with an owner step: [open/install-core.md](open/install-core.md).

- **The WSL keep-alive task (decision 78) has never run on Windows,** and the native Windows build of `embarch-umbrella` is a recorded debt (not buildable from WSL or a worktree). **Owner debt:** on the Windows machine with the task running, close every VS Code window for 2 minutes and reopen: same WSL boot id, `embarch-ui` not restarted, no `claude` process older than the reopen. Also `embarch setup` unelevated registers it (or adopts the hand-made one), `doctor` check 21 passes, with the task deleted it warns `missing`, and `setup --uninstall` removes it.
