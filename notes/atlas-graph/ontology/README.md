# Ontology

## Approach

The atlas names every thing it knows with one address scheme, `kind:id`, and every relation between two things with one predicate from a fixed list. The classes and predicates are written once, as data (`src/embarch_atlas/data/ontology.toml`, validated by `schemas/ontology.schema.json`), and the rest reads that file: the claims index refuses a claim outside its predicate's domain or range, the walks are named there, the `ontology` lookup prints it with this atlas's counts, and the map's drawing kinds are a styling of it.

The predicates were not designed top-down. They were counted from the hop chains of real hardware questions: 26 predicates covered almost every relation use. Three predicates proposed earlier (`serves`, `fixed-by`, `violates`) were never needed and are left out.

## Current state (built)

- **27 classes** in five planes: schematic (part, net, part pin, circuit group), binding (MCU pin, peripheral instance, devicetree node, devicetree property, configuration symbol, platform module), code (module, activity, thread, state machine, state, kernel object, API), product (feature, requirement, interface item, mode, outside entity), knowledge (document record, register, part type, source file, bench observation). No claim uses the source file or bench observation classes yet.
- **30 predicates in five families** (the thirtieth, `selects`, ties a strap pin to the datasheet row its board wiring selects), each with domain, range, inverse, read or derived, and the count of real uses it was built from:
  - structure: has-pin, on-net, contains, mates, on-bus;
  - circuit: connects, pulls, switches, level-shifts, decouples, regulates, powers, enables, drives, interrupts;
  - binding: configures, uses-pin, binds, requires, times, represents, instance-of;
  - code: calls, reads, writes, implements;
  - knowledge: documents, selects, limits, is-a.
- Five predicates have no writer yet: pulls, level-shifts, times, implements and writes.
- The map's 11 drawing kinds each map to a predicate, so every drawn edge is a claim. `graph.json` now carries each edge's predicate and claim id, the predicates with their families, and a drawing style per predicate, and the Atlas tab styles edges from it.
- `ontology` lookup: classes, predicates with counts, walks, and the coverage boundary (which predicates this atlas populates, from which sources).

Design: [embarch-atlas/design.md](../../../history/archive/atlas/design.md), the live graph section.

## Next steps

1. Measure the correction rate: of the claims an engineer looked at, how many were changed, per predicate.
2. Populate the predicates no writer emits yet (pulls, level-shifts, times, implements, writes) from the records that would carry them.
