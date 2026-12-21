# embarch-doc: the test pass

**Status:** draft, 2026-12-17. Steps 1 and 2 of the six behind a design search: the tests, and the floor every model is measured above. [SAMPLE-PASS.md](SAMPLE-PASS.md) captures the samples first (step 0); [MODEL-PASS.md](MODEL-PASS.md) runs steps 3 to 5. Roles, models and the base hard rules follow [FABLE-PASS.md](FABLE-PASS.md). First use: the atlas redesign, scored by [embarch-atlas/spec.md](embarch-atlas/spec.md) §5.

**The owner's words**: "Sampel pass processes it, test pass makes sense of it"; "Golden set open and set as part of the test pass" (2026-12-16); and on the existing question sets, "Let's not rely on the old work I grew a lot" (2026-12-17).

## 1. What it produces

- **Fresh golden sets** for every sample: questions written for the redesign, not carried over from earlier sets (owner, 2026-12-17); every answer verified from the primary sources and citing them; kinds that cover the gates a round runs (single facts, multi-hop chains, an uncommitted edit, a question outside the boundary); a leak class per question.
- **A need list per question**: the chain of facts its answer needs. It is the bridge between the tests and the facts: the fact model is scored on how much of it the extraction holds.
- **Enough of them**: 25 confirm-split questions per gate and per family for the accuracy gates; a gate with fewer is reported, not passed, with its count (owner, 2026-12-17).
- **Three splits**: *tune*, which the designer reads, questions and transcripts; *confirm*, scored every round and never read; *vault*, run once on the settled winner. Where a family has two samples, the vault is one whole sample, chosen once the fresh sets and the mined cases exist; where it has one, there is no vault, and the report says so. The confirm and vault files sit outside every folder an agent can read.
- **Mismatch cases**, made from the history snapshot and the tracker: each fix that records a disagreement between design, schematic and firmware becomes a case naming its source pair, the two cited sources, the finding it should raise and the fixing commit. **Every case the owner marks gets its state built**: the fix's parent, on the platform versions it pinned (owner, 2026-12-17); a case whose state does not build is listed, not scored. Counted per pair, the cases set the mismatch catch-rate bar.
- **Edited-tree cases**: real fix commits replayed as uncommitted edits.
- **The harness**: the agent eval's arms per binding (no component, the frozen design, a candidate slot), its sandbox, graders and judge, the 50-paired-run rule, one report per gate per family.
- **The floor**: the no-component arm and the frozen design run on the fresh sets: each family's run-to-run spread, each gate's headroom, and what a run costs off Zephyr.

## 2. Steps

1. **The harness**, built by an Opus builder.
2. **Fresh golden sets with their need lists**: drafted by an Opus agent from the primary sources, every answer checked by a second agent that did not draft it; a disputed answer goes to the owner.
3. **The floor run** on the tune and confirm splits, after **an eval audit**: a Fable reviewer reads the harness, the sets and the floor configs against the claude-api skill's eval-audit, harness-audit and prompt-audit checklists, and its findings go to the owner before the paid run (owner, 2026-12-20).
4. **Mismatch mining**: a Fable agent reads the history snapshot and the tracker export and proposes cases, over-generating; each is checked against its before-state; the owner marks each ✓ or ✕.
5. **The marked cases' states built**, through the build tool.
6. **The splits fixed** by hash, and the vault sample chosen.
7. **Gate**: the owner signs the sets, the cases and the catch-rate bar.

## 3. Roles

| Step | Who |
|---|---|
| The harness, question drafts, the floor run, case builds | Opus agents |
| Mismatch mining, the second check of answers, the eval audit | Fable agents |
| The splits, the gate | the owner's session |
| Disputed answers, the cases' ✓ or ✕, the vault sample, the catch-rate bar | the owner |

## 4. Hard rules

[FABLE-PASS.md](FABLE-PASS.md) §6 binds every agent, and this pass adds:

- **The confirm and vault splits reach no designer, builder or critic** of the model pass, as text.
- **Golden answers stay hidden from every agent under test**, by the eval's sandbox.
- **Questions, cases, transcripts and the floor's records stay local.** A public repository gets the method and invented examples only.

## 5. The pass folder

`.passes/<date>-tests/`, mode 700: `brief.md`, `golden/<sample>.jsonl`, `needs/<sample>.md`, `cases/<sample>.md`, `splits.md` (the hashes), `harness.md`, `floor.md`, `questions.md`, `owner-answers.md`; the confirm and vault files in the local folder, outside it.
