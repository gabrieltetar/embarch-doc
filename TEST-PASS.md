# embarch-doc: the test pass

**Status:** draft, 2026-12-16. The second of three passes behind a design search: [SAMPLE-PASS.md](SAMPLE-PASS.md) prepares the samples, this one turns them into the tests a design is scored by, and [MODEL-PASS.md](MODEL-PASS.md) searches the design. Roles, models and the base hard rules follow [FABLE-PASS.md](FABLE-PASS.md). First use: the atlas redesign, scored by [embarch-atlas/spec.md](embarch-atlas/spec.md) §5.

**The owner's words** (2026-12-16): "Sampel pass processes it, test pass makes sense of it"; "Golden set open and set as part of the test pass".

## 1. What it produces

- **Golden question sets** per ready sample: at least 25 questions a set, so two repeats give a gate its 50 paired runs; every answer verified from the primary sources and citing them; kinds that cover every gate (single facts, multi-hop chains, an uncommitted edit, a question outside the boundary); a leak class per question; and the held-out third fixed by hash before any model runs.
- **Mismatch cases**, made from the history snapshot: each fix branch, commit or tracker issue that records a disagreement between design, schematic and firmware becomes a case naming its source pair, the two cited sources, the finding it should raise and the commit that fixed it, whose parent is the case's firmware state. The cases are counted per pair, and the owner sets the mismatch catch-rate bar from those counts.
- **Edited-tree cases**: real fix commits replayed as uncommitted edits, so freshness is tested on real changes.
- **The harness**: the agent eval's arms (no component, the frozen design, a candidate slot), its sandbox, graders and judge, the 50-paired-run rule, and one report per gate per binding.
- **The baseline**: the frozen design and the no-component arm measured once on every set.

## 2. Steps

1. **Read readiness**: only a ready sample gets tests.
2. **Golden sets**: sound existing sets reused, the rest drafted by an Opus agent from the primary sources; every answer checked by a second agent that did not draft it; a disputed answer goes to the owner.
3. **Mismatch mining**: a Fable agent reads the history snapshot and proposes cases, over-generating; each is checked against its before-state (the disagreement shows in the documents or firmware of the fix's parent); the owner marks each ✓ or ✕.
4. **The held-out split**, fixed by hash and recorded.
5. **Harness and baseline**: the arms ready, then the baseline run.
6. **Gate**: the owner signs the sets, the cases and the catch-rate bar.

## 3. Roles

| Step | Who |
|---|---|
| Question drafts, the harness, the baseline run | Opus agents |
| Mismatch mining, the second check of answers | Fable agents |
| Readiness, the split, the gate | the owner's session |
| Disputed answers, the cases' ✓ or ✕, the catch-rate bar | the owner |

## 4. Hard rules

[FABLE-PASS.md](FABLE-PASS.md) §6 binds every agent, and this pass adds:

- **The held-out third reaches no designer, builder or critic** of the model pass, as text.
- **Golden answers stay hidden from every agent under test**, by the eval's sandbox.
- **Questions, cases, transcripts and the baseline's records stay local.** A public repository gets the method and invented examples only.

## 5. The pass folder

`.passes/<date>-tests/`, mode 700: `brief.md`, `golden/<sample>.jsonl`, `cases/<sample>.md`, `holdout.md`, `harness.md`, `baseline.md`, `questions.md`, `owner-answers.md`.
