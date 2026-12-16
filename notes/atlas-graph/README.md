# notes/atlas-graph: the atlas as a live, typed knowledge graph

**Living notes the owner asked for**, one folder per subject: the approach, the current state and the next steps. They are not a proposal and are not deleted when the design folds: the design is built and folded into [embarch-atlas/design.md](../../history/archive/atlas/design.md)'s live graph section (claims, freshness, steering), and these folders keep the subject's state and what comes next.

## The pass

**2026-12-09 to 2026-12-12**, on `feature/atlas-next-stretch` of `embarch-atlas`, `embarch-ui` and `embarch-api`. The owner asked for an audit, then chose to design the architecture. A Claude Fable designer drew twelve architectures that differ in their core idea and recommended a justified, layered claim graph; a critic and red team kept it with seven blocking fixes and fifteen more and wrote an 18-unit build spec; the owner answered six gate questions. A builder agent then built a measurement baseline first, two tracks side by side (freshness, then the claims graph), a gate it had to pass before the rest, and a closing measure. **The gate failed three times and passed on the fourth run**, each rerun after fixes the owner chose. The definition of done and how far it was met are in [evidence/](evidence/README.md).

## The ask

Verbatim, 2026-12-09:

> I watch a video [...]. He said that for a knowledge graph to be really efficient and interesting with LLM/agents you need a ontological and logical modelling and that it's hard to do. The goal is for the agent to use multi hoc transversing tooling instead of simple grep. Can you just audit what is the status of EmbArch Atlas as I understand it is a knowledge graph regarding this statement [...] ?

The folders he asked for: "Logic -> Describe the logic approach of the atlas and the current state and the next steps", "Ontologic -> Describe the ontologic approach of the atlas and the current state and the next steps", "Traversal -> Describe the traversial design", "Adjacent -> Adjacent LLM calls we need to block with a hook to make LLM use EmbArch and/or transvertial Atlas calls instead of greps", and "Let's add a folder to store real use cases".

On relations: "The UI relations should be reworked to be backend and the UI should only display stuff corresponding to the backend logic. So this small typed relation layers should be distilled in a logic or ontologic backend pattern. I think a very good atlas should generate a sound relationship design that only need minor tweeks from agent/engineer".

On freshness: "Could we use traversality to address freshness ? Make it cheap to update so the atlas picks up uncommitted . How about a lazy load when embarch build and embarch flash loads directly if not already loaded, agents call also queue the load if not already. Does that make sense. Open for a redesign don't get stuck on perfecting existing".

## The folders

| Folder | What it holds |
|---|---|
| [logic/](logic/README.md) | Extraction, derivation and rules writing claims into one index; derived claims with their premises; the bounds table; `check`; the code plane |
| [ontology/](ontology/README.md) | One address scheme and one fixed predicate list, as data: 27 classes, 30 predicates, counted from real questions |
| [traversal/](traversal/README.md) | Twelve walks named after the questions, `about` and `trace`, walks inside the lookups agents already call, three end states |
| [adjacent/](adjacent/README.md) | What to steer and what not: the hand-read hook and the hand-build rule |
| [use-cases/](use-cases/README.md) | Real hardware questions as cases: the method, twelve patterns, an invented case; real cases stay local |
| [evidence/](evidence/README.md) | What was measured, how, the gate's four runs and the closing measure against the definition of done |

## The owner's answers

| Question | Answer |
|---|---|
| G1: does freshness ship before the graph? | **"G1A"**: per-fact stale marks on today's lookups first, the claims index beside them |
| G2: may the atlas recompile the devicetree from the working tree? | **"We are going to build it at one point I would wait for the build to update the atlas"**: no recompile, no values from edited text; an edit's facts read stale until the next EmbArch build |
| G3: which build is the product? | **"G3A"**: the atlas target becomes the bench's default sysbuild variant; every other variant is its own image configuration |
| G4: should the atlas pick up builds made outside the bench tools? | **"EmbArch strategy is to hook on adjacent calls to redirect to EmbArch not support other ways"**: bench builds only, and a rule that redirects hand firmware builds |
| G5: cut the tools now? | **"G5 A"**: not now; add `about` and `trace`, print walks inside the lookups, decide the cut after the gate |
| G6: does the hook deny, or only log, at first? | **"G6 B"**: deny once from the first day for the habit class, with the redirect in the denial |
| The gate, three times failed | Fix and rerun each time: stale marks per property, a freshness line on every lookup, a bench build of the edited tree loaded first, the atlas's own build output redirected; walks in every lookup that returns a hardware fact, a redirect naming the exact node or symbol; the label rule, a strap resolved to its pull, yes/no answered as asked; grading fixes applied to both arms alike |
| The rows marked "take the recommendation" | **Taken**: SQLite as a rebuildable index beside the stores; the bench build starts the load, detached; `update` stays the pinning path; the ontology in its own lookup; coarse rule premises except the limit rules; a generated walks file for the tab |

## What stays outside this repo

The audited bypass, the 212 real cases, the relations counted from them, the multi-hop candidates and every figure tied to one product stay outside every repo. Every worked example here is the invented Lumen, a bike light with a main board and an LED head board.
