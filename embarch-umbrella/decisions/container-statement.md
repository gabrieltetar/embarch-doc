# embarch-umbrella decisions: the container statement

**Status:** active, 2026-12-03.

Why `init` and `install-core` record the engineer's statement that every LLM agent reaching Core runs in a container, and `doctor` and `down` read it. Index: [decisions.md](../decisions.md).

### 75 — The statement is recorded by the person's `init` and the elevated `install-core`, and read by `doctor` (check 20) and `down`; it never widens the grant (EMB-450)

[Decision 72](install-core-platforms.md) wrote the grant and left the statement's home in Core's store to later; it stands as written and this decision adds to it. The statement is the person's act, made with the person's token through `embarch-api person statement --container yes` (it shows Core's text and asks its own typed `yes`, and refuses inside the agent's container); `embarch-api --json person statement` reads it. `embarch` never holds the token and never edits the store.

**`init --container` ends with one offer**, Core's words in `container_statement::OFFER`: yes runs the statement command in the person's terminal with stdio inherited, no runs nothing, and a missing `embarch-api` or a refusal prints the command to run by hand. `init` without `--container` asks nothing.

**`install-core --agent-in-container` adds step 8 after the grant**, once the service runs: `printf 'yes\n' | embarch-api person statement --container yes`, because the elevated install is the person's act. A refusal prints `STEP 8 NOTE ... run: embarch-api person statement --container yes` and does **not** fail the install: the grant is already written and a failed script would hide that. The parser ignores step 8. Without the flag the script has no step 8 (tested on both platforms).

**`doctor` check 20 compares the grant in `installed-release.json` with Core's statement.** A grant and no container stated: Warn, fix: state the container, per [decision 76](#76). A container stated and no grant: Pass, saying start and stop will elevate. Both or neither: Pass. A statement that cannot be read (no `embarch-api`, Core down, or run inside the agent's container, which the verb refuses): Pass with the reason, since nothing was compared. Codes `grant-without-statement`, `stated-no-grant`, `agree`, `unreadable`.

**`embarch down` takes the unelevated `embarch-core stop` only while Core's statement says container**; otherwise it prints the elevated `stop` line and exits 1 without trying, unless already root. A stopped Core cannot be asked, so an unreadable statement reads as not stated. On Windows `down` cannot tell whether the shell is elevated and keeps trying (a refused stop prints the existing line). `up` cannot ask a stopped Core and keeps decision 72's behaviour.

**Measured vs assumed:** host side only. The offer, the step text, `sh -n` of the script, the judging and the stop rule are tested against a stub `embarch-api`; nothing ran against a real Core or elevated. Assumed: `embarch-api --json person statement` answers `{"response":{"stated":true,"agent_in_container":...}}` (read from `embarch-api`'s `person_cli.rs`, not run), and root can use the person token from the install's environment. Debt: [open.md](../open.md).

**Reversal:** the owner strikes any of the four, or Core's statement moves out of `person statement`.

### 76 — Check 20's fix is the statement, not a second install; `revoke-grant` removes the grant (EMB-667, EMB-668)

Decision 72 keeps the grant across an install with or without the flag, and the record's `agent_in_container` is sticky, so the fix decision 75 first named (re-run `install-core` without the flag) left the same warning on the next `doctor`. The warning's fix is now `embarch-api person statement --container yes` from the person's own terminal, said to be for when every agent session runs in a container: that is the one step that makes check 20 pass (grant and container: `agree`). Where an agent does not run in one, the fix line names [decision 77](#77)'s `revoke-grant` (it first said no command removed the grant). Tested: the fix text names the statement command, `revoke-grant`, and not `install-core`.

**Reversal:** none; the removal path it waited for is decision 77.

### 77 — `embarch revoke-grant` removes the grant and clears the record, elevated; it amends 72's "the grant is sticky" (EMB-668)

[Decision 72](install-core-platforms.md) kept the grant, and the record's `agent_in_container`, across every install because nothing removed them. This is the removal: a sibling subcommand `embarch revoke-grant [--dry-run] [--data-dir DIR]`, not a flag on `install-core`, since it needs no release, no verification and no staging. **Linux:** a root `sh` script deletes `/etc/polkit-1/rules.d/50-embarch-core.rules`, the one file the install wrote, and checks it is gone; run as root from the person's login. **Windows:** an elevated PowerShell script reads the service descriptor, removes the one `(A;;RPWPLC;;;<engineer SID>)` ACE and prints `REVOKE-BEFORE` and `REVOKE-AFTER`; the command fails unless the pure `remove_start_stop_ace` of the first gives the second, as step 7 does. Neither touches the service, the store or the tokens.

**The record is cleared only after the script succeeded**: `agent_in_container` false and its date removed, the rest of `installed-release.json` kept. A revoke with no grant, or no record, succeeds and changes nothing. Check 20 then reads no grant: `agree` with no container stated, `stated-no-grant` with one. Core's own statement is not touched; it is the person's, through `embarch-api person statement`. A later `install-core --agent-in-container` grants again. [Decision 76](#76)'s fix line names this command.

**Measured vs assumed:** host side only: both scripts as text, `sh -n`, the Linux script run against a stand-in file, the descriptor edit against its pure twin, the record clear and check 20's judgement. Nothing ran elevated or on a real service. Assumed: polkit rereads `rules.d` without a restart, and the engineer's SID in `whoami` is the one the install granted. Debt: [open.md](../open.md).

**Reversal:** the owner strikes the subcommand, or the grant moves out of polkit and the service ACL.
