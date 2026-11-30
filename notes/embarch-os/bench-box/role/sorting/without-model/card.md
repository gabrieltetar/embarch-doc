# bench-box/role/sorting/without-model: Which parts of sorting a result may the box conclude, and act on, without the model?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/role/sorting/without-model` |
| State | decided |
| Depends on | `bench-box/role/sorting/classes`, `filesystem/memory`, `bench-box/first-proof/plan-format`, `bench-box/role/self-start` |
| Unblocks | `bench-box/first-proof/report` |
| Recommended | E |

Where the line falls between what code concludes about a result and what waits for the model. Plans run and reasoning waits (round 5); HIL verdicts are decided by code, never by the agent ([hil/03-test.md](../../../../../hil/03-test.md#the-verdict)); lessons carry checks the box re-runs with no model, inside a grant ([filesystem/memory](../../../../filesystem/memory/card.md)); what the model writes is prose labelled as the agent's ([processes/02](../../../../processes/02-plans-and-reasoning.md#bench-box)). The answer decides how often the agent wakes and what a night with the model link cut can sort. The leaf: [README.md](README.md); the Open item it answers: [01-role.md](../../../01-role.md#open) item 3, its second half; the first half is [classes](../classes/card.md).

## The options

The leaf's B, C and D keep their letters; E is the innovative brief's. The leaf's **A, nothing beyond the verdict** (innovation 1, buildability 5), is left off: B adds only the outcomes the runner records anyway, at no extra cost.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. The verdict and a bench fault without the model** | Known against new waits for the model | Draws the line where the suite draws it: with the network down the box still records pass, fail, error, did not build and did not flash, and queues them; the agent's sort is added later as labelled prose, never as a change to the verdict | Every recognisable failure still waits for the model, and the agent wakes on every failure | 2 | 4 |
| **C. Everything a rule matches** | A failure matching a lesson's check is sorted as known by code; only an unmatched failure waits | Memory used as a classifier | Lessons with checks and a matcher, neither built | 3 | 3 |
| **D. C, and the box acts on a match by rule** | Re-runs, marks a bench fault or starts a bisect, as the plan declares, with no model | The box acts on what it recognises | Reactions declared in the plan give it a branch language, unless the rule table is closed ([plan-format](../../../first-proof/plan-format/card.md) E); a grant per reaction that touches the bench, which waits on the grant format ([permissions/root](../../../../permissions/root/card.md) Open items 3 and 6); a retirement rule that does not let a flaky check retire a true lesson | 4 | 2 |
| **E. D, and the model writes the rules that replace it** | When the model sorts a failure no rule matched, **its answer must include a recogniser for next time**: a match on the evidence (a step outcome, a log pattern, an edge timing outside a window) plus the check that confirms the attribution, stored as a lesson with a check. From then on that failure is sorted by code. A rule-sorted result is labelled with the rule's hash and author ("sorted by rule r, written by the agent on a date, last checked on a date"), never changes a verdict, and a rule whose check fails is retired | The model's tokens are spent once per kind of failure, not once per occurrence; a night with the model link down sorts everything the box has seen before; the agent wakes only on a failure no rule recognises ([13-idea](../../../../13-idea-plans-run-reasoning-waits.md#open) item 4) | A wrong rule mis-sorts silently and again and again (guards: every rule-sorted result labelled, every rule carrying a check, a sample re-sorted by the model when online, at a rate to be set); the recogniser language must be small and closed, a match on known fields, never code; an over-broad pattern swallows a new failure as a known one | 5 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate E, and the judge does.** E is 2: D's (2), plus a closed recogniser language nobody has designed. The briefs agree on B's place (the innovative brief rates it 2, as a rule for one class) and on D's cost; they differ on whether the line between code and model is fixed (buildable) or moves with each failure the model sorts (innovative).

## The innovative case

The leaf treats the line between model and code as fixed; [filesystem/memory](../../../../filesystem/memory/card.md) D, decided, already lets the agent write checks, so the line can move. The goal's second test is fewer tokens per useful act, and E makes reasoning a compile step: the model sorts a new failure once and leaves a recogniser behind. It keeps HIL's rule that verdicts are code's, since a rule only labels an axis beside the verdict and cites itself. Acting on a match is the plan's closed rule table, inside the box's budget ([self-start](../../self-start/card.md)).

## The buildable case

B draws the line exactly where the suite already draws it: verdicts by code, never by the agent, plus the runner's two outcomes. With the network down the box records and queues; when it returns, the agent's sort is added as labelled prose. Known against new waits until lessons with checks exist, and acting on a sort waits for self-start's approvals, so B needs nothing that is not built. D needs lessons, a matcher, reactions declared in the plan, a grant per bench reaction and a retirement rule: weeks, after the grant format.

## Recommendation

**E** (recommended), **reached through B, then C**: the first box concludes B with no model; known against new is sorted by rule (C) from the first lesson that carries a check; from then on, a model sort of an unmatched failure must leave a recogniser behind, which labels and never acts; acting on a match (D's half of E) waits for the budget of [self-start](../../self-start/card.md). Splitting E's writing of recognisers from D's acting lets the labelling start before any grant exists. It is the most innovative option the buildable case cannot sink: that case's objections are the grant per reaction and a branch language, and the first belongs to the acting half, which waits, while the second is answered by [plan-format](../../../first-proof/plan-format/card.md)'s closed rule table. **What choosing it costs:** a closed recogniser language and a review of each rule; a sample of rule-sorted results re-sorted by the model, at a rate to set; the retirement rule [filesystem/memory](../../../../filesystem/memory/card.md) leaves open; and a mis-sort that repeats until its check or a sample catches it.

## Decision

Owner, 2026-11-29: **E, reached through B, then C.** When the model sorts a failure no rule matched, its answer must leave a recogniser behind: a match on the evidence and the check that confirms the attribution, stored as a lesson. From then on that failure is sorted by code, labelled with the rule's hash and author. The first box concludes the verdict and a bench fault with no model; acting on a match waits for the self-start budget.

## Open

1. **The recogniser language**: which fields a match may read, and who reviews a rule before it sorts.
2. **When a lesson whose check fails is retired**, automatically or after the person sees it ([filesystem/memory](../../../../filesystem/memory/card.md) Open item 1).
3. **The rate at which rule-sorted results are re-sorted by the model** when it is online.
4. **Whether the agent wakes on every failure or only at the plan's end** ([13-idea](../../../../13-idea-plans-run-reasoning-waits.md#open) item 4), which E answers for recognised failures only. Whether that item links this card is left to the owner's session.
