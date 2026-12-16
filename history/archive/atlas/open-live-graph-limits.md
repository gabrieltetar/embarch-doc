# embarch-atlas: open, the live graph's limits and the tool cut

**Status:** retired, 2026-12-16. Archived during the atlas redesign, for reference: the truth is [spec.md](../../../embarch-atlas/spec.md). Split by mission from [open.md](open.md). Current truth: [claims.md](claims.md), [freshness.md](freshness.md), [steering.md](steering.md); against the definition of done: [live-graph.md](open-live-graph.md).

- **The tool cut is proposed, not made.** The owner's gate answer: add `about` and `trace` and decide the cut after the gate. The proposal maps the 57 tools the server registers with Core answering (49 and the eight live ones): 22 kept as the agent's core, 8 folded into another, 5 aliases, 22 kept for questions the eval does not ask, from the calls of 284 new-atlas runs, 284 runs of today's atlas and 696 single-hop runs. `near`, `chain` and `product` had no call in any of them. An alias would answer byte for byte as the old name, with a test each; a fold would answer one release with a line naming its replacement. **Trigger:** the owner's decision, with the two-week log's tool counts.

- **The hand-build rule reaches further and less far than its target.** It denies `west build` or `west flash` for every board but the host ones, not the product's target alone, and it misses a command wrapped in `bash -c "..."` ([steering.md](steering.md)). **Trigger:** the first hand build the two-week log shows it missed or wrongly denied.

- **The code plane's claims are read by regular expression** ([firmware-planes.md](firmware-planes.md)): only names written out in a unit count, and a header edit stales no unit's claims. **Trigger:** a `code` answer that misses a reference a compiler sees.

- **The tab's walks are the browser's old ones, ported**, not the twelve named walks the lookups print ([embarch-ui decision 139](../../../embarch-ui/decisions/atlas-walks.md)); `near.json` is still the map's neighbour table. **Trigger:** an engineer asking the tab what a lookup's walk answers.

- **Two measures were not run**: the edited-tree set with no bench build loaded, where the edited facts read stale (unit tests cover it), and the tab's new walks by an engineer (driven in a browser only). **Trigger:** the next eval run; the first engineer at the tab.
