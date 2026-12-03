# embarch-umbrella decisions: the container statement

**Status:** active, 2026-12-03.

Why `init` and `install-core` record the engineer's statement that every LLM agent reaching Core runs in a container, and `doctor` and `down` read it. Index: [decisions.md](../decisions.md).

### 75 — The statement is recorded by the person's `init` and the elevated `install-core`, and read by `doctor` (check 20) and `down`; it never widens the grant (EMB-450)

[Decision 72](install-core-platforms.md) wrote the grant and left the statement's home in Core's store to later; it stands as written and this decision adds to it. The statement is the person's act, made with the person's token through `embarch-api person statement --container yes` (it shows Core's text and asks its own typed `yes`, and refuses inside the agent's container); `embarch-api --json person statement` reads it. `embarch` never holds the token and never edits the store.

**`init --container` ends with one offer**, Core's words in `container_statement::OFFER`: yes runs the statement command in the person's terminal with stdio inherited, no runs nothing, and a missing `embarch-api` or a refusal prints the command to run by hand. `init` without `--container` asks nothing.

**`install-core --agent-in-container` adds step 8 after the grant**, once the service runs: `printf 'yes\n' | embarch-api person statement --container yes`, because the elevated install is the person's act. A refusal prints `STEP 8 NOTE ... run: embarch-api person statement --container yes` and does **not** fail the install: the grant is already written and a failed script would hide that. The parser ignores step 8. Without the flag the script has no step 8 (tested on both platforms).

**`doctor` check 20 compares the grant in `installed-release.json` with Core's statement.** A grant and no container stated: Warn, fix "re-run `embarch install-core` without `--agent-in-container`, elevated" (the wider of the two states; removing a grant is by hand, decision 72). A container stated and no grant: Pass, saying start and stop will elevate. Both or neither: Pass. A statement that cannot be read (no `embarch-api`, Core down, or run inside the agent's container, which the verb refuses): Pass with the reason, since nothing was compared. Codes `grant-without-statement`, `stated-no-grant`, `agree`, `unreadable`.

**`embarch down` takes the unelevated `embarch-core stop` only while Core's statement says container**; otherwise it prints the elevated `stop` line and exits 1 without trying, unless already root. A stopped Core cannot be asked, so an unreadable statement reads as not stated. On Windows `down` cannot tell whether the shell is elevated and keeps trying (a refused stop prints the existing line). `up` cannot ask a stopped Core and keeps decision 72's behaviour.

**Measured vs assumed:** host side only. The offer, the step text, `sh -n` of the script, the judging and the stop rule are tested against a stub `embarch-api`; nothing ran against a real Core or elevated. Assumed: `embarch-api --json person statement` answers `{"response":{"stated":true,"agent_in_container":...}}` (read from `embarch-api`'s `person_cli.rs`, not run), and root can use the person token from the install's environment. Debt: [open.md](../open.md).

**Reversal:** the owner strikes any of the four, or Core's statement moves out of `person statement`.
