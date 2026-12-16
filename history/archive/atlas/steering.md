# embarch-atlas: design, the coverage boundary and steering

**Status:** retired, 2026-12-16. Archived during the atlas redesign, for reference: the truth is [spec.md](../../../embarch-atlas/spec.md). Split from [design.md](design.md), which stays the index. The code repo's `DESIGN.md` has no section on this yet: each section below names its module. The claims and walks an agent is steered to: [claims.md](claims.md); why a fresh read is not habit: [freshness.md](freshness.md); unresolved, the install and the two-week measure among it: [open/live-graph.md](open-live-graph.md); the owner's notes on what to steer: [notes/atlas-graph/adjacent/](../../../notes/atlas-graph/adjacent/README.md).

**The owner's ask** (2026-12-09): "Adjacent LLM calls we need to block with a hook to make LLM use EmbArch and/or transvertial Atlas calls instead of greps"; at the gate, "EmbArch strategy is to hook on adjacent calls to redirect to EmbArch not support other ways", and deny once from the first day for the habit class. **Steering is small on purpose.** In audited real sessions on one product the hand reads of hardware sources split 70 % fresh (the atlas did not hold the content yet), 18 % straddle (half outside the atlas: code behaviour, bench state), 5 % verification, 4 % fallback and 3 % habit. A hook that blocked hand reads would block mostly legitimate ones; freshness removes most of them ([freshness.md](freshness.md)), and the hook turns away the habit class and labels the rest.

## The coverage boundary

**What the atlas covers is data.** The `ontology` lookup prints which predicates this atlas populates and from which sources ([claims.md](claims.md)). `embarch-atlas boundary` writes `atlases/<id>/boundary.json` for the hook: the firmware files the build read, by role (devicetree, configuration, code); the hardware documents (datasheets, schematic PDFs) and the part each describes; the blob ids and sizes of the atlas's own pinned build outputs (`.config`, `zephyr.dts`, `compile_commands.json`), so a copy of one anywhere in the tree is recognised; `blobs`, each devicetree and configuration file's blob in the build; and, for the redirect, the devicetree nodes (path, labels, compatibles, property names, from `dt.json`), the Kconfig symbols, and the source line of each devicetree and Kconfig claim from the claims index.

## Three end states and the gap log

**Every hardware lookup ends in one of three states** (`gaps.py`): `about`, `trace`, `pin_trace`, `net_trace`, `dt_node`, `config`, `find_fact`, `card`, `part_card`, `register`, `net_find` and `find_text`. No `end:` line: answered. `end: answered in part (<the hop>)`: a walk could not make a hop (no regulator upstream, no MCU pin reached, no part or bus identity found). `end: not covered (<reason>)`: the atlas has nothing for it (a name that resolves to nothing, a missing record kind, a lookup with no source). `about` and `trace` are judged on their walks, every other lookup on its own answer above any walk printed under it, so a power walk under a resistor's card does not mark the card. **Each miss is one row of `<atlas dir>/gaps.jsonl`**, `{ts, at, tool, query, type, why}`, `type` one of `name-not-resolved`, `missing-record`, `no-path`, `outside`, and from the hook `missing-source` (a hardware source read by hand that the atlas does not hold), and the line ends "logged as a coverage gap". `embarch-atlas gaps [--limit N]` ranks them by recurrence (type, tool, normalised query). The `atlas-use` skill and the MCP server's instructions tell the agent to say the atlas does not cover a question before it searches by hand.

**The use-case loop.** `embarch-atlas cases <folder>` replays a folder of use cases: a case whose front matter says `derivable: yes` and names `walk:`, `start:` and `expect:` (addresses or values the answer must hold, `|`-separated) runs as that walk and is reported `answers` or `fails (missing ...)`; any other case is `not replayed`; the command exits 1 when a replayed case fails. A gap that recurs becomes a case; a case that fails becomes work. Real cases stay local; the public format and invented cases are in [the notes](../../../notes/atlas-graph/use-cases/README.md).

## The hand-read hook

`python -m embarch_atlas.steer` (also `embarch-atlas hand-read-hook`, `steer.py`) is a PreToolUse hook. It reads `Read`, `Grep`, `Glob` and `Bash` calls, notes `Edit`, `Write`, `MultiEdit` and `NotebookEdit` calls and shell writes as edits, and notes the atlas's own lookups (`mcp__embarch-atlas__*`) as asked. Each read's targets are classified against the boundary, and **every call is labelled** in `<atlas dir>/usage.jsonl` (`{tool: "hook", label, kind, call, targets, denied, would_deny, mode, session, at}`):

| Target | The hook | Label |
|---|---|---|
| outside the boundary | allows; a hardware source (PDF, devicetree, fragment, Kconfig, schematic or netlist file) the atlas does not hold is a `missing-source` gap | `outside` |
| a file in the atlas folder | allows | `atlas` |
| a devicetree source or fragment whose content differs from the build's, and no loaded bench build holds it | allows: its facts are stale | `fresh` |
| inside; the atlas was asked in the last six calls and its last lookup missed (a gap row newer than that lookup) | allows | `fallback` |
| inside; the atlas was asked in the last six calls | allows | `verification` |
| code: a translation unit or header the build read | allows | `straddle` |
| inside; the atlas not asked | **denies once**, with the exact lookup; the same call repeated passes | `habit`, then `habit, repeated` |
| the atlas's own build output (the pinned build's copies, a loaded bench build's folder) | **denies once**, asked or not: a newer loaded build may differ from the copy | `internal`, then `internal, repeated` |
| a file the session edited: through an edit tool, or a shell redirect, `tee`, `sed -i`, `perl -i`, a `cp`, `mv` or `install` destination, `touch`, `truncate`, `patch` | **never denies** | `edited` |
| an atlas lookup | allows | `lookup` |

**A denial names what to ask.** From the call it works out what was wanted: a `Grep`, `grep` or `rg` pattern (split on alternation, escapes and classes dropped), a `Read`'s offset and limit, a `sed -n a,bp` or `head -n` range on the named file. A pattern is matched against node labels, names, compatibles and properties for a devicetree target, symbols for a configuration target, both for a build output; a line range resolves through the claims' source lines, or a compiled `zephyr.dts` or `.config`'s own headers. The reason then reads `Ask the atlas for exactly this: dt_node <path> (<label>, <compatible>), properties ...` or `config CONFIG_<SYMBOL>`, at most four, with what the call searched for; a whole-file read of a source names what that file sets first; a document read names `part_card` and `find_fact` with its part; when nothing resolves, it says so and lists the lookups, `about <name>` among them.

**Mode: deny once from the first day** (the owner's gate answer). `[hook] mode = "log-only"` in `atlas.toml`, or `EMBARCH_ATLAS_HOOK_MODE=log-only`, keeps every label and denies nothing (`would_deny: true`, `denied: false`). The hook never starts a load. It finds the atlas from the call's working folder (a worktree finds its main clone's), does nothing, silently, where there is no atlas, no boundary file or no tool call, and an error lets the call through with one line saying so.

**`embarch-atlas bypass [--since YYYY-MM-DD]`** reads the log: sessions, lookups, hand calls by label, how many denials were followed by an atlas lookup, and the **habit bypass**, the habit calls that read a file (a repeated habit call, or any habit call in log-only mode), against the hand reads inside the boundary that ran.

## The hand-build rule

**A hand firmware build leaves the atlas reading the last bench build**, so `hooks/rules/block-hand-firmware-build.md`, a hookify block rule, denies a `west build` or `west flash` from a session, naming `embarch-api`'s `build` and `build_and_flash` tools. `west twister`, and `west build` for a `native_sim`, `native_posix`, `qemu_*` or `unit_testing` board, pass; a command that starts with `EMBARCH_HAND_BUILD=1` passes, and the atlas does not load its folder. `hooks/rules-tests/block-hand-firmware-build-cases.json` holds 29 calls it must catch or let through, in the shared rule runner's format.

## Installing both

The rule files ship in the atlas repo's `hooks/rules/`. **The hand-build rule** is a pattern rule a hookify engine runs as it is. **The hand-read hook** is a command rule (`action: command`, `tools: <regex of tool names>`, `command: <venv python> -m embarch_atlas.steer`), which hookify's own engine never matches: it needs a shared rules hook that runs the command of each command rule whose `tools` match the call and passes on a deny the command prints, and a PreToolUse matcher that also sends `Read`, `Grep`, `Glob`, `NotebookEdit` and `mcp__embarch-atlas__.*` to it. **Installing both is the owner's step, after the branch lands**; neither was installed on 2026-12-12.

## Tests

`tests/test_steer.py` (each row's label; a file the session edited, through a tool or the shell, never denied; the redirect naming the node, property or symbol, or saying nothing resolved; log-only mode; the installed hook finding its atlas and failing open; the bypass split), `test_gaps.py` (a question outside the boundary is `not covered` with one gap line; a walk under a lookup never marks it; the cases runner), `test_hook_rules.py` (the read rule is a command rule hookify never matches, and denies a habit read once; the hand-build rule's 29 cases, and hookify matching it once installed). In the eval, arm D runs with the hook ([agent-eval.md](agent-eval.md)).

## Not built

A shell read whose target the classifier cannot name (an inline script that opens a file) has no target, so it is labelled `outside`. The hand-build rule's limits are in [open/live-graph-limits.md](open-live-graph-limits.md).
