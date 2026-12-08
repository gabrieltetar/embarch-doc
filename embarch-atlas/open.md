# embarch-atlas: open

**Status:** active, 2026-12-07.

Unresolved only. Current truth: [design.md](design.md), the index, and its [rule check](design/rule-check.md), [hardware configurations](design/hardware-configs.md) and [firmware planes](design/firmware-planes.md). The atlas's earlier open items still sit inline in design.md's sections, marked **Left open**.

- **Two rules are measured; the rest run at their designed severity.** The first severity gate judged 22 rules on two private atlases and only `diode-or-leakage` and `driver-bench-only` reached five judged findings; every other rule is marked `unmeasured` in the catalogue and the panel. **Trigger:** a third atlas, or the bench-board atlases, giving a rule five judged findings.

- **No rework's fix has been checked on a board in hand.** `fixed` is computed from the schematic and the operations the engineer confirmed; nothing measures a reworked board. **Trigger:** the bench day that declares a dev kit's jumpers as a unit's configuration (B4 in [the stretch proposal](../embarch-atlas-stretch-proposal.md)).

- **Over MCP, only `connected` answers for a configuration other than the primary.** Every other tool reads the primary's view; another configuration's answer needs `q --config` on the CLI. **Trigger:** the first session that needs one over MCP.
