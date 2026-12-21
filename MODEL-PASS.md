# embarch-doc: the design search

**Status:** draft, 2026-12-17. Steps 3 to 5 of the six behind a design search, the ones that settle a design by measurement: the fact model, the serving rounds, and the settling. [SAMPLE-PASS.md](SAMPLE-PASS.md) captures the samples (step 0) and [TEST-PASS.md](TEST-PASS.md) builds the tests and the floor (steps 1 and 2). First use: the atlas redesign ([embarch-atlas/spec.md](embarch-atlas/spec.md) §5 and §6). Roles, models, hard rules and spend follow [FABLE-PASS.md](FABLE-PASS.md); this file adds what a search needs on top.

**The owner's words** (2026-12-16): "Those gates are what we are going to develop towards. Hard gates to score against. I want to use the firmware projects samples I have to make run different modellisations of the atlas to find the best design. Fable can create models to test. Let's develop a procedure for this. When running this procedure enough we will have a settled design."

## 1. Step 3: the fact model

**One fact store per firmware state, which every model reads.** Its contract says what a firmware state, an image and a hardware configuration are, which board and document versions an image is paired with, and what chip use holds for each binding; its readers write it from the captured build outputs and documents. A Fable contract agent writes the contract as schemas, an invented fixture and contract tests ([FABLE-PASS.md](FABLE-PASS.md) §5 step 4); a Fable critic and red team review it; one Opus builder per binding writes its reader.

**Accepted on a score, by script, with no LLM run** (owner, 2026-12-17): per family, the share of the test pass's need list the facts hold; chip-use lines read, inferred and left as gaps; the same bytes on a second read; the mismatch cases raised; an edit's stale mark and its refresh; tokens and seconds per build and per update. The owner signs with that table in front of him. A second contract is drawn only if the first leaves a family short.

**A changed fact store has a version**: every score names the version it was taken on, and the frozen design and the current leader run again when it moves. The fact model decides the readers' own open questions (for the atlas, the `.ioc` reader, and an emulator run of the image's init code for values written at run time).

## 2. What a model is

**Only the serving layer varies** (owner, 2026-12-16): every model reads the same fact store. Two kinds of candidate:

- **A variant** changes a parameter of a shared prototype (the toolset profile, the always-loaded budget, the answer format, the footer, the severity scheme, the model that reads the output): a configuration, no builder, one variable at a time, so a loss has one cause.
- **An architecture** changes the ontology or the walks: a branch, a builder, and a card of one page (the hypothesis, what it changes against the frozen design, its predicted result per gate). A round holds at most one or two.

The frozen design (`main`) is variant zero.

**Toolsets are a variant family** (owner, 2026-12-17): the first prototype reads a toolset profile from its configuration (which lookups are on, and how long their descriptions are), because the tool list is re-read every turn. Round 1's designer draws a ladder of three to five profiles from the recorded calls per tool, the need lists and the budget the total-token gate implies, each with full and short descriptions; it always holds today's full surface as the baseline and at least one profile under that budget.

## 3. Step 4: a round

1. **Design.** A Fable designer reads the spec, the last round's scores, the critic's reasons and the tune split's transcripts, and proposes the round's variants and architectures. Round 1 also reads the spec review's findings, and Anthropic's published guidance on tools, context and agent harnesses, kept as local notes in `.atlas-local/references/anthropic/` (owner, 2026-12-20), as a source of variants: consolidated against narrow lookups, response formats, actionable errors, deferred loading, instructions without boosters or fixed steps. Each is a hypothesis scored like any other, never adopted on the guidance alone.
2. **Build.** One Opus builder per architecture, on its own branch and worktree.
3. **Screen.** Every candidate on the tune split: one sample per family, Sonnet, one repeat, against the stored floor.
4. **Confirm.** The best one or two on the confirm split, both models, two repeats, every ready sample, **with the no-component arm and the frozen design in the same run**, on named model versions.
5. **Critique.** A Fable critic says why each candidate lost and which gate it moved, from the tune transcripts and the confirm numbers, and proposes the next round's directions. It reads the transcripts as that guidance does (redundant calls point at pagination or limits, invalid parameters at descriptions) and runs the claude-api skill's prompt-audit and harness-audit checklists on each candidate's descriptions, instructions and server (owner, 2026-12-20).
6. **Gate.** The owner keeps, kills, merges or settles, and answers the round's questions, four at a time.

## 4. The score

**The component's gates, hard and unordered** (owner, 2026-12-16), each judged where it can be:

| Where | Atlas gates (`spec.md` §5) |
|---|---|
| By script, at step 3 and whenever the fact store moves | D10's stale mark and refresh, D11, D12, and the share of questions the facts can answer |
| By agent runs, each round | D1 to D8, and D10's answer through the agent |
| After the build, in real use | D9 (owner, 2026-12-17) |

A gate judged on fewer than 50 paired runs is reported, not passed, and printed apart from the passed and failed ones. Screening ranks candidates by gates passed, then by the smallest shortfall, each in its gate's unit. Every round reports dollars per correct answer, total tokens, tool calls and wrong answers under a trusted label beside both baselines.

## 5. Step 5: the stop rule

**Settled when either holds** (owner, 2026-12-16 and 2026-12-17):

- **Won**: one candidate passes every round-judged gate on the confirm split of every ready family, the next round's challengers do not beat it, and the vault run does not turn a passed gate red.
- **Stable, not won**: after five rounds, the same candidate has led two rounds running and no challenger moved any gate by more than the floor's run-to-run spread. The owner then settles on it with the red gates listed, changes a gate, or buys more questions.

"Beats" means: passes a gate the leader fails, or the same gates at a lower cost per correct answer by more than that spread. The winner's statements become the spec, whose status moves from draft to active, and the build is planned from it ([FABLE-PASS.md](FABLE-PASS.md) §5).

## 6. What the atlas search decides

The serving variables the spec review of 2026-12-16 handed to the search: the toolset profile and the always-loaded surface's token budget; the firmware state a session outside every worktree answers for; whether pin and peripheral addresses name their MCU; the severity scheme (the frozen design's rule is the one to beat); which model reads the atlas's output for the worker; and the walks and lookups themselves.

## 7. Spend

**Plan each round from measured costs** before it starts, and write its budget in its brief. Fable roles cost 140k to 320k tokens each ([FABLE-PASS.md](FABLE-PASS.md) §8); the last full atlas gate measure cost $39.41 for 632 runs [measured 2026-12-12]. A round is estimated at 355k to 440k Fable tokens and $90 to $100 of eval runs [assumed, from those figures], and the builders, unmeasured, dominate it: variants keep their number down. Check the usage budget before each round, and hold at the fleet's 90 % line.

## 8. Hard rules

[FABLE-PASS.md](FABLE-PASS.md) §6 binds every agent, and a search adds:

- **The confirm and vault splits reach no designer, builder or critic** as text: their scores only.
- **Golden answers stay hidden** from the agent under test, by the eval's sandbox.
- **Samples, transcripts and mined cases stay in the pass folder** and the local folder beside it. A card is public-safe above its `## Local only` section.
- **Prototypes live on branches.** `main` stays frozen, and nothing lands before the design settles.

## 9. The pass folder

`.passes/<date>-<component>-search/`, mode 700: `brief.md`; `fact-model/` (the contract, the readers' branches, the score table, each fact store version); per round `round-<n>/` with `cards/<candidate>.md`, `screen.md`, `confirm.md`, `critic.md`, `questions.md` and `owner-answers.md`.
