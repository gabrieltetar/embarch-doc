# Use cases

## What the folder holds

One file per real hardware question: the question in general form, who asked, the hops it crossed, the relation on each hop, what answered it, whether the atlas held it, and whether it can be derived mechanically from stored records. Real cases stay local, outside every repository. This folder holds the method, the twelve patterns, and invented cases in the same format.

## How it is used

1. As the vocabulary's source: the predicates were counted from the cases' hops.
2. As a test bed: derivable cases are replayed against an atlas, each narrowed to one answer a deterministic grader checks, with the golden computed from the records. The live-graph gate replays 14 of them.
3. As the gap loop's memory: a gap that recurs becomes a case; a case that fails becomes work.
4. As a replay set: a case whose front matter names its walk, its start and the addresses the answer must hold (`walk:`, `start:`, `expect:`) is replayed by `cases <folder>`, which says which cases now answer.

## The twelve patterns, most frequent first

Part spec lookup, register lookup and decode, firmware configuration value, configured value against the fitted part's limits, signal trace, power path, root cause on the bench, pin capability, init order, part identity, requirement to code, impact.

## An invented case, in the format

- **Question:** which MCU pin receives the head board's ambient-light interrupt, and can it raise an edge interrupt?
- **Hops:** `hw:head:U1 -has-pin-> pad INT -on-net-> net:head:ALS_INT_N -mates-> net:main:ALS_INT_N -on-net-> pin:P1.02 -pin-used-by-> dt:als#int-gpios`, and the port's interrupt capability.
- **Derivable:** yes, through the `interrupt` walk.
