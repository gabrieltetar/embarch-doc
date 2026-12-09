# embarch-atlas: open

**Status:** active, 2026-12-07.

Unresolved only. Current truth: [design.md](design.md), the index, and its [rule check](design/rule-check.md), [hardware configurations](design/hardware-configs.md) and [firmware planes](design/firmware-planes.md). The atlas's earlier open items still sit inline in design.md's sections, marked **Left open**.

- **Two rules are measured; the rest run at their designed severity.** The first severity gate judged 22 rules on two private atlases and only `diode-or-leakage` and `driver-bench-only` reached five judged findings; every other rule is marked `unmeasured` in the catalogue and the panel. **Trigger:** a third atlas, or the bench-board atlases, giving a rule five judged findings.

- **No rework's fix has been checked on a board in hand.** `fixed` is computed from the schematic and the operations the engineer confirmed; nothing measures a reworked board. **Trigger:** the bench day that declares a dev kit's jumpers as a unit's configuration (B4 in [the stretch proposal](../embarch-atlas-stretch-proposal.md)).

- **A rerun of the agent eval is pending.** [design/agent-eval.md](design/agent-eval.md) holds the first run's numbers, on one private atlas. **Trigger:** the rerun's public report.

- **LLM agents do not call the organizer's lookups.** `near`, `product` and `chain` went uncalled in all 368 runs that offered them, the 20 whose system prompt named them included, so what the neighbour table gives an agent is unmeasured. **Trigger:** an eval run in which an agent calls them.

- **Work in flight does not reach two readers.** An activity claim a build lacks (`flow.json` `absent_claims`) does not say "in flight on `<ref>`" when a branch adds it, and `status` has no line for a stale `flight.json`; every other reader rebuilds a stale one before it prints ([design/work-in-flight.md](design/work-in-flight.md)). **Trigger:** the first session that needs either.

- **No real atlas has a placement file.** The board side is tested on fixtures only: neither private atlas has a pick-and-place export on disk, so every card there says "not known" ([design/card.md](design/card.md)). **Trigger:** a board's centroid export in the project's sources folder and `placement` on its `[[boards]]` entry.

- **The locked platform leaves gaps for later** ([design/platform.md](design/platform.md); L1 to L7 in [the review](../notes/zephyr-platform/02-review.md#later)). Blobs `west blobs` fetches, and ignored files in general, sit outside the tree hash and the store: a used one is only counted as `unproven`. The store's fetched objects only grow; `platform gc` removes entries, not objects. An assume-unchanged or skip-worktree bit hides an edit from the fast hash, caught only in a file the build used. An old Zephyr's Python packages, other than its devicetree package, may differ from the workspace's. No tree is shared across products. The platform ledger lives in the git-excluded atlas folder, so a re-clone loses it unless the repo commits the opt-in lock file. **Trigger:** the first build from the store on a real product.

- **A preview's findings from a join, and `diff --isolate`, have not run on a real build.** The tests' stub build has no real `edt.pickle`, so a preview's join is exercised only up to its failure and the fallback to the rule class `platform`. One cross build counts a finding that needs both changes with the platform (`both` is never filled when measured). A preview's overlay goes stale at the next join of its atlas and is made again by hand. **Trigger:** the first preview of a real product's next Zephyr.

- **Over MCP, only `connected` answers for a configuration other than the primary.** Every other tool reads the primary's view; another configuration's answer needs `q --config` on the CLI. **Trigger:** the first session that needs one over MCP.
