# embarch-umbrella: the `doctor` chain

**Status:** active, 2026-09-10. Split verbatim out of [../spec.md](../spec.md) §"The
`doctor` chain" the same day, when that file reached its size cap
([DOC-COMPACTION.md](../../DOC-COMPACTION.md) §2) — a reference table, not cut, the same
way [embarch-core/interfaces/constants.md](../../embarch-core/interfaces/constants.md)
split out of that sub-project's `spec.md`. `tasks/umbrella/038` is the blocked compaction
task for this table; this split moved it, not rewrote it.

Index: [../decisions.md](../decisions.md). Current truth for the rest of `embarch-umbrella`:
[../spec.md](../spec.md).

Ordered; each emits pass/warn/fail plus a concrete fix line.

| # | Check |
|---|---|
| 1 | Both binaries found; versions match the suite manifest (a mismatch is a **warn**, `manifest-mismatch`, decision 14). **A missing `embarch-core` is a warn where none belongs** (`wsl-host`, `remote`). Each binary is found by a **reading** where one exists, never `PATH` alone (decisions 38, 42) |
| 2 | Core service installed, and running. The fix line for `wsl-host` and `remote` names `install-core` then `install --service --bind` (decision 71); a plain `install` registers nothing |
| 3 | Core reachable — reports **which candidate won** and the resolved class |
| 4 | Token resolves and matches (a `200`, not a `401`) |
| 5 | At least one probe visible — a count off `/status`. Zero is a warn, **except on Linux with Core on this machine**, where a known debug-probe vendor ID in `/sys/bus/usb/devices` is **Fail — attached but not permitted**, with the udev fix line (decision 18) |
| 6 | `embarch-api` itself accepts the config, via shell-out (decision 16); else a permissive warn-only read |
| 7 | Each project's build entrypoint resolves to an executable — branching on discovery kind |
| 8 | Chip is not still the placeholder (static); at least one real target exists (zephyr-west) — by shelling out to the located `embarch-api`'s own listing (decision 17) |
| 9 | `artifact_path` names a file that exists (static); for zephyr-west, nothing is stored to check ahead of time. **Re-scoped, number kept**: the Windows-visible `artifact_path_for_core` half went with the field itself (suite task 038) |
| 10 | Registered **and answering**: reads the registration out of the agent CLI's own config, `$CLAUDE_CONFIG_DIR/.claude.json` first, then `$HOME/.claude.json`, under `embarch-api`, then by the binary it names, then under the old `embarch`; spawns it and completes one JSON-RPC `initialize` over stdio within 10 s. An entry with nothing to spawn is a warn, never a pass. A registration with no `--config`, with doctor run where no `embarch/embarch.toml` is at or above the folder, is a warn, `no-repo-here`, not spawned. The fix registers `embarch-api` at user scope (decisions 23, 37, 40, 80) |
| 11 | The study-designer schema versions: Core's served host version against the **located `embarch-api`**'s compiled one, plus **Core's own `compatible` verdict** on the bench's wire version, plus this binary's own constant as a mixed-install warn. The `/dev-bench/hello` fetch behind that verdict, and behind check 13, gets its own 10 s budget rather than the 500 ms the reads get (decision 44) |
| 12 | Dev-bench port detected — informational; absent is an expected state |
| 13 | Dev-bench firmware version (`dev_bench_version` off `/dev-bench/hello`; a Core that sends none, one older than `embarch-core` decision 108, is a warn and nothing is compared — decision 19) matches the local checkout's `git describe` — no checkout configured, and a reported id no longer in that checkout's history, are each their own fail rather than a warn or an ordinary mismatch (decision 47); a local `X-dirty` against a bench flashed from `X` is its own warn, `dirty-checkout` (decision 19) |
| 14 | Which program Core would flash each chip family with, by running the located binary — on `wsl-host`, the service's own exe, **measured** (decision 38). Unlocatable is one skip worded per class, not a flashing verdict — each wording is reachable only before *that* class's own `setup` finishes (decision 31) |
| 15 | The running Core's `core_version` is the located `embarch-core` binary's — a **cross-version** stale deploy. Where both sides also serve a `binary_sha256`, that's compared too, closing the same-version case; blind to it when either side has no hash (decision 56) |
| 16 | `study_results/` entries and their bytes **at the directory it names**, and build directories per project — informational (decisions 26, 39) |
| 17 | Core's bind address matches what this topology needs — the class `setup` recorded, against the address `/status` was reached at and against the service's own registered `--bind` (decision 22) |
| 18 | The located `embarch-api` and this binary are each the `HEAD` of the checkout they were built in — `behind-checkout` with the count, `not-in-checkout`, `no-build-identity`; a source that is not a checkout here passes as a release install. Never fails; the fix names the MCP reconnect (decision 57) |
| 19 | The last ten lines of Core's log, read over `GET /logs/recent?tail=10` ([embarch-core](../../embarch-core/interfaces/logs.md)) with the token check 4 resolved — never the log file, which a remote or WSL-host Core does not share with this machine. Each line normalised to one (decision 43) and joined with ` \| ` in `detail`. Informational: a skip (check 3 or 4 did not pass) and an unusable answer are warns saying why, and nothing here fails the run |
| 20 | The install's grant (`agent_in_container` in `installed-release.json`) against Core's container statement, read through `embarch-api --json person statement`. Grant and no statement: **warn**, `grant-without-statement`, fix: state the container with `embarch-api person statement --container yes`, or where an agent runs outside one, `embarch revoke-grant` elevated (decisions 76, 77). Stated and no grant: pass, `stated-no-grant`. Both or neither: pass, `agree`. Unreadable: pass, `unreadable` (decision 75) |
| 21 | **Under WSL only; off WSL it is not emitted.** Whether the Windows scheduled task `EmbArch WSL keep-alive` exists, by `schtasks.exe /Query`. Present: pass, `present`. Missing: **warn**, `missing`, fix: `embarch setup`. `schtasks.exe` cannot run: warn, `unreadable` (decision 78) |
| 22 | **One per login `setup` recorded**, the login in the object's `login` key (null on every other check): the Claude Code agent layer, as [../spec/agent-layer.md](../spec/agent-layer.md) says. Fail: `marketplace-unknown`, `plugin-missing`, `plugin-disabled`, `mcp-missing`, `engine-broken`. Warn: `plugin-stale`, `permissions-missing`, `engine-not-run`, and one `no-login-recorded` when none is recorded. Pass: `agent-layer-ok`. Fix: `embarch setup --agent-layer-only --claude-config <login>` (decision 82) |

Checks 12, 15, 16, 18, 19, 20 and 21 never fail the run outright; **5, 11, 13, 17 and 22 do**, each only for the states its row names ([../decisions/schema-skew.md](../decisions/schema-skew.md) for why 11 is allowed to). A number a check simply could not obtain is a warn naming which one, never a pass.

**A row naming several arms says which have run, not only which were written.** `measured` above cites a live run (decision 38); prose alone, as check 14's per-class skip wording is, means reasoned but not observed — the convention this table now follows.

1-19 are what the code emits; **not every designed item is built** — 26's `--prune` half sits *inside* a shipping command, marked above where it lives, and [../open.md](../open.md) carries whether it is still wanted. A new check's number moves if something is built before it (19 was 18 until decision 57). `--json`'s per-check object — its fields, always present, and which carry a `code` (checks 1, 5, 10, 13, 14, 17, 18) or a `path` (check 16) — is [../decisions/reporting.md](../decisions/reporting.md)'s contract.

Every `detail` and `fix` is **one line with no run of two or more spaces**; another program's raw output is normalised at the point it is interpolated, not exempted from the rule ([decision 43](../decisions/message-rendering.md)).
