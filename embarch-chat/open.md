# embarch-chat: open

**Status:** active, 2026-12-25.

Unresolved only. Current truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

## Not done

- **The library has not been seeded** (decision 14): the plugin holds promptu's three pieces and `~/.claude/commands` is empty [measured 2026-10-23]. The `claude -p` grouping pass, then the owner's ✓/✕, fills it.
- **`last_session` writes a `Handoff` desk line only on `handoff: true`** (`--handoff --session <id>` on the CLI): a digest of the last ask, last reply and pending work; the printout never changes. "Pending" is a reading of the transcript (a background call with no finished notification), not a live process; tested on synthetic transcripts and a desk stub, not a live desk.

## Waiting on the owner

- **Promptu in the chat (94-99) is installed** (spec status). **Decision 100 is not recorded as reviewed**; his to say. Forks waiting in `embarch-promptu`'s docs/forks.md: P12 (one pass per task start) and P15 (smaller choices); P16-P19 are decided (94, 96, 99).
- **A send before the cards arrive is held** up to 4.5 s for a draft of six words or more, Enter sending at once (26). Whether it stays is his call.
- **No row is focused when a 💡 or 📚 menu opens** (86), where IntelliSense focuses the first, so Enter still sends until ↑/↓ move in.
- **"PR 7" with no `#` names a PR in a draft but not in Claude's prose** (88): a prose link needs `PR #7`. Whether the two should agree is his call.
- **A reference carries its title into the draft, clipped at 90 characters** (88). Whether 90 is right is his call.

## Not yet seen

- **A real limit hit over the panel's wire** (109): the made-up reply is read from a 2.1.322 transcript and the `rate_limit_event` from usage.ts's shape (99); neither seen in a chat's stream. Claude Code 2.1.322's own automatic continue (`autoContinueAtUsageLimit`, behind a server flag) may run in `stream-json` mode; if so the wait ends when its turn starts, so the two never both send.
- **The Usage icon against a real account** (99): read from recorded sessions and Claude Code 2.1.287's bundle; `unifiedWindows` is an `@internal` CLI field a later version may drop.
- **Promptu in the owner's window** (94-98): tested against a fake `promptu`, a scratch desk and headless Firefox; never run in VS Code, against the real Sonnet pass, or from a real Start work.
- **Remote Control from the phone** (83, 100): works [owner, 2026-11-17, EMB-62]. Left: `test/fixtures/wire/remote.jsonl` was recorded from `/remote-control`, never a live startup bridge.
- **Decisions 86-88 in the owner's window**: installed 2026-10-25 by `./reinstall.sh`; reload not yet confirmed.
- **A reference card against the live desk's real index** (88): tested only against a synthetic index, real Haiku.
- **Slack's `app_redirect` link** (87), for a channel with no permalink, is untested.
- **A container login** (122): golden-tested (`test/container.test.mjs`) against a stand-in runtime only; no container was started. The panel's three switches (checkpointing, the rerun's two) are passed as `-e` pairs but their behaviour in a real container is unseen. First session on the owner's machine: a chat starts in the container, its transcript is found under the exchange folder, a handoff stays in the container, no host hook runs, a rewind and a rerun after a reload work, a stopped container names `embarch agent up`.
- **One pick for every panel** (106): tested against a fake CLI and, for the wrapper, in a scratch home; not installed, never seen in a window.
- **Outgoing in the owner's window** (130): tested in node and headless Firefox only; estimates never set against Claude Code's counts. Its breakdown reads `get_context_usage` fields seen once (2026-12-26), not documented.

## Structural limits

Five limits that wait on no one (35, 64, 70, 106): [open/limits.md](open/limits.md).
