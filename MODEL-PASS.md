# embarch-doc: the design search

**Status:** draft, 2026-12-16. The third of three passes, and the one that settles a design by measurement: candidate models of a component are built cheaply, scored on its hard gates with the tests [TEST-PASS.md](TEST-PASS.md) built on the samples [SAMPLE-PASS.md](SAMPLE-PASS.md) prepared, and the one that wins twice becomes its spec. First use: the atlas redesign ([embarch-atlas/spec.md](embarch-atlas/spec.md) §5 and §6). Roles, models, hard rules and spend follow [FABLE-PASS.md](FABLE-PASS.md); this file adds what a search needs on top.

**The owner's words** (2026-12-16): "Those gates are what we are going to develop towards. Hard gates to score against. I want to use the firmware projects samples I have to make run different modellisations of the atlas to find the best design. Fable can create models to test. Let's develop a procedure for this. When running this procedure enough we will have a settled design."

## 1. What a model is

**Only the serving layer varies** (owner, 2026-12-16). Every model reads one shared extraction of each sample, the same records, netlists and firmware facts, so a model is cheap to build and two models differ only in their design. For the atlas, a model chooses its ontology (classes, predicates, addresses), its derivations, its walks, its lookups and their answer format, its always-loaded surface and its severity scheme. A model that needs a fact the extraction does not hold asks for it, and the extraction change applies to every model.

**A model is a branch and a card.** The branch holds prototype code, never `main`. The card is one page: the hypothesis the model tests, what it changes against the frozen design, and its predicted result on every gate. The frozen design (`main`) and the no-component arm are measured beside every round's models.

## 2. Before round 1

**The samples are prepared and the tests built**: [SAMPLE-PASS.md](SAMPLE-PASS.md) leaves every sample ready or reported, its shared extraction written under a signed contract; [TEST-PASS.md](TEST-PASS.md) leaves the golden sets, the mismatch cases, the harness and the baseline. **A held-out part** (owner, 2026-12-16): a third of each sample's golden questions, and one whole sample where a family has two, is never shown to a designer, a builder or a screening run, and a model passes only on it. A family that is not ready blocks 1.0, not the search: rounds run on the families that are.

## 3. The samples, in short

The owner's private samples, kept on his disk and never in a repository. For the atlas: real firmware projects of each binding, each with its hardware documents, its firmware repository and its history.

## 4. A round

1. **Design.** A Fable designer reads the spec, the last round's scores, the critic's reasons and the screening transcripts, and writes three or four cards whose core ideas differ. Round 1 also reads the spec review's findings.
2. **Build.** One Opus builder per model, each on its own branch and worktree, from the shared extraction. When models share a new format, a contract comes first ([FABLE-PASS.md](FABLE-PASS.md) §5 step 4).
3. **Screen.** Every model on a slice: one sample per family, Sonnet, one repeat, tuning questions only.
4. **Confirm.** The best one or two by screening: the full gate run on the held-out part, both models, two repeats, every ready sample.
5. **Critique.** A Fable critic says why each model lost and which gate it moved, from the screening transcripts and the confirmation's numbers, and proposes the next round's directions.
6. **Gate.** The owner keeps, kills, merges or settles, and answers the round's questions, four at a time.

## 5. The score

**The component's gates, hard and unordered** (owner, 2026-12-16): for the atlas, `spec.md` §5. A gate judged on fewer than 50 paired runs is reported, not passed. Screening ranks models by gates passed, then by the smallest shortfall on the gates missed, each in the unit its gate states. Every round also reports dollars per correct answer, total tokens, tool calls and wrong answers under a trusted label, beside the frozen design's and the no-component arm's.

## 6. The stop rule

**Same winner twice** (owner, 2026-12-16): one model passes every hard gate on the held-out part of every ready family, and the next round's challengers do not beat it. Its card's statements then become the spec, whose status moves from draft to active, and the build is planned from it ([FABLE-PASS.md](FABLE-PASS.md) §5).

## 7. What the atlas search decides

The variables the spec review of 2026-12-16 handed to the search rather than to the owner: the always-loaded surface's token budget; the firmware state a session outside every worktree answers for; whether pin and peripheral addresses name their MCU; the `.ioc` reader; reading values written at run time by running the image's init code in an instruction emulator; the severity scheme (the frozen design's rule is the one to beat); which model reads the atlas's output for the worker; and the walks and lookups themselves.

## 8. Spend

**Plan each round from measured costs** before it starts, and write its budget in its brief. Fable roles cost 140k to 300k tokens each ([FABLE-PASS.md](FABLE-PASS.md) §8); the last full atlas gate measure cost $39.41 for 632 runs [measured 2026-12-12], and screening runs a fraction of that. Check the usage budget before each round, and hold at the fleet's 90 % line.

## 9. Hard rules

[FABLE-PASS.md](FABLE-PASS.md) §6 binds every agent, and a search adds:

- **The held-out part reaches no designer, builder or critic** as text: its scores only.
- **Golden answers stay hidden** from the agent under test, by the eval's sandbox.
- **Samples, transcripts and mined cases stay in the pass folder** and the local folder beside it. A card is public-safe above its `## Local only` section.
- **Prototypes live on branches.** `main` stays frozen, and nothing lands before the design settles.

## 10. The pass folder

`.passes/<date>-<component>-search/`, mode 700: `brief.md`; `samples.md` (each sample's readiness, local); `holdout.md` (the split's hash); per round `round-<n>/` with `cards/<model>.md`, `screen.md`, `confirm.md`, `critic.md`, `questions.md` and `owner-answers.md`.
