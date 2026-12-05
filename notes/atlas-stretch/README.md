# notes/atlas-stretch: the atlas's next Build stretch, and the map

The research behind [embarch-atlas-stretch-proposal.md](../../embarch-atlas-stretch-proposal.md): **the next four to six weeks of Build, centred on the atlas reworked into planes, and a multi-plane map of the board and its firmware.** The owner was interviewed on 2026-12-04. Two Claude Fable agents then worked from the same brief in parallel, one scoping the stretch and one designing the map, and the owner's session merged their work into the proposal. **Every answer below is the owner's, 2026-12-04.** The two files are the agents' work. **The owner accepted every recommendation in the proposal on 2026-12-05** and asked for a prototype of the map on a real client atlas, built at once rather than filed as issues.

Builds on [notes/atlas/](../atlas/README.md) (the planes, 2026-11-15) and [notes/goals/](../goals/README.md) (the vision and the phases, 2026-11-16). **The owner confirmed on 2026-12-04 that the goals notes still hold.**

## Files

| File | Subtopic |
|---|---|
| [01-scope.md](01-scope.md) | Where the atlas stands against the code, what stops LLM agents using and trusting it, the planes proposal adapted, 32 units, 5 debt items, 8 bench checks, exit criteria, the bench boards' documents |
| [02-map.md](02-map.md) | What the Atlas tab draws today and where it breaks down, twelve map concepts, three in depth, groups and features with their provenance, what the backend must produce, a staged path |

## The owner's answers

| Topic | Answer |
|---|---|
| What "the next phase" means | **The next stretch of Build, about 4–6 weeks of fleet work** |
| Coverage | **The product repos only**: core, api, study-designer, dev-bench, outpost, topology, smp, ui, umbrella, atlas. The owner's own tooling (desk, chat, promptu, the fleet) is out |
| The outcome | **The atlas reworked into planes** (goal 7). Not picked: a HIL test with a verdict, a signed verifiable report, the trace on one timeline with a second stream |
| Success | **LLM agents use the atlas in daily work** (drivers, devicetree) and trust its answers, **and a map of the whole system** (below) |
| Second product | **The bench's own boards.** Their documents are public |
| Bench time | **1–2 days a week, atlas bench work only** |
| `embarch-desk` | **No desk work this stretch.** The design plane reads documents in the sources folder only |
| Debt | **A small parallel track**: the 3–5 items that slow Build the most |
| Output | A proposal on a branch, struck ✓/✕ by the owner; the survivors become Linear Backlog issues |
| The map's form | **Written concepts**, no prototype code, grounded in a real atlas read locally |

## The owner on the map

Verbatim, 2026-12-04:

> I also want a super atlas UI continuing what I started where you could understand the whole system at a glance and understand what each piece is for. the schematics plane would look but spread in area. We need Fable to come up with a innovative, very ergonomic multi-plane firmware map with the first botton layer being schematics. One example I have is that an OPA circuitry would stay togethere but this group of circuitry would go under the charger feature for example and let's say the plane above is feature. Worth spending a lot of ressources on design, it's exploratory but I see a lot of value for this.

"What I started" is `embarch-ui`'s Atlas tab ([decisions 52–54](../../embarch-ui/decisions/atlas-tab.md)).

## What stays outside this repo

Both agents read two built atlases of client products. Names, nets, part references and every figure tied to one product stay outside every repo. These files carry anonymous counts only ("the large atlas"), and every worked example in them is invented.

## Vocabulary

- **Source plane**: one of the planes proposal's seven sources of truth, each with its own version key. Not a picture.
- **Map plane**: one layer of the map: schematic, feature, binding, code, product. Whether "plane" stays the word for both is a question in the proposal.
- **Circuit group**: parts on one board that do one job together and are drawn together, for example an op-amp front end.
- **Feature**: something the product does, in the engineer's words, for example "charging".
- **Bypass**: an agent reading a PDF, a netlist or `.config` by hand when the atlas has a lookup for it.
