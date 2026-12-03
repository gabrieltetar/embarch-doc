# chat: history

**Status:** active, 2026-10-25. Assembled from `changelog.d/` fragments by `scripts/build_changelog.py`; newest window first. Capped at 20 KB: over that, whole windows roll off the end, oldest first — never the newest, so a single over-cap window stays and says so — into [archive/](archive/).

## 2026-12

### Added
- The Memory menu has an Enforced group, one row per hook rule, and marks an entry with its rule; both open the rule file (embarch-chat decision 126).
- last_session takes handoff: true (CLI --handoff --session) to leave a short Handoff line on the work item; the printout is unchanged.

### Changed
- A container chat's `exec` now passes the file-checkpoint switch, and a rerun's two resume variables, as `-e` pairs, so rewind and the rerun after a reload can work there (embarch-chat decision 122).

### Fixed
- The last_session tool is no longer annotated read-only, and its handoff line goes to the folder rule's desk, not always the default one ([handoff](../embarch-chat/spec/handoff.md)).
- The webview font check accepts a computed family name with or without quotes, and still fails on any other family (chat/057, EMB-658).
## 2026-11

### Added
- Decision 122: a login of kind container runs claude through the agent container's runtime exec; transcripts from the exchange folder, handoff stays in the container, no host hook.
- Decision 119: the 💡 linker offers a study's captures and outpost traces, read with embarch-api list-studies under the instruments' cache rule.
- The 💡 linker offers the desk's Linear projects and documents, from the mirrored reference index (decision 117).
- The chat's 💡 linker offers the bench's declared instruments (`instrument "eload" (scpi)`), read with `embarch-api --json list-instruments`; built, not seen on a real bench.
- The chat's 💡 linker offers the atlas's Kconfig symbols and devicetree nodes, gated by cue words or an exact name; a stale atlas says so on the card (decision 115).
- The 💡 linker offers datasheet and spec sections from the repo's atlas, written as citation heads; `embarchChat.atlasPath` ([decision 114](../embarch-chat/decisions.md)).
- The chat's 💡 linker offers the chat folder's branches and worktrees (with the PR on a branch) when a draft says rebase, branch, worktree or names one; the chat's own is left out (chat 113).
- Clicking the Promptu card's weekly line opens the waiting sheet in a new chat with the review skill typed, or runs the weekly pass now, never twice at once (decision 95).
- The chat's Promptu card shows the weekly pass in one line (last run, next run, waiting sheet), and the icon is dotted while a sheet waits or a run was missed (embarch-chat 95, EMB-85).
- The wire probe (tools/wire-probe.mjs) asks the live claude one question and prints every reply line with its time; --list reads a fixture; interfaces/wire-probe.md.
- The Promptu card offers "Restore my original prompt" after a rewrite: one click puts the typed prompt back in the draft, read through `promptu original` ([spec](../embarch-chat/spec/input.md)).
- The `last_session` MCP tool and `node dist/last-session.js` print a dead session's last turns, tool calls and pending background tasks, falling back to the main clone's folder from a worktree.
- An issue that is Done or Canceled ends its chat: a message on top, one Close window button, no more input; an unfinished one lists its blockers with Finish (embarch-chat decision 104).
- The chat's Memory menu shows when a periodic memory pass last ran and is due (a dot on its icon), and a click starts it in a new chat; three machine settings name it (embarch-chat decision 98).
- Claude can hand a chat to a fresh session in the same panel: handoff(prompt), as an editable card, immediate, or off (embarchChat.handoff); decision 103 built.

### Changed
- Chat's desk URL and token path follow the desk's own rule (port and config-dir env) unless a setting names them; embarch-chat decision 124.
- Compacted embarch-chat spec.md and open.md out of reserve; no decision changed.
- Chat: the 💡 linker takes references from any number of sources, one `<references>` block of 12 lines with cue-word gating; issues and PRs are the first source (chat decision 112).
- Permissions command now writes the agent guide's 1.1 lists for embarch-api and embarch-atlas; instrument_exchange is gone from it.
- Picking a login now offers a window reload, since Claude Code's account dialog keeps the old login until one (embarch-chat decision 106).
- embarch-chat: spec, interfaces, open and decisions/shape.md out of reserve; sections moved verbatim to spec/, interfaces/, open/ and decisions/rail.md.
- Chat: sessions.md split, login and handoff decisions (101, 103, 105, 106) now in decisions/logins.md.
- Chat spec §2's library, assistant, Promptu and reference-index bullets split verbatim into spec/input.md.
- Chat's spec status line says decisions 94–100 are installed (measured 2026-11-05), and decision 100 is not recorded as reviewed.
- Chat decisions 56 and the Promptu one now put the notice line and thumbnails above the input, as the composer renders them.
- The chat's input is one row: mode, model, MCP and Remote pills left of the box, Send or Stop an icon on its right; nothing under the box.
- A test pins that a window start never calls openExternal; the launcher has no autoStart since decision 102 and shows the UI only on an explicit action.
- Chat: an Edit or Write in the timeline is one line (file, +N −M) until clicked; a permission card keeps its diff open (decision 8).
- The side-question 💬 moves from the input's bar to the chat rail: same enable rule, toggle and Esc (chat 94, 57).
- The chat passes its context usage to Promptu's pass, so it can plan work that outgrows one window (chat decision 96).
- Chat: the rail's five icons are one-colour SVGs in currentColor, not colour emoji; lit and unlit differ by opacity or colour (embarch-chat decision 94).

### Fixed
- The webview ghost-text check measures its 300 ms pause on the page's clock, not a runner sleep: no more load flake ([decision 121](../embarch-chat/decisions/assistant.md)).
- Chat's 💡 cards checks wait on the page's clock, so a slow driver reply no longer fails them (embarch-chat 120).
- The long chat's timeline follows a streaming reply in the render, not after the paint, so a loaded machine no longer drops the follow (chat decision 118).
- embarch-chat: the compaction tests read the hold at the turn's own end event and dispose their chat in t.after, so a failed one no longer holds npm test for ten minutes.
- Atlas citation links now appear in a chat opened in a linked worktree, which falls back to the main clone's atlas.
- embarch-chat: the Promptu card's on-by-default test waits for the state event that carries the patterns, so it no longer fails 4 runs in 20 (EMB-294).
- The host test no longer expects a cards call without the desk's references (decision 97); it failed against any fresh desk binary.
- Decision 103's as-built and rejected prose no longer names the deleted freshChat or 36's chip (chat/022).
- Host tests drove a chat whose process env was taken at creation: five set FAKE_CLAUDE_* after; they now set it first. All 60 pass on a main-built desk (stale-binary theory was wrong).
- The chat page never scrolls sideways: code, diffs, tables and compaction summaries wrap, and a tool name or key truncates with an ellipsis (EMB-57).
- A chat whose folder was deleted now says the folder no longer exists, instead of "claude not found" (EMB-75).

### Removed
- The chat's 💡 no longer offers background, compact or handoff cards, nor the fresh-chat chip; Promptu's planning owns high-context work (chat decisions 36, 97).

### Decided
- The VS Code launcher's decisions (Start focuses the open tab, the UI Automation invariants) now live in embarch-chat decision 123, moved from embarch-ui 28.
## 2026-10

### Added
- A Read, Edit, Write or NotebookEdit step names its file as a link, opening it beside the chat at the line read or the first change (93).
- Decisions 50-85: Claude Code panel parity - folded runs, rewind and fork, reload with Continue, background tasks, per-change diffs, Keep. Built, not yet installed.
- Decisions 86-88: a 💡 preview never moves the menu, menus by keyboard; a step names what it touched as a link; cards and prose use the desk's reference index. Installed 2026-10-25.
- embarch-chat folded into its own docs: spec, decisions 1-85 by topic, open, interfaces; what embarch-promptu became. [spec](../embarch-chat/spec.md)

### Changed
- /embarch-permissions now carries the agent guide's full 54-tool allow/ask split (dated 2026-10-29) and cites suite/agent-guide.md §1.1.
- A chat opens as an editor tab, not in the secondary sidebar, and what it opens goes into the chat's group as a tab beside it; `chatLocation: sidebar` restores the old layout (92).
- The chat sits in a centred column, 80 % of a wide pane and never under 56rem, prose at 64rem; the gutter grows from 8 to 16 px; steps and thinking indent (91).
- embarch-chat decisions 15, 16, 67, 68, 69, 74, 85 moved verbatim from decisions/timeline.md to decisions/readouts.md; timeline.md back under its cap.
- Chat: a background agent's card shows the subagent's report (hand-back, else its last reply) instead of the launch reply; stylesheet cites decision 89 (embarch-chat decision 90).

### Fixed
- /embarch-claude-md now cites suite/agent-guide.md §1.1 (where the block moved from user-guide §7.1); block text unchanged.
- Decision 41's idle close no longer rests on a 5-minute prompt cache: replies write the 1-hour cache (69); reversal row 115.
- File links in replies open: bare names, `~/`, paths from a folder above, `#L42-L51`; a choice when several match, a message when none does (93).
- A background task's notification shows as one line that opens its card, not as a message the owner sent; another session's message folds to its sender (embarch-chat 89).
