# embarch-atlas: open

**Status:** active, 2026-12-14.

Unresolved only. Current truth: [design.md](design.md), the index, and its [rule check](design/rule-check.md), [hardware configurations](design/hardware-configs.md) and [firmware planes](design/firmware-planes.md). The atlas's earlier open items still sit inline in design.md's sections, marked **Left open**.

- **Two rules are measured; the rest run at their designed severity.** The first severity gate judged 22 rules on two private atlases and only `diode-or-leakage` and `driver-bench-only` reached five judged findings; every other rule is marked `unmeasured` in the catalogue and the panel. **Trigger:** a third atlas, or the bench-board atlases, giving a rule five judged findings.

- **No rework's fix has been checked on a board in hand.** `fixed` is computed from the schematic and the operations the engineer confirmed; nothing measures a reworked board. **Trigger:** the bench day that declares a dev kit's jumpers as a unit's configuration (B4 in [the stretch proposal](../embarch-atlas-stretch-proposal.md)).

- **LLM agents do not call the organizer's lookups.** `near`, `product` and `chain` went uncalled in all 368 runs that offered them, the 20 whose system prompt named them included, so what the neighbour table gives an agent is unmeasured. **Trigger:** an eval run in which an agent calls them.

- **Work in flight does not reach two readers.** An activity claim a build lacks (`flow.json` `absent_claims`) does not say "in flight on `<ref>`" when a branch adds it, and `status` has no line for a stale `flight.json`; every other reader rebuilds a stale one before it prints ([design/work-in-flight.md](design/work-in-flight.md)). **Trigger:** the first session that needs either.

- **No real atlas has a placement file.** The board side is tested on fixtures only: neither private atlas has a pick-and-place export on disk, so every card there says "not known" ([design/card.md](design/card.md)). **Trigger:** a board's centroid export in the project's sources folder and `placement` on its `[[boards]]` entry.

- **The locked platform's later gaps, and a preview not yet run on a real build**: blobs and ignored files outside the tree hash, a store that only grows, a ledger a re-clone loses, a preview's join and `diff --isolate` exercised on a stub build only; both items, verbatim, are in [open/platform.md](open/platform.md).

- **The live graph against its definition of done**: the hook rules not installed and the two-week measure not started, six wrong answers under a trusted label, an empty `find_fact` that names nothing, Sonnet below Opus without the atlas on single-hop questions; in [open/live-graph.md](open/live-graph.md). Its limits and the tool cut not yet made: [open/live-graph-limits.md](open/live-graph-limits.md).

- **Over MCP, only `connected` answers for a configuration other than the primary.** Every other tool reads the primary's view; another configuration's answer needs `q --config` on the CLI. **Trigger:** the first session that needs one over MCP.

- **The geometric cross-check does not follow a bus, and two channel suffixes are unmeasured.** A bus member net whose pins meet only through the bus wire reads `disagree` (23 such on the one real multi-channel board), and only Altium's `.<index>` channel suffix has been seen; `_<index>` and the room name are accepted untested ([design/library-and-cad.md](design/library-and-cad.md#reading-an-altium-smart-pdf-buses-repeated-channels-ball-names)). **Trigger:** a geometry fix for buses, or an export with another suffix.
