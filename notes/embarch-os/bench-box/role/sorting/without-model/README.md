# bench-box/role/sorting/without-model: what the box concludes without the model

**Which parts of sorting a result may the box conclude, and act on, without the model?**

## What the owner's decisions already fix

- **Plans run, reasoning waits**: planned work needs no model; reasoning waits for the network ([round 5](../../../../01-interview.md#round-5-the-box-on-its-own)).
- **Lessons that test themselves**: each lesson about the bench or the board carries a check the box re-runs with no model, inside a grant; a lesson whose check fails is retired ([filesystem/memory](../../../../filesystem/memory/card.md)).
- **Consequences ask** ([round 3](../../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- "Sorting needs the model; the rest does not" is a recommendation in [01-role.md](../../../01-role.md#what-the-box-does), step 5.

## The facts that bear on it

- **HIL verdicts are decided by code, never by the agent** ([hil/03-test.md](../../../../../hil/03-test.md#the-verdict)); the agent is outside the evidence chain ([processes/02](../../../../processes/02-plans-and-reasoning.md#bench-box)).
- **"Branches decided by rules, never by the model"**: "retry once on a flash timeout" is a rule in the plan; "work out why it timed out" is reasoning (recommended, [13-idea](../../../../13-idea-plans-run-reasoning-waits.md#how-it-could-work)).
- **What the model writes is prose labelled as the agent's** ([processes/02](../../../../processes/02-plans-and-reasoning.md#bench-box)).
- **A plan that meets a decision it cannot make** stops at a safe state, takes a declared default, or skips to the next independent step (recommended, [processes/02](../../../../processes/02-plans-and-reasoning.md#bench-box)).
- **Whether the agent wakes on every failure or only at the plan's end** is open in [13-idea](../../../../13-idea-plans-run-reasoning-waits.md#open) item 4.
- Which classes there are is the sibling leaf, [classes](../classes/README.md).

## The options

- **A. Nothing beyond the verdict**: code gives the verdict; every sort waits for the model.
- **B. The verdict and a bench fault without the model**; known against new waits for it.
- **C. Everything a rule matches**: a failure matching a lesson's check is sorted as known by code; only an unmatched failure waits for the model.
- **D. C, and the box acts on a match by rule**: re-runs, marks a bench fault, or starts a bisect, as the plan declares, with no model.

## Links

- Source note: [bench-box/01-role.md](../../../01-role.md#open), Open item 3 (second half: what may be concluded without the model).

The decision card: [card.md](card.md).
