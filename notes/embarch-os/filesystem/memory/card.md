# filesystem/memory: What does the box agent remember across sessions, and in what form?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `filesystem/memory` |
| State | decided |
| Depends on | `processes/unit`, `permissions/root`, `shell/view` |
| Unblocks | `kernel/base` |
| Recommended | D |

A model keeps nothing between sessions; whatever the box's agent remembers is something the OS stored and handed back. The form decides whether the agent's memory can drift from what the bench did, what survives a rollback, and what the agent pays in context to load it. The leaf: [README.md](README.md); the Open item it answers: [filesystem/02-memory.md](../02-memory.md#open) item 1.

**Why this card depends on [shell/view](../../shell/view/card.md)**: both briefs have the two unblocking each other. The view is how memory reaches the agent, and its options do not change with this card's answer, while this card's do change with the view's (what a lesson looks like when loaded, how much is loaded). So the view frames memory; that card says the same.

## The options

The note's three options keep their letters. **The buildable brief's D, Core's logs as the journal with a task log beside them and memory files that cite both, is C in a buildable form and is carried as C.** The innovative brief's D keeps its letter.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. A bench journal** | An append-only record, written by the OS and Core, of every build, flash, test and failure; read as memory and kept as evidence | Written by the OS, not the agent, so it records what happened and never drifts; one record for memory and evidence | Facts, not lessons: the agent re-derives "this board enumerates late after a cold reset" each time, at a context cost. A new signed store: Core writes into it (a suite change) or a collector re-signs Core's entries (two signatures on one event) | 3 | 3 |
| **B. Agent memory files** | Notes the agent writes and curates itself, as Claude Code does today | Conclusions are cheap to load; it works today | A memory is the agent's belief and can be wrong or stale with nothing to check it against; the HIL trust model keeps the agent's word out of the evidence for that reason | 1 | 5 |
| **C. Both, linked**, with Core's logs as the journal | The fact half is the records Core already keeps (run log, call log, `flashed-images.jsonl`), plus one append-only task log for what Core never sees (builds, sessions, rollbacks). Lessons are memory files, each naming the entries it rests on by run id or call-log sequence number; a lesson expires unless a newer entry re-confirms it | Facts the agent cannot rewrite and lessons it draws, with the fact half built and running today. A later session checks a lesson's citation with one read of Core's log. Core unchanged; new code in one place | A stale lesson is caught only when a newer entry contradicts it or it expires; nothing tests it | 3 | 4 |
| **D. Lessons that test themselves** | C, plus **every lesson about the bench or the board carries a check**: a small plan the box runs with no model, read-only wherever possible. The box re-runs it when idle inside a grant, or when a new entry touches what the lesson cites. A lesson whose check fails is retired, and the retirement is itself an entry. A lesson no check can test carries its citations only and expires unless confirmed. Lessons are kept per board, per bench and per project | The engineer gets a list of the bench's quirks, each re-verified, with the date of its last check: a datasheet for the bench, kept true by the bench. The agent loads lessons, not raw entries, each true at a stated date. When a DUT moves bench, its board lessons re-check there | Checks spend bench time and can disturb the DUT, so they run only inside a person's grant, read-only first, never during a run. A flaky check retires a true lesson. Writing a check costs tokens once, and some lessons never get one | 5 | 3 |

**Where the ratings come from.** Each brief rates on its own scale only, so the note's A and B take innovation from the innovative brief and buildability from the buildable one. C: innovation 3 (the innovative brief); buildability 3 as the note writes it, a new signed journal, and 4 in the buildable brief's own form, its D, which this card carries. D: innovation is the innovative brief's; **the buildable brief did not rate it**, and the judge gives it 3: C's mechanism plus a trigger and a retirement rule over plans the box already runs, with the grant those checks need still undesigned.

## The innovative case

D removes B's flaw, a belief with nothing to check it against, and A's flaw, facts with no lesson drawn from them. "This board's USB enumerates late after a cold reset" becomes a lesson with a thirty-second check, and every lesson the agent loads was true at a stated date. No computer tests its agent's beliefs against the hardware, unattended, and retires the ones that stopped being true. On a box that owns a bench and runs plans with no model, a lesson can also be a plan; D adds a trigger and a retirement rule, not a new engine.

## The buildable case

Core already writes most of what a journal would hold, hash-chained, and on an attested install in a store only Core may write; building a second signed journal makes two records of one truth or changes Core. C in the buildable form keeps the split the note values with the fact half running today: a lesson citing a Core entry is checked by one read of Core's log, and a staleness rule with no model goes in from day one. Memory survives a rollback because its folder sits outside the agent's writable layer, one mount from [permissions/root](../../permissions/root/card.md). A test framework for memory is scope creep for a first box.

## Recommendation

**D** (recommended), **built on C in the buildable form**. It is the most innovative option the buildable case cannot sink: that case's objections are to a new signed journal (A) and to scope, and D uses Core's logs as C does, adding checks that are plans the box already runs. C is D's first build; checks are added per lesson as they are written. **What choosing it costs:** a grant under which checks may touch the bench, which waits on [permissions/root](../../permissions/root/card.md) and the approvals note; a retirement rule that does not let one flaky check retire a true lesson; tokens to write each check once; and a memory store outside every rollback and outside the agent's reach.

## Decision

Owner, 2026-11-29: **D, built on C.** Core's logs, plus a task log for what Core never sees, are the journal; lessons are memory files that cite their entries, and every lesson about the bench or the board carries a small check the box re-runs with no model, inside a grant. A lesson whose check fails is retired, and the retirement is itself an entry.

## Open

1. **A lesson whose check fails**: retired after two failed checks automatically, or only after the person sees it.
2. **Whether the journal is also the evidence store** ([filesystem/02](../02-memory.md#open) item 2): under C and D, Core's logs are both; the task log, as the buildable brief describes it, is a plain append-only file, unsigned.
3. **Who may edit or strike memory** ([filesystem/02](../02-memory.md#open) item 3).
4. **Whether the engineer's agent reads the box's memory** ([filesystem/02](../02-memory.md#open) item 5). It follows from what crosses the pipeline ([network/crosses](../../network/crosses/card.md)); this card does not depend on that one, and that one does not decide memory's form.
5. **How much memory loads at the start of a step, and who chooses** ([filesystem/02](../02-memory.md#open) item 6), framed by [shell/view](../../shell/view/card.md).
