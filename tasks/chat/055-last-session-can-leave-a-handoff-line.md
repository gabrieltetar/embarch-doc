# 055 — `last_session` can leave a Handoff line on the work item

**State:** done — last_session handoff opt-in shipped; tested against a desk stub
**Source:** Linear EMB-610, found reading `embarch-chat/open.md` against `src/lastSession.ts` for host-side work.
**Issue:** EMB-610
**Scope:** chat
**Hardware:** none
**Owner:** no

## What

`last_session` (`embarch-chat/spec/handoff.md`) is a tool of the panel's own MCP server and a CLI (`node dist/last-session.js`), both over `lastSession()` in `src/lastSession.ts`. It prints where a dead session stopped and writes nothing, so the next resume reads it again. `open.md` lists that it does not write a `Handoff` desk line.

Add an opt-in:

- A `handoff: true` argument on the MCP tool, and `--handoff` on the CLI when a desk is found. Off by default.
- The line is a short digest, not the printout: the dead session's last user ask, its last assistant text clipped, and the pending background work by name. Posted with kind `handoff` through `addLine(sid, text, kind)` in `src/desk/client.ts` on the calling session's item; a session with no item gets the desk's own `held` answer, reported back.
- The printout is unchanged either way, and a desk that is away or refuses the line is a line in the tool's answer, never a failure of the read.

Where: `src/lastSession.ts` (`LAST_SESSION_TOOL`, `lastSessionCall`, `lastSession`, `formatLastSession`), `src/hostHooks.ts` (registers the tool with the chat's session id), `src/lastSessionCli.ts`.

## Why now

A session resuming after a usage-limit death or a closed window, and the owner reading the item on the Desk tab, would see where it stopped without opening a transcript.

## Done when

- [x] Called with `handoff: true` against a desk stub, the tool posts one `handoff` line on the session's item and still prints the same reading.
- [x] Called without it, the tool posts nothing (a test with a desk stub counting calls).
- [x] A desk that is down or refuses the line leaves the reading intact and says the line was not written.
- [x] `spec/handoff.md` and `open.md` describe the option.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.

## Dispatch note

No `embarch-chat` file is in size reserve. Near-limit decisions, if you edit one: `launcher#123` 36 B, `promptu#96` 204 B left. If your work pushes a file into reserve, file `tasks/chat/<NNN>-compact-chat.md` in the same commit.

## Notes

`npm run test:webview` had two timing/font failures (ghost-text 299 ms vs 300 ms pause, IBM Plex Sans computed font) on a webview this unit does not touch; `npm test` 461 pass, 0 fail, 3 skipped. Hardware-verification debt: none. Not run against a live desk, only a stub; the CLI posts only with `--handoff --session <id>`.
