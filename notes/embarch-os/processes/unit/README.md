# processes/unit: the unit of work on the box

**What is the unit of work on the box, the thing the OS starts, tracks, limits and kills: a task, an agent session, or a classic process?**

## What the owner's decisions already fix

- **The unit of work is open**; "tasks over sessions" was recommended and not taken ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **The box has its own agent**, which takes work from the engineer's agent, runs tests, sorts failures and reports ([round 4](../../01-interview.md#round-4-the-fork)); whichever unit is picked carries that hand-over.
- **Plans run, reasoning waits** ([round 5](../../01-interview.md#round-5-the-box-on-its-own)): planned tests need no model and keep running while the network is down; results queue; the agent resumes when it returns. The unit has to survive the model going away mid-work ([processes/02-plans-and-reasoning.md](../02-plans-and-reasoning.md)).
- **The model is in the cloud** ([round 1](../../01-interview.md#round-1-method-scope-layout-model)), so every token is paid for and travels.
- **The suite runs unchanged** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)).

## The facts that bear on it

- **Core already runs plans with no model.** `POST /test-runs` prepares a run; its go is the person's token only, one per run; Core's executor runs it; `resume` re-prepares the tests an interrupted run left with no verdict ([Core test-runs routes](../../../../embarch-core/interfaces/test-runs.md)).
- **An instrument is reached only from a study's or a Test's `Instrument` step**: Core's instrument exchange route refuses every caller ([Core decision 104](../../../../embarch-core/decisions/instruments.md)).
- **The bench lease** has a time to live of 1 to 14,400 s, and Core releases it after 30 minutes with no hardware call; every other session's hardware call is refused, naming the holder ([Core hardware routes](../../../../embarch-core/interfaces/hardware.md), [embarch-api lease tools](../../../../embarch-api/interfaces/tools-lease.md)).
- **The fleet already runs work this way**: short-lived workers on task files, their results landed ([processes/01](../01-unit-of-work.md#the-three-options), citing [embarch-fleet](../../../../embarch-fleet/spec.md)).
- **`embarch-chat` drives `claude` over Claude Code's stream-json wire** ([embarch-chat/spec.md](../../../../embarch-chat/spec.md)); the runtimes on the table are headless Claude Code, any MCP agent, and an OS-native loop ([apps/03-agent-runtime.md](../../apps/03-agent-runtime.md#bench-box-candidates)).
- **A plan is a Study or Test file executed by versioned code, with the agent outside the evidence chain** ([processes/02](../02-plans-and-reasoning.md#bench-box), citing [hil/09](../../../hil/09-trust-model.md#the-claim)).

**Inferences, marked in the briefs:** Claude Code does not hand its context to an outside scheduler, so scheduling context needs an OS-native loop (buildable); Claude Code's non-interactive output reports usage per run in a form a runner can record (buildable, unchecked); a fresh session per reasoning step pays its system prompt and tool descriptions each time (innovative, unmeasured).

## Links

- Source note: [processes/01-unit-of-work.md](../01-unit-of-work.md), Open item 1.
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#processesunit), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#processesunit).
