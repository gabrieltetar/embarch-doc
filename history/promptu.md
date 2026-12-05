# promptu: history

**Status:** active, 2026-11-09. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Added
- promptu memory lists the enabled hook rules (a `hooks` scope) and an entry's `enforced_by` rule file; the rules folder is `hook_rules_dir` in the config (embarch-promptu decision 48).

### Changed
- Promptu open/steps-1-3.md states block mode once; open.md's index names what the file holds.
- Promptu docs: steps 2 and 3 are installed at 0.3.0 since 2026-10-30 [measured 2026-12-03]; 0.4.0's review skill is not.
- Promptu open.md says step 4 is built (all week commands, replay, review skill); only forks W1-W24 and real-data checks remain open.

### Decided
- Promptu forks F6 to F10 are decided as built (decision 49); contract.md's fork-range cites say L2-L17, L20, L22.
- Step 5's forks L1, L18, L19 and L21 are withdrawn (2026-12-04); open.md drops their bullet (EMB-618).
## 2026-11

### Added
- Promptu contract §15 fixes build step 5 (the chat linker's kinds): reference entry, kinds table, three read surfaces; forks L1-L22.
- `promptu week draft` replays a question, signal or source change on past prompts, old pattern against new, under `week_replay_cap_usd`: [contract §10](../../embarch-promptu/docs/contract.md).
- Promptu's plugin gains /embarch-promptu:review, a skill that walks the weekly ✓/✕ sheet in the terminal and applies it, no Desk needed.
- promptu week run packs and drafts under a lock (exit 4 if one is running); week timer prints the systemd units and installs nothing; run.json records every run.
- promptu week mark records verdicts, notes and feel and reads sheet.md's ✕ back; week apply writes approved memory lines through the hook's checks and commits pattern lines on a branch (EMB-279).
- Promptu's weekly pack now carries friction, unmatched task starts, commit outcomes and carried lines.
- `promptu week draft` turns the week's pack into the ✓/✕ sheet with one stripped Opus call: lines, linted proposed patterns, old/new examples, `run.json` (forks W13–W15).
- Promptu's week status, week show and desk read the week folder, offline (contract §9, §14.4); status gains running.
- Added: promptu week pack writes the week's run events (footer facts, the owner's edit as a diff, chat or terminal) to week/<week>/pack.json; no model.
- Promptu weekly pass: the contract now specifies promptu week (pack, draft, run, status, show, mark, apply, timer) and desk, the sheet and the week folder; nine forks open (EMB-272).
- A Bash command that writes a memory MEMORY.md now gets a warning naming the Edit tool, since a shell write skips the index checks; reads get nothing (promptu hook).
- promptu prior lists the questions an earlier run of a prompt asked and the answers, read-only, from a transcript folder (EMB-185).
- Promptu rewrites a rough prompt after the questions and logs the original; `promptu original <run>` prints it, `promptu stats` gives p50/p95 of the wait (decision 42).
- promptu calls <session> counts a session's tool calls and result characters per subagent and activity class, and lists one class's calls with sizes.
- Promptu's pass accepts the chat's context usage (prep --context-usage) and names a way in Who does it for high-context work, footer way=; see contract §7.10.

### Changed
- promptu open.md: steps 1 to 3 bullets moved verbatim to open/steps-1-3.md, out of reserve.
- The weekly sheet now lists all five decision-15 numbers (null when no data), a non-Promptu control on the friction pair, and the feel line, read-only, at the top of sheet.md.
- Promptu's decisions 22, 23 and 25 to 28 moved verbatim from decisions/patterns.md to decisions/questions.md, bringing patterns.md out of reserve.
- Split promptu spec.md: build steps 2 and 3 moved verbatim to spec/build-steps.md, 9,563 to 6,949 B ([spec](../embarch-promptu/spec.md)).
- Promptu decision 39 retired: the chat's handoff card and chip are gone (embarch-chat 36, 97).
- Promptu decision 40 amended: the rail's icons are one-colour SVGs, not emoji, following chat 94 (EMB-56).
- promptu I2 on a header-less MEMORY.md now says the first `## <domain>` header may be added in the same write (decision 21).

### Fixed
- Promptu's folder-name decode charges its walk bound only for children whose name fits, so a crowded temp folder no longer hides a checkout; the decode test cleans up on failure.
