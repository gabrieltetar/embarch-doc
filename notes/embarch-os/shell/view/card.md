# shell/view: How does the box agent see what is attached, running and changed?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `shell/view` |
| State | decided |
| Depends on | `processes/unit` |
| Unblocks | `filesystem/memory`, `network/crosses`, `ui/surface`, `kernel/base` |
| Recommended | E |

The box's agent starts most turns after something ran without it, so how it learns the box's state decides both what it costs per turn and what it acts on. This is the classic shell and `/proc`, redesigned for a context window. The leaf: [README.md](README.md); the Open item it answers: [shell/01-agent-view.md](../01-agent-view.md#open) item 1.

**This card frames [filesystem/memory](../../filesystem/memory/card.md), not the other way round.** Both briefs have each unblocking the other: the digest reads the records memory keeps, and memory's lessons appear in the digest. The view is the one path by which anything, memory included, reaches the agent, and none of the options below changes with the memory option chosen; memory's options do change with how the view hands context over (what a lesson looks like when loaded, how much is loaded, [filesystem/02](../../filesystem/02-memory.md#open) item 6). So memory depends on this card.

## The options

The note's A and C keep their letters. **Both briefs added an option and each lettered it D**: the buildable brief's is carried as D, the innovative brief's as E, which builds on it. The note's **B, everything is a file** (innovation 2, buildability 3 in the briefs), is not offered alone: E serves its model as files, which is the note's own "A and B combined" idea.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. One self-describing state** | One live, structured model of the OS (hardware, tasks, files, budgets), queried by path or followed as a feed of what changed | One call returns everything relevant; the feed makes "what happened while I was away" a single read | A new schema and a service that keeps it live; for the bench half, polling `GET /status` (which re-enumerates probes per call) or a change route in Core, which changes the suite. A protocol to teach every session, at an unmeasured prompt cost. A second description of the bench beside Core's | 3 | 3 |
| **C. Tools only** | The OS exposes MCP tools and nothing else, as `embarch-api` does today | It exists, it is typed, and each tool carries its own permission | No "what changed" read: the agent asks again to find out what moved | 1 | 5 |
| **D. Tools, plus one digest tool over the logs that already exist** | One extra tool, `box_digest(since)`, served by the box layer beside `embarch-api`. It composes `GET /status`, the tail of Core's call log and run log after a cursor, the task runner's state and the last flashed images into one bounded answer that carries its "as of" time and the next cursor | "What changed since my last turn" in one call, from records Core already writes, so it cannot disagree with Core about the bench. An MCP tool the agent already knows how to call; fixed rules, no model, so it works offline. Its output schema is a first draft of A's model | The agent still has to ask; the view is a tool result, not part of how the turn begins | 2 | 4 |
| **E. The OS composes the agent's opening context** | One typed model, served as files, and **handed to the agent at the start of every reasoning step** as a digest sized to its budget: what changed since this task's last step, every value with its age, and for each thing the acts open to the agent now and what each would have to ask for. **Every digest the agent was given is kept in the task's log** | The agent starts each step knowing where things stand, in a few hundred tokens, at no call. Listing the open acts turns refusals into choices before they happen. "What did the agent know when it chose to reflash" becomes a read of the log, not a reconstruction. Files keep `cat` and `grep` for a deeper look | The compositor decides what the agent sees, and a summary that hides the clue is this layer's main risk (guarded by a handle to the full output on every line). The open acts need the consequence rules as one table the gates also enforce, never a second copy. A schema to teach | 4 | 3 |

**Where the ratings come from.** Each brief rates on its own scale only, so the note's A and C take innovation from the innovative brief and buildability from the buildable one. D: buildability is the buildable brief's; the innovative brief did not rate it, and the judge gives it 2, a known mechanism (a summary tool with a cursor) newly applied to the agent. E: innovation is the innovative brief's; **the buildable brief did not rate it**, and the judge gives it 3: D is its bench half, and the rest (the files view, the open-acts table, the kept digests) is new code across the box layer.

## The innovative case

The note asks how the agent reads state, assuming the agent starts a turn and then looks. Under [processes/unit](../../processes/unit/card.md) E the OS opens every reasoning step, so it can hand the view over as the step's first input, and the most valuable read on the box costs no call at all. Listing what each act would ask for applies "errors as data" before the error instead of after it. Keeping every digest beside the evidence gives the engineer something no host gives today, the exact view the agent acted on, while the agent stays outside the evidence chain. The suite stays unchanged: the bench half comes from `GET /status`, and the files view keeps the agent's shell habits.

## The buildable case

Every fact a change feed would carry is already appended, in order, to a record with a sequence number: Core's call log, its run log, `flashed-images.jsonl`, and the task files. A cursor over those records gives "what changed since my last turn" with no second source of truth to drift, and as an MCP tool it costs no prompt tokens to teach. A's live model needs either polling or a change route in Core, and a protocol taught every session at a cost nobody has measured: three to six weeks before the first schema is right (inference). D keeps A open, since its output is A's first draft, and lets real sessions show whether a feed beats a digest.

## Recommendation

**E** (recommended), **built on D**. It is the most innovative option the buildable case cannot sink: that case's whole objection is to a second live model of the bench, and E takes the bench half from the same records D reads, stamped with their age; D is E's first build. **What choosing it costs:** a compositor whose summaries have to be tested so they never drop the line that mattered; the consequence rules written once as a table the gates and the digest both read; the kept digests' storage; and an unmeasured prompt cost per session for the schema. E's "handed over at the start of every step" needs `processes/unit` E; if the owner picks D there, this card's E is the same model served as a tool the agent calls first.

## Decision

Owner, 2026-11-29: **E, built on D.** The OS composes the agent's opening context: a digest sized to the agent's budget, holding what changed, every value's age, and the acts open now with what each would have to ask for, and every digest given is kept in the task's log. D's digest tool is its first build. With [processes/unit](../../processes/unit/card.md) kept open, the digest starts as a tool the agent calls first.

## Open

1. **Whether the digest's list of open acts and the gates' consequence rules can be one table** the OS reads, so the two never drift ([permissions/01-consequences.md](../../permissions/01-consequences.md)).
2. **How a summary marks what it left out**, and how shaping is tested ([shell/02](../02-context-shaping.md#open) items 3 and 6).
3. **The prompt cost of teaching the schema**, measured on real sessions ([shell/01](../01-agent-view.md#open) item 3).
4. **Whether writes go through the view or only through tools** ([shell/01](../01-agent-view.md#open) item 4). Both briefs keep writes out of the view.
5. **Who owns the schema and how it is versioned** as the suite changes underneath it ([shell/01](../01-agent-view.md#open) item 6).
