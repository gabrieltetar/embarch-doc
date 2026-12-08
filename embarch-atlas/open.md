# embarch-atlas: open

**Status:** active, 2026-12-07.

Unresolved only. Current truth: [design.md](design.md), the index, and its [rule check](design/rule-check.md) and [hardware configurations](design/hardware-configs.md). The atlas's earlier open items still sit inline in design.md's sections, marked **Left open**.

- **Is a fixed finding's kind decided per rule or per finding?** As built it is per rule: `fixed_kind` is `build-dependency` when the rule's `needs` include the devicetree, Kconfig, the image or the flow file, else `hardware-fault`. So a rule that reads the netlist and the devicetree reads `build-dependency` even where the rework fixed the board alone: `regulator-setpoint-vs-claim`'s `over-max` finding, fixed on a private atlas by a rework of the regulator's feedback network, reads so because the rule also reads the devicetree for its `claim` variant. Per finding, the kind would follow what that finding's own variant read. **The owner's call; not decided.** **Trigger:** his answer.

- **Two rules are measured; the rest run at their designed severity.** The first severity gate judged 22 rules on two private atlases and only `diode-or-leakage` and `driver-bench-only` reached five judged findings; every other rule is marked `unmeasured` in the catalogue and the panel. **Trigger:** a third atlas, or the bench-board atlases, giving a rule five judged findings.

- **No rework's fix has been checked on a board in hand.** `fixed` is computed from the schematic and the operations the engineer confirmed; nothing measures a reworked board. **Trigger:** the bench day that declares a dev kit's jumpers as a unit's configuration (B4 in [the stretch proposal](../embarch-atlas-stretch-proposal.md)).

- **Over MCP, only `connected` answers for a configuration other than the primary.** Every other tool reads the primary's view; another configuration's answer needs `q --config` on the CLI. **Trigger:** the first session that needs one over MCP.
