# embarch-atlas: open, the live graph against its definition of done

**Status:** retired, 2026-12-16. Archived during the atlas redesign, for reference: the truth is [spec.md](../../../embarch-atlas/spec.md). Split by mission from [open.md](open.md). Current truth: [claims.md](claims.md), [freshness.md](freshness.md), [steering.md](steering.md); the numbers: [agent-eval.md](agent-eval.md). Limits of what was built: [live-graph-limits.md](open-live-graph-limits.md).

- **The two hook rules are not installed, so the real-use measure has not started.** Installing the hand-read hook and the hand-build rule is the owner's step, after the branch lands ([steering.md](steering.md)). Then, over two weeks with at least 20 sessions on a product with an atlas: `bypass --since <install date>` weekly; `gaps`, a gap seen three times becoming a use case; ten `habit, repeated` rows read with their transcripts. **Done** when habit bypass is 0, or every remaining row is traced to a boundary or redirect fix that is made, and the other labels' split is set beside the audited month's (70 % fresh, 18 % straddle, 5 % verification, 4 % fallback, 3 % habit). **Trigger:** the install.

- **Wrong answers under a trusted label: 6 in the closing measure, against a bar of none.** 2 on the multi-hop suite, 4 on the single-hop set, all Sonnet. Answers with a trusted label beside first-person "did not check" text fell from 68 to 52 of 284, under today's atlas's 57. **Trigger:** the next eval run.

- **An empty `find_fact` does not say what its words name.** Both multi-hop misses are one question, Sonnet in both repeats: it started from the wrong part, searched the facts for the kind of part it wanted, got "no fact matches", read the right part's number as a different kind of part, and answered "none" under `deterministic`. `about` on the devicetree label resolves the part and its power walk prints the answer. Fix: an empty `find_fact` names what its unmatched words resolve to and ends `not covered`. Left out so the closing measure ran on frozen code. **Trigger:** the next atlas unit.

- **Sonnet with the atlas stays below Opus without it on single-hop questions**: 93.5 % against 98.8 % on the 84 with a sound golden answer, its best score yet. **Trigger:** the next eval run.

- **"Not covered" is logged, not graded.** Arm D saw 69 not-covered and 45 answered-in-part ends; whether the agent then told the engineer the atlas does not cover the question was not graded, as the sets ask in-boundary questions. **Trigger:** the two-week log.
