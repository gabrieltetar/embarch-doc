# Idea: tokens are a resource

**Status:** draft, 2026-11-29.

**Kept open by the owner**: the unit of work was left undecided in round 2 ([01-interview.md](01-interview.md#round-2-base-suite-unit-of-work-builds)). This is the recommendation the owner did not take, kept as an idea so it can be cut or picked up. **Every claim below is recommended or inference.**

## The idea

The OS schedules what an agent runs out of, the way a classic OS schedules CPU time and memory: tokens, context, bench time, and the model provider's rate limit. In the recommended form, the unit is a **task**, which the person submits and the OS tracks to its end, carried out by **agent sessions** the OS starts, limits and stops.

## Why it is new

A conventional OS knows nothing about tokens. An agent finds out that it has run out when the model provider refuses a request (inference: a rate-limit error). Bench time is already scheduled in one place: Core's bench lease has one holder and a time limit, and refuses everyone else ([embarch-api/interfaces/tools-lease.md](../../embarch-api/interfaces/tools-lease.md)). This idea makes that lease the first of several scheduled resources rather than the only one.

## How it could work

**The three candidates for the unit**, from round 2:

1. **Tasks over sessions** (recommended): a task holds the budget; sessions spend it.
2. **Agent sessions as the process**: started, limited and killed; tasks stay outside the OS.
3. **Classic processes**: the agent is one privileged program among many.

**Mechanisms**, all recommended:

- **A budget per task**: tokens, wall-clock time, bench time. At the limit, the OS stops the task or asks the person.
- **A queue for the bench.** Tasks wait for the lease in order, instead of failing when the bench is busy.
- **A cost on every result.** The tokens and bench time spent are recorded with the result, so "what did this answer cost" has an answer.
- **Context treated like memory.** The OS compacts or evicts what a session no longer needs. Inference; the analogy with memory pages may not hold.

## Where it lands

[processes/01-unit-of-work.md](processes/01-unit-of-work.md), [processes/03-resources.md](processes/03-resources.md), [shell/02-context-shaping.md](shell/02-context-shaping.md), [network/04-model-link.md](network/04-model-link.md).

## Risks

- **The OS cannot count tokens it does not see.** Inference: counting needs the OS to sit on the link to the model, or the agent runtime to report its own spending.
- **Over-design for one box and one engineer** ([round 3](01-interview.md#round-3-human-view-agent-view-trust-audience): the owner's bench first).
- **A budget stops a task one step before its answer.**

## Open

1. The unit of work (round 2, open).
2. Whether the OS sits on the model link to count tokens, or trusts the runtime's report.
3. What happens at a budget's limit: stop, pause, or ask.
4. Whether Core's bench lease becomes the OS's scheduler for bench time.
5. Whether cost is shown on every result.
6. Whether context compaction is the OS's job or the agent runtime's.
