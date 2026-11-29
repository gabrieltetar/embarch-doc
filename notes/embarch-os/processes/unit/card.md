# processes/unit: What is the unit of work on the box?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `processes/unit` |
| State | kept-open |
| Depends on | `kernel/family` |
| Unblocks | `shell/view`, `filesystem/memory`, `network/crosses`, `ui/surface` |
| Recommended | E |

What the OS starts, tracks, limits and kills on a box whose main user is an LLM agent. Round 5 decided that planned work keeps running while reasoning waits, so the unit has to outlive a session and a network outage; it also carries the hand-over from the engineer's agent (round 4). The task's state is what the agent's view, the memory, the pipeline and the person's surface all show. The leaf: [README.md](README.md); the Open item it answers: [processes/01-unit-of-work.md](../01-unit-of-work.md#open) item 1.

## The options

The note's A and B keep their letters. **Both briefs added an option and each lettered it D**: the buildable brief's is carried as D, the innovative brief's as E, since E builds on D.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Tasks over sessions**, scheduled | The OS tracks a task to its result, starts agent sessions to carry it out, and schedules tokens, context and bench time among them as a classic OS schedules CPU and memory | The unit is what the person asked for; a task outlives a session, a crash and an outage. The fleet already runs task files over short-lived workers | Scheduling context is unproven: Claude Code does not hand its context to an outside scheduler (inference), so it needs an OS-native agent loop, a second runtime to maintain. Months (inference) | 3 | 2 |
| **B. Agent sessions** | The session is the process: started with limits (tokens, time, tools), watched, killed | Closest to how an agent runs today; a systemd unit around a headless `claude` | Work that outlives a session, a long plan or an outage, has no home on the box, which round 5 needs | 2 | 4 |
| **D. Task files, plans run by Core, spending recorded** | A task is a file (goal, commit, plan, budget, definition of done) that a small task runner queues and tracks through states (`queued`, `building`, `waiting-for-go`, `running`, `waiting-for-model`, `done`). Its plan steps are Core's own Test runs and host studies. Each reasoning step is a fresh headless session. Spending is recorded per task, not scheduled | Both halves exist: Core runs plans with no model and resumes after a restart; the fleet runs task files. New code in one place, the runner. Killing a task releases the lease and cancels its run through routes Core has. A's scheduler can be added in front later | The agent session is still the thing that runs the reasoning; nothing stops a session holding its context open across a long step. Recording spending relies on the runtime's own usage report, unchecked | 3 | 4 |
| **E. The task is a log of steps, and the OS is the loop** | A task is an append-only log of steps of two kinds: a **plan step** runs with no model; a **reasoning step** is one bounded model session that the OS opens with a context it assembles ([shell/view](../../shell/view/card.md)) and closes when the session returns a plan, an answer or a question. **The model is a device the OS calls, not the loop that calls the OS.** A task can stop at any step boundary holding no session and no tokens, then resume, replay, or fork from step N with its machine's snapshot | Turns "plans run, reasoning waits" into the shape of the scheduler instead of a rule the agent remembers: no session exists during a forty-minute build or a night of plans. Every token spent is opened by a named step with a budget, so a result's cost is the sum of its reasoning steps. The step log is the task's history, its evidence, and the spine of the journal | Debugging needs a third kind of step, a **live reasoning step** that holds the lease and the hardware tools on a budget; without it the box debugs worse than today's host. Each boundary drops the model's context, so the next step depends on a digest that may drop the clue. A fresh session per step pays its system prompt each time (unmeasured). Forking a step with its machine needs [kernel/family](../../kernel/family/card.md) E | 4 | 3 |

**C. Classic processes** is left off the table: both briefs rate it lowest on innovation (1) and highest on buildability (5), and the buildable brief, which argues for building soonest, says an outage loses its work, which round 5 does not allow.

**Where the ratings come from.** Each brief rates on its own scale only, so the note's A and B take innovation from the innovative brief and buildability from the buildable one. D: buildability is the buildable brief's; the innovative brief did not rate it, and the judge gives it A's 3, since a task record outliving its sessions is what that brief rated A for. E: innovation is the innovative brief's; **the buildable brief did not rate it**, and the judge gives it 3: its skeleton is D's, and the new code (the step log, the composed opening context, the live reasoning step) lands in several parts of the box layer.

## The innovative case

A, B and the classic process all treat the agent session as the thing that runs, and none asks which of the two, the OS or the agent, calls the other. E inverts it: the OS runs the task, and calls the model only for a step that needs reasoning. The box then spends no tokens while a build or an overnight plan runs, every token has a named step and a budget, and a task survives anything the box survives. A fork from step N, with the machine forked under it, lets the box test two explanations of one failure in parallel, the lease deciding when each gets the bench. The suite already works this way for hardware: a Test is a sequence Core runs on its own after the person's go, and an instrument is reached only from a step.

## The buildable case

A task record that outlives a session is cheap, and it is all "plans run, reasoning waits" needs; the scheduler is the expensive half, and it separates cleanly. D gets there with what exists: Core runs the plans, the fleet already proves task files over short-lived workers, and the new code is one task runner. Inverting the loop means writing an OS-native agent loop or bending headless Claude Code to fit it, and context scheduling is months of work against a doubt that context behaves like memory pages at all. D keeps A open: the task file already holds a budget, and a scheduler can enforce it later.

## Recommendation

**E** (recommended). It is the most innovative option the buildable case cannot sink, because that case's own D already has E's skeleton: a task record outside any session, plan steps run by Core with no model, and a fresh headless session per reasoning step. E does not need A's context scheduler; it needs the OS to assemble each reasoning step's opening context, which is [shell/view](../../shell/view/card.md)'s question, and to keep the steps as a log. D is therefore E's first build. **What choosing it costs:** a live reasoning step for debugging, designed before the box is trusted to sort failures; a digest good enough that a step boundary does not lose the clue; a system prompt paid per step, unmeasured; and, for forking, `kernel/family` E. Where the task runner sits, outside the agent's boundary, follows from [permissions/root](../../permissions/root/card.md) without changing this card.

## Decision

Owner, 2026-11-29: **kept open**, to decide once handing work from the main PC to the bench box has been tried. Asked first with a box that runs only tests in mind, the owner answered: "I struggle with this question because I don't think there is a unit of work", since the owner works at the machine the way they do today. The first real box turned out to be a spare T480 that can host development or run tests and studies ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)); for work handed to it from the main PC, the question stands, and the owner kept it open.

## Open

1. **The live reasoning step**: how it holds the lease, what budget bounds it, and how a pin act, which Core admits only from a study step, fits inside it.
2. **Whether Claude Code's non-interactive output reports per-run usage** in a form the runner can record. D and E both assume it; nobody has checked.
3. **Whether spending stays recorded or is later scheduled** ([18-idea-tokens-are-a-resource.md](../../18-idea-tokens-are-a-resource.md)); a scheduler can sit in front of D or E.
4. **What a step boundary hands the next step**, and how that is tested so a digest never drops the line that mattered ([shell/02-context-shaping.md](../../shell/02-context-shaping.md#open) item 6).
5. **The rest of the note's Open list** (work the box starts on its own, what "done" means, two units at once, a vanished submitter, the person's words for the unit) stays in [processes/01](../01-unit-of-work.md#open) for a later pass.
