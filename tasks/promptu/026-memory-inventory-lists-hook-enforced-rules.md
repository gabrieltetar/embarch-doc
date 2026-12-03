# 026 — `promptu memory` lists the rules a hook enforces

**State:** claimed by agent/promptu/026-memory-inventory-lists-hook-enforced-rules, 2026-12-03 13:25
**Source:** Linear EMB-602; `embarch-promptu` decision 8 (`decisions/memory.md`); `embarch-chat` decision 98 (`decisions/promptu.md`).
**Issue:** EMB-602
**Scope:** promptu
**Hardware:** none
**Owner:** no

## What

`promptu memory --json` feeds the chat's Memory menu: memory by scope (user, each project's auto memory, its `CLAUDE.md` files), then domain, then kind (decision 8). It knows nothing about rules a hook enforces. The owner now runs a user-level Claude Code `PreToolUse` hook, wired in each login's `settings.json`, that checks every Bash command and file edit against **hookify-format rule files** in one user-level folder: each a Markdown file with frontmatter (`name`, `enabled`, `event`, `action` = `block` or `warn`, `pattern` or `conditions`, and an optional `cwd` regex for a rule that holds in some folders only) and a message body. Rules for one repo stay hookify's own `.claude/hookify.*.local.md` in that repo. A memory entry promoted to such a rule keeps its why and gains a line `Enforced by hook-rules/<name>.md`.

When this is done:

- `promptu memory --json` has a `hooks` scope listing every **enabled** rule from the user-level rules folder and from the current folder's `.claude/hookify.*.local.md`, each with its name, its action (block or warn), what it matches (the pattern, or the conditions in words), where it applies (everywhere, a `cwd` regex, or this repo) and its file path. The terminal view prints the same group.
- A memory entry whose body has an `Enforced by <...>.md` line carries an `enforced_by` field naming the rule file's path, resolved against the rules folder, so a client can open it.
- **Where the user-level rules folder lives is machine data, never a built-in path.** Read it from promptu's own config (`~/.config/embarch-promptu/config.toml`, beside `memory_hook`) — or another route if you find a better one — and with it unset, the scope lists the repo's hookify rules only. Record the choice as a decision.
- A malformed rule file (no frontmatter, an unknown action) is listed with a flag in words, not dropped and not fatal, matching how the inventory flags a stale memory entry.

## Why now

The owner moved two standing rules from memory into an enforcing hook and wants the Memory menu to show which of his rules are enforced and which rely on the agent reading them. The chat's half, drawing the group, is `tasks/chat/060`, parked on this one.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01).
- Tests use fixture folders for the rules and a temp config; nothing reads the real home folder.
- `embarch-promptu/interfaces.md` documents `promptu memory --json`'s shape (§5 of the contract it cites); the new scope and field go there. The chat's own docs are another sub-project's: if a fact in them becomes false, say so in a `status.d/` fragment.

## Done when

- [ ] Against fixtures, `promptu memory --json` lists every enabled rule from a configured rules folder and from the folder's `.claude/hookify.*.local.md`, each with name, action, match and scope, and leaves out a disabled one.
- [ ] A memory entry with an `Enforced by` line carries `enforced_by` with the rule file's path.
- [ ] With the rules folder unset, only the repo's hookify rules are listed, and nothing fails.
- [ ] `embarch-promptu`'s spec, interfaces and a decision describe the scope, the field and where the folder comes from.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
