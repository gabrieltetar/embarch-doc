# Traversal

## Design

A walk is a named path over predicates, named after the question it answers: `power` (which rail feeds this part, what regulates and enables it), `probe`, `signal`, `interrupt`, `limit`, `register`, `config`, `init`, `identity`, `code`, `impact`, `cause` (bench candidates, never a verdict). The twelve names are the twelve kinds of hardware question measured in real sessions.

**The walk comes to the agent.** Measured over a thousand evaluation runs and a month of real sessions, generic graph tools (move to a neighbour, shortest path) were called zero times, while lookups named after a thing (a part, a net, a fact) were called hundreds of times. So:

- every lookup that returns a hardware fact prints the relevant walk on its last page, below its own answer, which is unchanged above it: `card`, `pin_trace`, `net_trace`, `dt_node`, `config`, `parts`, `net_find`, `part_card`, and `find_fact` for the part of each hit;
- `about <thing>` resolves any name and prints its relations both ways, its default walk and the walks that start there;
- `trace <thing> <walk>` runs one walk.
- The `identity` walk prints a strap's resolution first: which net the strap pin is on, what pulls it, through which resistor, the value that selects and whether the devicetree's bus address agrees. A regulator or switch walks to the parts its rail powers, and its `init` walk adds each load's power-up timing.
- Every lookup ends in one of three states: answered; answered in part, naming the hop a walk could not make; not covered, with the reason. Both misses are logged as coverage gaps.
- A walk footer's weakest label counts every fact the walk printed, datasheet facts included.

Every walk ends with the same footer: the atlas, the layer, the claim count, the weakest provenance, how fresh the claims it used are, the addresses it cites and the next call worth making.

## Current state (built)

`walks.py` over the claims index; `about` and `trace` added; no lookup removed or renamed. On the invented test product every question of the multi-hop suite is answered by at most two scripted calls, checked without a model. In the closing measure, 99 % of the correct multi-hop answers cited an address a walk printed.

The Atlas tab no longer walks the graph: `graph.json` carries a walks section the tab lights. Those walks are the tab's six former ones, ported to the backend, not the twelve above.

Design: [embarch-atlas/design.md](../../../history/archive/atlas/design.md), the live graph section.

## Next steps

1. Decide the tool cut from the usage log and the gate's tool-path numbers, keeping every name resolvable. A proposal maps every registered tool to kept, folded or alias.
2. An empty `find_fact` names what its unmatched words resolve to, so an agent that started from the wrong part is pointed at the right one.
3. Draw the named walks on the map, so a selection lights the walk a lookup prints rather than the tab's old chain.
