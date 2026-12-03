# EmbArch: when something breaks

**Status:** active, 2026-12-03. Moved verbatim from [user-guide.md](user-guide.md) §8; every section number below is the user guide's.

**Run `embarch doctor` first.** What each failure actually means:

| What you see | What it means |
|---|---|
| **Core unreachable** | Core is not running, or not reachable from here. Try `embarch up`. On Windows+WSL2, check Core is running on the *Windows* side — **WSL2 restarts do not restart it, but they do change the address, which is why `base_url` must stay `"auto"`** |
| **Core bound where you cannot reach it** | `doctor` check 17 says `bound-narrow`: Core **is** running and its registered `--bind` is loopback. A WSL2 guest reaches its Windows host over the gateway and never over loopback, so nothing answers anywhere. `embarch up` will not fix it — reinstall elevated with `embarch-core install --bind 0.0.0.0`, and **take `embarch setup` only when the check's own fix line offers it**: re-run from the wrong side it installs nothing, or reinstalls the narrow bind and rewrites the recorded class, greening the check with the bind untouched. Six codes split the case and **the fix line names the one you are in**; two send you elsewhere rather than changing what you type — `bind-unproven` (registration unreadable: ask from the guest) and `bind-elsewhere` (Core is another computer's: run `embarch doctor` there). `bind-not-the-cause` means the bind is wide and the row above applies. [Decision 22](../embarch-umbrella/decisions/bind.md) carries the reasoning and the full taxonomy |
| **401 Unauthorized** | Core *is* running and **the token does not match. Different problem, different fix** — see §9 |
| **No probes found** | Not plugged in, or the OS has not enumerated it. **Check it appears on the machine Core runs on, not the one you are typing on** |
| **`enroll-probe` fails with "incompatible driver is installed for this interface"** | **On Windows, probe-rs wants the J-Link's debug interface on the WinUSB driver.** Switch it with SEGGER's J-Link Configurator, or with Zadig on the debug interface only, then enroll again (§3 says which boards this is established for). The guide has not checked what either choice does to SEGGER's own tools |
| **`chip` is still a placeholder** | §5.1 — fill it in from `embarch-core chip-list` |
| **`build_command[0]` not found** | Your toolchain is not on the `PATH` the API inherits. **Use an absolute path rather than trying to fix the environment** |
| **Artifact not fresh** | The build succeeded but did not write where the config says. **Almost always §5.1's west build-directory trap** |
| **Flashing on a separate-box Core** | Works, by uploading the artifact's bytes rather than naming a path. If it fails, check the API can reach Core at all |
| **Wrong board flashed** | **You are past what EmbArch checks.** `chip` goes to the flashing backend verbatim, and only the first probe found is used unless you name one. Unplug the other one |
| **The bench's log is there but says nothing useful** | **By default the bench reports only warnings and errors** — a shared link is not the place for the BLE stack's full commentary. Re-run with `"dev_bench_log_level": "Info"` or `"Debug"` in the study, and **the bench turns the volume up for that run only.** The debug file records which level each study asked for, **so a quiet run is never ambiguous** |
| **A study fails and Core's log does not say why** | **Ask the bench.** `embarch-core dev-bench-logs --tail 100` prints what its own firmware logged over the link — its boot record, whatever the BT host complained about, and any fatal dump. **A short uptime in the handshake line means the bench rebooted, which used to be invisible.** Run it on the machine Core runs on |
