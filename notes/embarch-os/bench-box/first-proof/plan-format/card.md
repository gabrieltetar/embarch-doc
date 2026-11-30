# bench-box/first-proof/plan-format: What is a test plan on the box for the first proof, while the unit of work stays open?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/first-proof/plan-format` |
| State | decided |
| Depends on | `processes/unit`, `shell/view`, `network/crosses`, `bench-box/first-proof/scope`, `bench-box/first-proof/dut-and-plan` |
| Unblocks | `bench-box/role/project-knowledge`, `bench-box/role/sorting/classes`, `bench-box/role/sorting/without-model`, `bench-box/role/source-edits`, `bench-box/first-proof/report` |
| Recommended | E |

What the box reads when it is handed work, for the first proof. The owner kept the unit of work open until a hand-off from the main PC has been tried ([processes/unit](../../../processes/unit/card.md)), and decided that every task is a signed, hash-named object ([network/crosses](../../../network/crosses/card.md)); Core never builds, so a Study or Test file alone does not cover "build this commit". The answer is what "plans run, reasoning waits" can express without the model. The leaf: [README.md](README.md); the Open item it answers: [04-minimum-box.md](../../04-minimum-box.md#open) item 4.

## The options

The leaf's B and D keep their letters; E is the innovative brief's, and F the buildable brief's, which that brief also calls E, relettered here. The leaf's **A, the suite's Study or Test file unchanged** (innovation 2, buildability 4), is left off on its own: something still has to call the CLI in order, which is B or a runner, and E and F both keep the file as their plan. Its **C, a task file walked by a small runner** (innovation 2, buildability 3), is left off: a step format with its own interpreter, which pre-empts the unit of work the owner kept open.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. A shell script calling `embarch-api`'s CLI** | Build, flash, run the study, publish | An afternoon; the CLI covers every step (`build`, `flash`, `run-host-study`, `publish`, [embarch-api spec](../../../../../embarch-api/spec.md)) | A script is a program: it can call anything, a hand-off cannot be checked before it runs, and it is the "plan grows into a language" risk ([13-idea](../../../13-idea-plans-run-reasoning-waits.md#risks)) from day one | 1 | 4 |
| **D. A signed task object** | Names the commit and a Study or Test file by hash; the runner reads it | The object is decided for the first box anyway | Says what to run, not how the runner sequences it or what happens on a failure | 3 | 4 |
| **E. A signed task object of a closed kind** | D, where the task's kind is one of a few the runner knows: `run` (one commit, one Study or Test, N runs), `bisect` (a good and a bad commit, a Study or Test, a predicate on its verdict), `repeat` (until a verdict changes or N runs, to tell flaky from fail), `check` (a lesson's check). Each kind carries a declared rule table and nothing else: on a build failure, skip (in a bisect) or stop; on a flash timeout, retry once; on an error, stop and queue a question. The Study or Test stays the suite's file, named by hash. **New behaviour arrives as a new kind in reviewed runner code, never as a script in a task** | The box can run a whole search with no model, so a night with the model link cut is spent searching; the format cannot grow into a language; the rule table is data a person reads on one screen; each kind defines its own "done" (a verdict on N runs, a first bad commit); `bisect` is `git bisect run` around `run` | Every new kind is runner code to write and review; work that fits no kind waits for the model or a new kind; the rule table's vocabulary must be designed and kept small | 4 | 3 |
| **F. A signed task object with no step list** | `{repo, commit, project, definition: {kind, hash}}` plus who signed it. The runner's sequence is fixed code: fetch the commit, build it with `embarch-api`, flash it, register the definition with Core if it is not kept yet, start it, wait, write the result object | No plan language exists to grow; the plan that varies is a HIL definition Core keeps by hash and refuses if it does not check, so what runs is what was signed ([Core definitions routes](../../../../../embarch-core/interfaces/definitions.md)); the runner's states (queued, building, flashing, running, done) are `processes/unit` D's, so the object gains fields when the owner settles the unit (inference: a few hundred lines) | One commit, one definition: a bisect, a re-run or a flaky check is the model's or a person's next hand-off | 3 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate E and the innovative brief did not rate F; the judge does.** E is 3: its first kind, `run`, is F exactly (4), but `bisect` over many builds and a rule-table vocabulary are new design in the runner. F is 3, the innovative brief's rating for D, which F is with a fixed sequence. **The briefs agree** on more than they differ: no script, no step language, the Study or Test by hash, the object signed. They differ only on whether the runner knows kinds beyond one run.

## The innovative case

"Plans run, reasoning waits" is only as strong as what a plan can express without the model. A single run is too weak: the box waits for the model after every result. A script is too strong: it is code the agent wrote that nobody reviews, a language with no debugger. A closed kind sits between them: a bisect is a plan, so the box spends a night searching with its model link cut, and the rule table is data. The task object is already decided, so E fixes only its body, and each kind defines the "done" the task file of [processes/unit](../../../processes/unit/card.md) needs and the report names.

## The buildable case

For one plan at one commit the steps around the plan are always the same five, and the part that varies already has a format Core checks, keeps and re-expands. So the runner's sequence is fixed code, the object names a definition by hash, and no plan language exists to grow, which removes the named risk outright. When the owner settles the unit of work, the object gains fields and the sequence gains steps without the plan changing format. A task as a log of steps, with reasoning steps interleaved, is a step interpreter and a session launcher, about 2–4 weeks (inference), and building it first decides the unit of work by construction.

## Recommendation

**E** (recommended), **reached through F**: the runner's first kind, `run`, is F's fixed sequence exactly; `bisect` comes next, because the hunt [scope](../scope/card.md) recommends needs it; `repeat` and `check` follow when [sorting](../../role/sorting/classes/card.md) and the lessons of [filesystem/memory](../../../filesystem/memory/card.md) need them. It is the most innovative option the buildable case cannot sink: that case's pick is E's first kind, and its strongest argument, that a plan language must not grow, is what E's closed set of kinds enforces. Neither decides the unit of work: a kind is a task body any unit can carry. **What choosing it costs:** each new kind is reviewed runner code; a rule-table vocabulary designed and kept small; work that fits no kind waits for the model; and a `bisect` that takes the lease per run and runs host studies with no prompt until Core can take one grant over several runs.

## Decision

Owner, 2026-11-29: **E, reached through F.** A test plan is a signed task object of a closed kind the runner knows (`run`, `bisect`, `repeat`, `check`), each carrying a declared rule table and nothing else. The first kind, `run`, is F's fixed sequence: fetch the commit, build it, flash it, start the study, write the result; `bisect` comes next, for the hunt.

## Open

1. **Who writes runner kinds, and how each is reviewed** before the box runs it.
2. **The rule table's vocabulary**: which events (build failed, flash timed out, error, verdict changed) and which actions (skip, retry once, stop, queue a question).
3. **Where the runner runs, host or guest**: [rollback-step](../rollback-step/card.md) wants it on the host; the boot-image pass's `boot-image/placement` leaves decide it and have no card yet.
4. **The same question is open in** [processes/02](../../../processes/02-plans-and-reasoning.md#open) item 1 and [13-idea](../../../13-idea-plans-run-reasoning-waits.md#open) item 1. Whether those link this card is left to the owner's session.
