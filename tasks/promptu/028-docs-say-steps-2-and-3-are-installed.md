# 028 — promptu's docs say steps 2 and 3 are installed

**State:** claimed by agent/promptu/028-docs-say-steps-2-and-3-are-installed, 2026-12-03 16:29
**Source:** `embarch-promptu/spec.md`: the status line ("steps 2 and 3 are on `main`, not installed"), the plugin bullet ("`embarch-promptu` 0.1.0, the two hooks, installed from the `embarch` marketplace") and the heading "2b. Build steps 2 and 3, not installed". `embarch-promptu/open/steps-1-3.md`: "Step 2 is committed, not installed ... Until then the installed plugin is still 0.1.0 and has no `/promptu`" and "Step 3 waits for install". Measured by the supervisor on 2026-12-03: both of the owner's Claude Code logins list `embarch-promptu@embarch` 0.3.0 from commit `f58c0ae` (the step 3 forks commit, P18 and P19), installed 2026-10-30, and the installed copy carries `skills/promptu`. The repo's `plugin/.claude-plugin/plugin.json` is at 0.4.0 (`d4cdb6a`, `promptu/023`'s review skill), which is not installed.
**Scope:** promptu
**Hardware:** none
**Owner:** no

## What

Rewrite those claims in place to what is installed: steps 2 and 3 at 0.3.0 since 2026-10-30; step 4's review skill (0.4.0) not yet. Mark the install fact `[measured 2026-12-03]`, and do not name the owner's config folders. Keep what is still open: nothing of step 3 has run in the owner's VS Code against the real Sonnet pass or from a real Start work, block mode is off, and P12 and P15 wait in `docs/forks.md`.

Read the installed record yourself before writing, read-only. If it differs from the measurement above, write what you see and say so in your report. Do not install, update or reload anything. `embarch-chat/open.md` already says promptu in the chat is installed; it is not yours to edit.

Doc size: nothing in `embarch-promptu/` is in reserve (`spec.md` 8,087 B).

## Done when

- [ ] No `embarch-promptu/` doc says steps 2 or 3 are uninstalled or that the installed plugin is 0.1.0.
- [ ] Gate green; `changelog.d/` fragment dropped.
