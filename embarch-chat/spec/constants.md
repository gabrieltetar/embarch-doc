# embarch-chat spec: constants

**Status:** active, 2026-10-30.

Split verbatim from [../spec.md](../spec.md) §4 on 2026-10-30, under [DOC-COMPACTION.md](../../DOC-COMPACTION.md) §2: `spec.md` had 10 bytes before its reserve when `embarch-promptu`'s build step 3 had to write into it. The table is unchanged, plus Promptu's rows. Current truth: [../spec.md](../spec.md). Why: [../decisions.md](../decisions.md).

| Constant | Value |
|---|---|
| Idle close | 5 min, `embarchChat.idleMinutes` (41) |
| The column | 80 % of the pane, never under 56rem, centred; prose 64rem; gutter and step indent `clamp(8px, 2.5vw, 16px)` (91) |
| Full resume | ready 0.66 s, first token 1.46 s [measured 2026-10-22] |
| Memory per chat process | 457 MB full, 242 MB stripped [measured 2026-10-22] |
| Prompt cache a reply writes | 1 hour [measured 2026-10-23, every recorded reply] (69) |
| Thread list poll | 3 s visible, 15 s hidden; mailbox 3 s; past chats 30 s |
| Reload window | 90 s; at most 2 reruns; none for a step over 1 h (63) |
| Autosave wait | 5 s, then the tool goes on (61) |
| Tested `claude` | 2.1.287–2.1.322; outside it, one line of warning (30) |
| Startup probe | asked again after 1 min; servers asked each second, at most 15 s; answers in 0.6 s and 2.6 s [measured 2026-11-12] (108) |
| Assistant | ghost text after a 300 ms pause, first token 0.82–0.89 s; cards on a 2 s pause, 3.8 s; chips and name 2.6 s; $0.002–0.004 a call [measured as built] (26) |
| Cards with the desk's references | 2.34 s median, a replace naming the PR 8 of 8 [measured 2026-10-25 on a synthetic vague-PR case; 3.9 s and a question before] (88) |
| Branch and worktree source | the newest 300 local and `origin` branches; git read at most once a minute per folder, before a cards call; a name or path of 200 characters or less [assumed: the plan's recommendations] (113) |
| Atlas section source | `embarch-atlas refs --json` in the chat folder, 10 s limit, up to 20,000 sections; read again only when `current.json`, `atlases/` or `docs/` changed [assumed: the plan's recommendations; the cap is this unit's] (114); its symbols and nodes share it (115) |
| Atlas preview chip | addresses from the current atlas's `near.json` and `flight.json`, read again when either changes, at most 20,000, labels cut at 60 characters; a card is `embarch-atlas card --json`, 4 s limit, 256 KB of output, a good answer kept in memory per atlas, graph stamp, address, marks and theme; the UI's atlas list asked with an 800 ms limit [assumed: the design's limits; the card's own time measured 0.2 s on a private atlas] (127) |
| Bench instrument source | `embarch-api --json list-instruments` in the chat folder, 10 s limit, answer or failure kept 5 minutes per folder, before a cards call only [assumed: the owner's to strike] (116) |
| Study capture source | `embarch-api --json list-studies --limit 20` through the same runner and 5-minute cache as the instruments; at most 50 studies and 50 taps each; without a name match, the newest 4 taps [assumed: the owner's to strike] (119) |
| `<references>` block | at most 12 lines and 3,600 characters (about 900 tokens), at most 4 lines of one kind before the best of the rest fill it; a title clipped at 90 characters [assumed: the plan's recommendation, 8 lines and 600 tokens before] (88, 112) |
| Things a folded run lists | 3, then "N more" (87) |
| Send held for cards | up to 4.5 s, drafts of six words or more (26) |
| Terminal context | last 100 lines (58) |
| Paste marked as pasted | over 800 characters or 2 line breaks (56) |
| The Usage icon | amber from 70 % of either window, red from 90 % or at a limit; a window past its reset counts as reset (99) |
| Promptu's hold on a chat's process | while its page shows, up to 10 min after the run's last step (96) |
| Not responding | 60 s without a CLI line while a turn runs (68) |
| Transcripts | Claude Code's 30 days (12) |
| Chats in the login file | 3,000, the oldest dropped first (106) |
| A login's files polled | every 2 s, for the login item's account (106) |
| A login whose sign-in expired | its credentials file looked at every 2 s until it is written again with a token not due (125) |
| Long chat | 60 turns, 600 steps: a delta 3.5 ms p50, frame p95 17 ms [measured 2026-10-23] (85) |
| The rail | 30 px folded, 140 px under the pointer (94) |
| Promptu's commands' time limits | `prep` 40 s (the pass's own is 15 s), `next` and `render` 10 s, `memory` 20 s [assumed] (96, 98) |
| A work item's brief for the pass | 2,000 characters, as the terminal skill cuts it (96) |
