# embarch-api: interfaces — `embarch-api hook`

**Status:** active, 2026-12-12.

The bench plugin's rule engine: its command line, rule format, input and output. Why: [../decisions/agent-layer.md](../decisions/agent-layer.md). Current truth: [../spec.md](../spec.md).

## 1. The command line

```
embarch-api hook --rules-dir DIR [--rules-dir DIR2 ...]        PreToolUse hook: payload on stdin, JSON on stdout
embarch-api hook --session-start FILE                          SessionStart hook: FILE as additionalContext
embarch-api hook --rules-dir DIR --session-start FILE          one command for both events: routed by the payload's hook_event_name
embarch-api hook --rules-dir DIR --check [--require-cases]     lint: load every rule, run every cases file, report
embarch-api hook --rules-dir DIR --cases FILE [--cases F2]     same as --check, plus these cases files
embarch-api --json hook --rules-dir DIR --check                the report as one JSON object with schema_version
```

- **Needs no config and no Core.** `main()` dispatches `hook` before the tokio runtime, the logfile and config discovery; it writes no log line and starts no thread for Core.
- **Exit codes.** Hook modes always exit 0 (fail open). `--check`/`--cases`: 0 when every rule loads and every case passes, 1 otherwise. No mode given: 2, with a usage line on stderr.
- `--json` changes only `--check`/`--cases` output. The hook modes print Claude Code's hook JSON and nothing else; never pass `--json` from `hooks.json`.
- A rule's regex is compiled only when a call reaches it; the seven bench rules took about 190 ms per call in a debug build [measured, 2026-12-12].

## 2. Wiring it in a plugin's `hooks/hooks.json`

```json
{"hooks": {
  "PreToolUse": [{"matcher": "Bash", "hooks": [{"type": "command", "command": "embarch-api hook --rules-dir \"${CLAUDE_PLUGIN_ROOT}/rules\"", "timeout": 10}]}],
  "SessionStart": [{"hooks": [{"type": "command", "command": "embarch-api hook --session-start \"${CLAUDE_PLUGIN_ROOT}/policy.md\"", "timeout": 5}]}]
}}
```

`embarch-api` is found on `PATH` (the release puts it there). A plugin's PreToolUse hooks fire inside subagents too, with `agent_id` and `agent_type` in the payload; SessionStart fires once per session [measured, Claude Code 2.1.322, 2026-12-12]. The engine ignores `agent_id`.

## 3. Input

The PreToolUse payload Claude Code writes on stdin. The engine reads `hook_event_name`, `tool_name`, `tool_input`, `cwd`, and for the fields below `reason`, `user_prompt`, `transcript_path`. A missing `cwd` falls back to the process's working directory. Empty stdin reads as `{}`.

## 4. Rule files

Every `*.md` file in each `--rules-dir` (not recursive, hidden files skipped), sorted by file name, folders in the order given. **Hookify's format, parsed by a line-for-line port of hookify 0.1.1's `extract_frontmatter`**, quirks included: the frontmatter ends at the second `---` anywhere in the file; a value is stripped of `"` then `'` at both ends; `true`/`false` in any case are booleans; `#` lines are skipped; a list item `- a: 1, b: 2` with a comma is an inline map.

| Key | Meaning |
|---|---|
| `name` | shown as `**[name]**` before the message; default `unnamed` |
| `enabled` | `false` skips the rule; default true |
| `event` | `bash`, `file` or `all` (default). **Strict**: `bash` only for tool `Bash`; `file` only for `Edit`, `Write`, `MultiEdit`; `all` for every tool. A `Read`, `Grep`, `Glob` or MCP call meets `all` rules only, so a file rule whose only condition is a path never fires on a read |
| `action` | `block` denies; `command` runs a program (below); anything else warns. Default `warn` |
| `pattern` | legacy single condition: `regex_match` on `command` (bash), `new_text` (file) or `content` (all) |
| `conditions` | list of `field`, `operator` (default `regex_match`), `pattern`; all must hold. A non-map item makes the rule malformed |
| `tool_matcher` | `*`, or `A\|B` exact tool names |
| `cwd` | **ours**: a regex searched in the payload's `cwd`, case-sensitive; the rule applies only where it matches |
| `tools` | **ours, command rules only**: a regex the whole tool name must match; default every tool |
| `command` | **ours, command rules only**: run as `bash -c` (`cmd /C` on Windows) with the payload on stdin, 8 s timeout |

**Fields** resolve as hookify's `_extract_field`: a key present in `tool_input` first (non-strings in Python's `str()` form, `True`, `None`, `['a', 1]`); then `reason`, `user_prompt`, `transcript` (the file at `transcript_path`); then per tool: Bash `command`; Edit/Write `content` (`content`, else `new_string`), `new_text`/`new_string`, `old_text`/`old_string`, `file_path`; MultiEdit `file_path`, `new_text`/`content` (every edit's `new_string` joined by a space). A field that resolves to nothing fails its condition, `not_contains` included.

**Operators**: `regex_match` (a search, **case-insensitive**, as hookify compiles with `re.IGNORECASE`), `contains`, `equals`, `not_contains`, `starts_with`, `ends_with`; an unknown operator never holds.

**Regex dialect**: `fancy-regex` 0.16: lookahead, lookbehind, backreferences (`\1`, `(?P<n>…)`) work. Two differences from Python's `re` to write around [read, not measured]: `$` matches only at the very end (Python's also matches before a final newline), and Python's `\Z` is `\z`. Every one of 82 pattern rules in daily use compiles and agrees with hookify on 564 payloads (§8).

**Command rules** (`action: command`): run when `enabled` is not `false`, `command` is set, `tools` matches the tool name and `cwd` matches. Every matching command runs, in file order, even after a deny. Only a deny is taken from its output (`hookSpecificOutput.permissionDecision == "deny"`, reason from `permissionDecisionReason`); other output is ignored, as the hookify-based hook it replaces does. The first deny wins only when no pattern rule blocked.

## 5. Output on stdout (one JSON object, exit 0)

| Outcome | Object |
|---|---|
| nothing matched | `{}` |
| a block (PreToolUse/PostToolUse) | `{"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny", "permissionDecisionReason": M}, "systemMessage": M}` |
| warnings only (PreToolUse) | `{"hookSpecificOutput": {"hookEventName": "PreToolUse", "additionalContext": M}, "systemMessage": M}` |
| SessionStart | `{"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": <FILE trimmed>}}` |

`M` is `**[name]**\n<message>` per rule, joined by a blank line; a block lists every blocking rule and drops the warnings. A command rule's deny replaces `M` with its own reason.

**Fail open, one line.** A rule file that cannot be read, has no frontmatter, has a condition that is not a map, or a regex that does not compile (reported when a call first reaches it) is skipped, and `systemMessage` gains one line: `embarch-api hook: N rule problem(s), not checked: <file>: <why>; …`. When there is a block or warning, that line follows `M` after a blank line in `systemMessage` only; the reason and `additionalContext` stay clean. Input that is not JSON, or no readable rules folder at all: `{"systemMessage": "embarch-api hook: <why>; rules not checked"}`. A panic is caught the same way.

## 6. Cases files and `--check`

`<rule>.cases.json` (or `<rule>-cases.json`, the older name) beside the rule, where `<rule>` is the rule's file stem or its `name`. A JSON array:

```json
[
  {"expect": "block", "command": "west flash"},
  {"expect": "warn",  "command": "minicom -D /dev/ttyACM0"},
  {"expect": "allow", "tool_name": "Read", "tool_input": {"file_path": "x"}, "cwd": "/work/other-repo"}
]
```

`expect` is `block`, `warn` or `allow`. A case with `command` and no `tool_name` is a Bash call; `cwd` defaults to `/work/firmware-repo`. **Each case runs against its own rule alone**, so another rule's block never fails it. `--check` reports every rule (`ok`/`FAIL`, action, case count), every failed case, and every problem (malformed rule, a cases file with no rule, an `expect` outside the three words, an unreadable `--session-start` file); `--require-cases` adds "no cases file" for each rule without one.

## 7. Fidelity, measured

A differential run fed hookify 0.1.1's own `RuleEngine`, with the `cwd` filtering of the hookify-based hook it replaces and this engine's strict event mapping, and this engine the same rules: 82 pattern rules in daily use (one command rule left out) and 564 PreToolUse payloads: 169 Bash commands (both existing case files included) and 19 Edit, Write, MultiEdit, Read, Grep, NotebookEdit and MCP calls, each in three folders. **0 differences** in verdict or in the set of rules named (Python: 252 block, 139 warn, 173 allow) [measured, 2026-12-12]. For Bash, Edit, Write and MultiEdit that is the replaced hook's own behaviour; for other tools the strict mapping is the intended change (§4).
