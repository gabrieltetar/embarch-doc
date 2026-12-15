# embarch-api decisions: The bench plugin, its hook engine and the approval table

**Status:** active, 2026-12-12.

The suite's bench policy for Claude Code, shipped from this repo. From the install audit of 2026-12-12; how `setup` installs it: [embarch-umbrella decisions 79 to 83](../../embarch-umbrella/decisions/agent-layer.md).

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md).

### 165 — The bench plugin lives in this repo's `plugin/`

`embarch-api@embarch`: a PreToolUse hook on Bash over `rules/` (seven bench rules: hand-run flash, probe and debug tools blocked; a hand console, `usbipd list`, `study-status --study-id` and a self-updating Core warned; the desk's connectors file blocked), a SessionStart hook that prints `policy.md`, the `embarch-hil` skill (moved from `skills/`), and `build-flash-verify`, `/embarch-permissions` and `/embarch-claude-md` from `embarch-chat`. **Named for its repo like the desk's and promptu's plugins**, and here because the policy is about this binary's tools. The rules' patterns are the ones in daily use, their messages rewritten for any engineer; every rule has a `<rule>.cases.json`, and `tests/plugin_layout.rs` fails on a rule without cases, a failing case, a machine path or a personal source named in anything shipped. The policy text is printed in every session, inside a firmware repo or not, because a repo not yet `init`ed is where "stop and give the missing step" matters. **Measured (Claude Code 2.1.322): a plugin's PreToolUse hooks fire inside subagents, and SessionStart once per session.**

### 166 — `embarch-api hook` is the rule engine, in Rust, reading hookify's format

**Because this binary is already on the agent's path and a user's PC then needs no Python and no hookify**, and the umbrella must stay off the runtime path. It reads hookify's rule files with a line-for-line port of its frontmatter parser, plus `cwd` and command rules, so the same folder works under either engine. `fancy-regex` because 13 rules in use lean on lookaround and one on a backreference. **Events are strict**: a `file` rule meets only Edit, Write and MultiEdit, so a Read of a path a file rule names never fires it. It fails open with one line, never blocks on its own error, and is dispatched before the runtime, the logfile and config discovery. Interface: [../interfaces/hook.md](../interfaces/hook.md). **Rejected:** a Python script in the plugin importing hookify (a second runtime and a plugin dependency on every PC); a new small binary (one more thing to ship and sign).

### 167 — Each MCP tool carries its approval class, and `embarch-api tools` prints it

The allow/ask split was hand-copied in the agent guide and in `/embarch-permissions`, seven tools apart. **One table beside the tools, `approval::TOOLS`, and a test that fails when a tool has no class or a class names no tool**, so a new tool cannot ship without one. `embarch-api tools` (`--json`: name, approval, rule) is what `embarch setup` writes and the command and the guide read. The classes are the guide's; `discard_study`, newer, asks, since it deletes a run's captures.

### 168 — Outside an EmbArch repo the MCP server starts with no project

The user-scope registration has no `--config` (umbrella decision 80), so every session in every folder starts `embarch-api`; with no `embarch/embarch.toml` at or above the folder it used to exit at startup, and Claude Code listed the server as failed in every session outside a firmware repo. **It now starts with no project: the tools are listed, and every call answers, as error content, that the folder is not an EmbArch repo and names `embarch init`; the server's instructions say the same, and no call reaches Core.** A named config (`--config`, `EMBARCH_API_CONFIG`) that is missing still stops it, and the CLI still exits 1 naming `embarch/embarch.toml`: those are mistakes to show, an unrelated folder is not. Owner, 2026-12-13: "start with no projects". *Rejected:* an empty tool list (the agent would not learn why the tools are gone); exiting (the failed-server notice in every session).
