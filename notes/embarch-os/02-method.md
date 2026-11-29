# EmbArchOS: the method

**Status:** draft, 2026-11-29.

How these notes are researched, and how the folders were derived. **The method is the owner's** (round 1, [01-interview.md](01-interview.md#round-1-method-scope-layout-model)): derive the parts from what an LLM agent needs, then cross-check them against the parts of a classic OS. **No prior-art survey**: LLMs are a new area, so prior art is neither researched nor trusted. A note may still name a classic mechanism (a snapshot, a capability, a scheduler) as vocabulary; it does not cite an existing agent OS as a reason.

## Step 1: what the agent needs

Derived from the decisions in [00-goal.md](00-goal.md), for an agent doing firmware work at a bench. This list is a recommendation; the owner has not reviewed it item by item.

| # | The agent needs to | Why a conventional computer falls short |
|---|---|---|
| N1 | **See** what is attached, running and changed, in few tokens | State is spread over `ps`, `/dev`, logs and tool output shaped for a screen |
| N2 | **Act on hardware**: build, flash, reset, read, drive pins | Each needs a vendor tool, a driver and a permission set up by hand |
| N3 | **Act on software without fear** | A broken package or config costs a reinstall; caution costs tokens |
| N4 | **Remember** across sessions | Memory is files the agent curates itself, with no link to what happened at the bench |
| N5 | **Be told apart from the person** | Core already holds an agent token and a person token ([embarch-token.md](../../embarch-token.md) §1), but on the host both are files under the same user account, so whatever reads one can read the other (inference) |
| N6 | **Be reached, and report**, without a screen | Remote access means a shell, and a shell is everything |
| N7 | **Keep working without the model** | An agent with no network does nothing |
| N8 | **Spend within a budget**: tokens, context, bench time | The OS schedules CPU and memory, not the resources an agent runs out of |
| N9 | **Prove what it did** | A result is a log line; nothing ties it to a commit and a bench |

## Step 2: the classic cross-check

Each classic OS part becomes a folder, and each folder states which need it now serves. The role folders, `bench-box/` and `workstation/`, hold the machines rather than a layer.

| Classic part | Folder | Serves | What changes |
|---|---|---|---|
| Kernel | [kernel/](kernel/README.md) | N2, N3 | Base left open (round 2); the agent never sees it |
| Boot, image, packages | [boot-image/](boot-image/README.md) | N3, N9 | One image, snapshots, rollback: the disposable box |
| Processes, scheduler | [processes/](processes/README.md) | N7, N8 | Unit of work left open; plans run without the model |
| Filesystem | [filesystem/](filesystem/README.md) | N4, N9 | A workspace at a commit, memory, evidence |
| Shell, `/proc` | [shell/](shell/README.md) | N1 | The agent's view of state, shaped for a context window |
| Users, permissions | [permissions/](permissions/README.md) | N3, N5 | Consequences ask, not files; person and agent told apart |
| Drivers | [drivers/](drivers/README.md) | N2 | Core unchanged; the box's own pins |
| Network | [network/](network/README.md) | N6, N7 | The box's own remote pipeline; the link to the model |
| UI, display | [ui/](ui/README.md) | N6 | The person watches and steers; no desktop |
| Applications | [apps/](apps/README.md) | N2, N9 | The suite hosted unchanged; builds; the agent runtime |

**What the cross-check found.** Two needs have no classic part of their own, and were placed rather than given a folder: **N8 budgets** sit in `processes/` beside the scheduler they extend, and **N9 evidence** in `filesystem/` beside what it records. **One classic part serves no agent need and is dropped**: the desktop, window manager and multi-user login, which `ui/` replaces with a remote surface.

## Step 3: two lanes, research and decisions

**Decided in round 6** ([01-interview.md](01-interview.md#round-6-the-process-from-here)): a research lane, run by a saved workflow script in [workflow/](workflow/README.md), explores folders, splits them into subfolders until each leaf holds one decision, and writes **decision cards** (2–4 options, trade-offs, an innovation rating, a recommendation, what the card depends on and unblocks), each argued by two agents, one for the most innovative design and one for the most buildable. A decision lane asks the owner the cards in dependency order, up to four per round. Web lookups are allowed for hardware and tool facts, never for prior art. The owner picked the pass shape (explore, argue, judge, four agents per folder) and where cards live (the leaf folders, with a generated queue) on 2026-11-29; the pass script waits on where it runs ([workflow/README.md](workflow/README.md#open)).

A round moves items from a folder's Open list into its notes as decided, dated and marked the owner's; an item the owner leaves open stays under Open. **A recommendation the owner has not answered is marked "recommended"**; an inference is marked "inference"; a claim about the suite's code cites the doc it came from ([notes/README.md](../README.md)).

**Suggested order**, box first:

1. `bench-box/` and `boot-image/`: what the box physically is and how it stays disposable.
2. `processes/` and `shell/`: the unit of work and the agent's view, the two biggest open questions.
3. `network/` and `permissions/`: the pipeline and who may ask for what through it.
4. The rest, then `workstation/`.

## Open

1. Whether the nine needs are the right list, and whether any is missing (a need for the agent to **ask the person a question and wait** sits inside N5 and N6 today).
2. Whether budgets (N8) and evidence (N9) deserve folders of their own after all.
3. The order of the rounds.
