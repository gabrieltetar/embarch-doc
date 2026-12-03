# 060 — The Memory menu shows the rules a hook enforces

**State:** open — `promptu/026` landed the `hooks` scope and `enforced_by` (`embarch-promptu` decision 48, code `0dd044b`)
**Source:** Linear EMB-602; `embarch-chat` decision 98 (`decisions/promptu.md`).
**Issue:** EMB-602
**Scope:** chat
**Hardware:** none
**Owner:** no

## What

The rail's Memory entry draws `promptu memory --json` for the chat's folder as the groups User, Auto memory and Project (decision 98). `promptu/026` adds a `hooks` scope (each enabled rule a hook enforces, with its name, block or warn, what it matches, where it applies and its file) and an `enforced_by` field on a memory entry promoted to such a rule.

When this is done, the Memory menu shows an **Enforced** group beside User, Auto memory and Project, one row per rule with its name, block or warn, what it matches and where it applies, including the chat folder's own hookify rules; a click opens the rule's file beside the chat, as an entry's does. A memory entry with `enforced_by` carries an "enforced by" mark that opens the rule file. Only a path the menu was given is opened, never one the page names (decision 98's rule).

## Why now

The owner wants to see which of his rules are enforced and which rely on the agent reading them; the data half is `promptu/026`.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01).
- Since `promptu/026` landed, the menu already draws the new scope as an empty "Hooks" row: `webview/chat/rail.tsx`'s `memoryTree` maps every scope, and the rules sit in the top-level `hooks` list, not in `entries`. `chatHost.ts` adds each scope's `files` to the set the menu may open. The shape is `embarch-promptu` decision 48 and `interfaces.md` §5 (the rules folder is promptu's `hook_rules_dir` config key).
- `embarch-chat` decisions near their size limit: `launcher` 123 (36 B left), `promptu` 96 (204 B). Decision 98 shares `decisions/promptu.md` with 96: amend 98 by a pointer from a new decision if the file has no room.

## Done when

- [ ] Against a stub `promptu` printing a fixture with a `hooks` scope, the Memory menu draws an Enforced group with each rule's name, action, match and scope.
- [ ] A memory entry with `enforced_by` shows the mark, and a click opens the rule file the stub named.
- [ ] `embarch-chat`'s spec and a decision describe the group.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
