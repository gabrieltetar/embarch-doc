# Logic

## Approach

Three strata, all writing claims into one index beside the stores. Extraction reads the stores (netlists, the devicetree, the configuration, document records, the map's edges) into claims, each with its source: a file and line, a document page, the netlist and its PDF hash. Derivation computes relations no source states ("this regulator powers that part", "this pin can interrupt") and stores them with the claims they rest on. Rules check the result. A derived claim is as trustworthy as its weakest premise and as fresh as its stalest one.

The stores stay the truth. The index (`graph.db`, with a deterministic `claims.jsonl` export) is rebuilt from them at any time: delete it and the rebuild is byte-identical.

## Current state (built)

- Extraction and the index: `claims.py`. Every claim is checked against the ontology's domain and range; one that fails becomes a gap line, never a claim.
- Derivation: `derive.py` stores regulates, switches, powers (across board connectors), enables, drives, decouples, interrupts (only where the port can raise an edge interrupt), instance-of, is-a and represents, each with its premises.
- Freshness through premises: a derived claim goes stale when any premise's source file changes.
- A strap pin is resolved to what sets its level (ground, a rail, a single-direction pull, across board connectors) and the datasheet row it selects becomes a derived `selects` claim, with the pin, the net, the resistor and the rail as premises.
- Rules: the registry and its Python rules are unchanged; they still read the stores. A rule goes stale by what it reads: when the working tree edits an input kind a rule needs (devicetree, configuration, code), its violations read "not checked: edited, not built", and "stale" when the violation names the edited property.
- The bounds table: every (devicetree property, datasheet record, comparison) pair the limit rule used is written as a table, and each compared pair is a `limits` claim whose premises are the property's value and the record. A limit verdict goes stale with its own property and nothing else; judging the table against a devicetree gives the same verdicts as the rule.
- `check`: lists the rules an edit leaves unchecked, the stale limit verdicts and, when a bench build of the working tree is loaded, re-runs the limit rules from the bounds table against it and says what would open, close or move. The report lives with the build; the pinned ledger is not touched.
- The code plane: what each compiled firmware unit reads (configuration symbols, devicetree labels) and the device APIs it calls, as claims sourced from the unit. An edit anywhere in a unit stales that unit's claims and no other's.

Design: [embarch-atlas/design.md](../../../history/archive/atlas/design.md), the live graph section.

## Next steps

1. Let the bounds table take engineer-declared rows across parts (a charger's voltage against the cell's limit), so the cross-part limit rules read it too.
2. Re-run the devicetree-only rules, not only the limit rules, on a loaded bench build.
3. A full declarative rule language stays out until the rule set needs it: the claims are the facts such a core would read.
