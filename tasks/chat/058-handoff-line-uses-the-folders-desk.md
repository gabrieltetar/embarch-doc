# 058 — `last_session`'s handoff line goes to the folder's desk, and the tool stops claiming to be read-only

**State:** done — handoff client follows the folder rule (folderDeskEndpoint; CLI via --settings); last_session drops readOnlyHint
**Source:** Linear EMB-659; the reviewer's two non-findings on `chat/055` (`supervisor-log.md`, 2026-12-03 02:39).
**Issue:** EMB-659
**Scope:** chat
**Hardware:** none
**Owner:** no

## What

`chat/055` gave `last_session` an opt-in `handoff` that posts one desk line. Two things about it disagree with the rest of the panel:

- The handoff `DeskClient` in `src/hostHooks.ts` and `src/lastSessionCli.ts` is built from the machine-scoped endpoint only (`resolveDeskEndpoint` over the global setting). Every other desk call from the chat goes through `activeDesk()` in `src/extension.ts`, which honours a folder rule. A session whose folder belongs to a second desk posts its handoff line to the default desk, where no item matches and the line is held.
- `LAST_SESSION_TOOL` (`src/lastSession.ts`) still carries `readOnlyHint: true`, though `handoff: true` makes it write. A client that trusts the hint can auto-approve a write.

Route the handoff client through the same folder rule as the panel's other desk calls (for the CLI, the rule as it applies to the session's folder), and change the tool's annotations so they say it may write when asked, or record a decision saying why it keeps the hint.

## Done when

- [x] With a folder rule naming a second desk, a test shows the handoff line posted to that desk, not the default one.
- [x] `LAST_SESSION_TOOL` no longer claims to be read-only, or a decision in `embarch-chat/decisions/` says why it still does.
- [x] `embarch-chat/spec/handoff.md` (and `interfaces.md` if the tool's annotations are listed there) say which desk the line goes to.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

`embarch-chat/open.md` is in reserve (4,058 of 5,120 B) and filed against `tasks/chat/056-compact-chat.md` (`blocked`, `In flux: yes`). Leave it alone; if this unit must edit it, compact it in the same commit, carrying 056's `Must not delete:` list. Decisions near their limit: `launcher#123` (36 B left), `promptu#96` (204 B); do not grow either. `test:webview` is green on `main` since `chat/057`. If your work pushes a file into reserve, file `tasks/chat/<NNN>-compact-chat.md` in the same commit.
