# bench-box/first-proof/plan-format: what a test plan is on the first box

**What is a test plan on the box for the first proof, while the unit of work stays open?**

## What the owner's decisions already fix

- **Plans run, reasoning waits** ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **The unit of work is kept open** until a hand-off from the main PC has been tried ([processes/unit](../../../processes/unit/card.md)).
- **The first box writes every task, approval and result as a signed, hash-named object** ([network/crosses](../../../network/crosses/card.md)).
- **The agent's opening context is a digest, first built as one tool the agent calls first** ([shell/view](../../../shell/view/card.md)).

## The facts that bear on it

- **A HIL test is a study plus verdict rules, with no new step format** ([hil/03-test.md](../../../../hil/03-test.md#one-test)); Core runs a Study or a Test on its own once the go is given ([hil/12-prevention.md](../../../../hil/12-prevention.md)).
- **Core never builds**: it never invokes `west`; `embarch-api` sequences check, build, flash and submit ([embarch-core/spec.md](../../../../../embarch-core/spec.md) §1). Inference: a Study or Test file alone does not cover "build this commit".
- **`processes/unit`'s option D** is a task file (goal, commit, plan, budget, definition of done) walked by a small runner, whose plan steps are Core's own runs ([processes/unit](../../../processes/unit/card.md)).
- The same question is open in [processes/02-plans-and-reasoning.md](../../../processes/02-plans-and-reasoning.md#open) item 1 and [13-idea-plans-run-reasoning-waits.md](../../../13-idea-plans-run-reasoning-waits.md#open) item 1; this leaf asks only what the first proof uses.
- **The plan format growing into a programming language** is a named risk ([13-idea](../../../13-idea-plans-run-reasoning-waits.md#risks)).

## The options

- **A. The suite's own Study or Test file, unchanged**, with the build and flash run before it by `embarch-api`'s CLI.
- **B. A shell script** that calls `embarch-api`'s CLI: build, flash, run the study, publish.
- **C. A task file walked by a small runner** (`processes/unit`'s D): commit, build, the Study or Test, budget, definition of done.
- **D. A signed task object** as the task route writes it, naming the commit and a Study or Test file by hash; the runner reads it.

## Links

- Source note: [bench-box/04-minimum-box.md](../../04-minimum-box.md#open), Open item 4.

The decision card: [card.md](card.md).
