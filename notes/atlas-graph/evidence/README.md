# Evidence

## What is measured, and how

- **Accuracy:** a question set with golden answers, arms (no atlas, today's atlas, the new atlas), two models, two repeats, a fresh headless session per run in a sandbox that hides the goldens. "Wrong under a trusted label" is counted apart.
- **Multi-hop:** questions whose answers are derived mechanically from records, so the golden is not an opinion. The invented test product, Lumen (a bike light with a main board and an LED head board), has 49 of them: 47 across eleven of the twelve walks (all but `cause`), and two whose right answer is "unknown" or "none".
- **Freshness:** eight questions on a working tree with one uncommitted devicetree edit and one uncommitted configuration edit; the answer block states whether the fact was edited.
- **Hand reads:** each run's calls classified by the rules the bypass audit used (a reader whose target is a hardware document, a devicetree or binding file or driver code, or whose search names hardware).
- **Tool path:** which lookups carried each answer, and whether the answer cites addresses a walk printed.
- **Real cases:** derivable real questions replayed against a real atlas, locally.

## What it showed

- Single-hop, earlier: the atlas lifts a smaller model by about ten points and did not reach a larger model without it.
- Multi-hop on the invented product (98 runs per cell): without the atlas, 83 % (larger model) and 80 % (smaller model); with today's atlas, 99 % and 100 %. No wrong answer under a trusted label.
- Freshness, with a prompt that says the tree may be edited: every arm answers right, because the agents check the files by hand; the measure that separates the atlas is how many hand reads it takes, so the gate counts those on questions asked without the hint.

## What done means

Inside the boundary: no habit bypass, every other bypass labelled, accuracy at least the larger model's, no wrong answer under a trusted label. Multi-hop: the smaller model with the atlas beats the larger without, through the walks. Outside: the agent says so and the miss is logged. Every answer cites addresses, provenance and freshness. An uncommitted edit shows in answers after the next EmbArch build of the working tree; until then the facts it touches read stale, naming the file.

## The gate, run twice

- **First run.** The new atlas answered more of the edited-tree questions right than today's atlas, but with more hand reads: its stale marks were too broad (a devicetree edit put "inputs changed" under answers about untouched properties), and with no build of the edited tree loaded, "stale, read the file" was the only answer it could give. Two wrong answers under a trusted label came from reading the atlas's own pinned build output by hand, older than the edit.
- **Second run**, after five fixes: stale marks per property, a freshness line on every hardware lookup, a bench build of the edited tree loaded before each edited-tree question (the flow is edit, EmbArch build, load, ask), a hook that denies a hand read of the atlas's own build output once with the lookup to make, and three grading corrections. On the edited tree the new atlas answered 31 of 32 right (today's atlas 27) with 14 hand reads (today's 33); the hook turned away 22 more attempts. Multi-hop and real-case accuracy stayed within one run of today's atlas, but one run below it in one cell each, with three wrong answers under a trusted label across the sets, none on the edited tree.
- **Walk citations** rose from 54 % to 71 % of correct multi-hop answers. Most of the rest come from lookups that print no walk at all (`parts`, `net_find`, `part_card`, `config`) and from `find_fact` queries that name no part. The 80 % bar needs walks in those lookups.
- **Third and fourth runs.** Walks under every lookup that returns a hardware fact, a redirect that names the exact node or symbol, a label rule (an answer is never labelled verified when it rests on a fact the agent did not check), straps resolved to their pull, and two grading readings applied to both arms alike. The fourth run passed all five conditions: the edited-tree questions all right with fewer than half today's hand reads, no loss on the multi-hop suite or the replay of real cases, no wrong answer under a trusted label, 99 % of correct multi-hop answers citing a walk.

## The closing measure

On the final code (632 runs: the edited-tree set, the multi-hop suite, the replay of real cases, and a real product's 87 single-hop questions):

- Edited tree, after the bench build of it: every answer right and with the right freshness, 13 hand reads against today's atlas's 36.
- Multi-hop: the larger model 98 of 98; the smaller model 96 of 98 with the atlas against 75 of 98 for the larger model without it. Both misses are one question where the agent took a part for something else from its name and stopped; the atlas held the answer one `about` away.
- Single-hop, on the questions whose golden answer is sound: the larger model 100 %, equal to its best, the smaller 93.5 %, its best yet.
- Not yet: zero wrong answers under a trusted label (2 multi-hop, 4 single-hop, all from the smaller model). Answers with a trusted label beside "I did not check" text fell from 68 to 52 on the sets the fixes aimed at.
- The habit class: the hook denied three habit reads in the evaluation and none was repeated by hand. The real share comes from two weeks of the labelled log.

The numbers in full: [embarch-atlas/design/agent-eval.md](../../../history/archive/atlas/agent-eval.md).

## Next steps

1. Install the two rules and read the labelled log for two weeks of real sessions: habit bypass, the split of the other labels against the audited month, and the coverage gaps.
2. Rerun the sets after the `find_fact` fix, against the bar of no wrong answer under a trusted label.
3. Replay the edited-tree set with no bench build loaded, where the edited facts read stale; the unit tests cover it, no eval run has.
