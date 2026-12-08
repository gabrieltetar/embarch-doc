# embarch-atlas: design, the rule check

**Status:** active, 2026-12-07. Split from [design.md](../design.md), which stays the index. The detail of every section is in the `embarch-atlas` repo's `DESIGN.md`, "The rule check and hardware configurations: the contract"; the configurations a violation is judged in: [hardware-configs.md](hardware-configs.md); the human surface: [the Atlas tab](../../embarch-ui/spec/atlas.md); unresolved: [open.md](../open.md). Every example is the invented PL-1 fixture (`tests/pl1_hardware.py`).

**The owner's ask** (2026-12-06): the atlas should work "Like a DRC check in Altium", and "For the firmware going back should warn some features do not have a code feature". **One violation ledger over the atlas's detectors, judged per hardware configuration.** A violation is two cited sources that disagree, or an absence with its search; never a measurement of the board.

## Rules and the ledger

**A rule** is one row of the registry, `rules.py`: built (the detectors the atlas already ran, and the new ones below) or proposed. A row holds its class (one of eight: `electrical`, `supply`, `datasheet`, `dt-vs-hardware`, `firmware-coverage`, `firmware-vs-hardware`, `documentation`, `map`), its passing condition, `needs` (what it reads: netlist, BOM, records, devicetree, Kconfig, ELF, flow, chain, features, story, requirements, issues), its severity, the subject kinds, whether it reads the netlist or BOM (then it is judged per configuration), whether it can be waived, and whether the severity gate has measured it. On 2026-12-07 it holds 102 built rules and 30 proposed. A detector may emit only a registered id; `version()` hashes the table into every cache key. `embarch-atlas rules [<id>] [--class C] [--json]` prints the catalogue with the translation checks of `doc check` and what the atlas cannot check (silkscreen, footprints and mechanical fit, test-point access, thermal behaviour, assembly).

**The ledger**, `atlases/<id>/violations.json`, is written by `join` after the graph: every candidate of the mismatch report, every organizer check, the second look's problems and one `doc-check-failing` row per document whose records fail their translation checks. A violation is `{id, rule, cls, variant, severity, state, key, subject[], entity, marks[], reads[], values{}, summary, evidence[], settle, …}`, severity one of `error`, `warning`, `info`. **The key is `rule|variant|sorted subject`**, the subject the smallest set of addresses that names the fault (parts and pins; a net only by a declared name), so a computed value, an auto-named net or a renamed feature never moves a key; `marks[]` is what the map draws and is never in the key. `evaluated` lists the subjects each rule judged, passed or not. **A rule that could not run is a `not_run[]` row, never a pass**, and clean is not a state: it is a rule's passed count.

*Rejected* (the design's shapes): a declarative rule language, as Altium's rules are (the misses need computed comparisons no predicate expresses, and a predicate an LLM agent writes in a project file is an unreviewed check; its useful half, severity and scope per project, is `[rules]`); every finding as a question (a round holds seven, and a violation reports two sources that disagree, not a fact the documents lack); a lint-format export in place of the panel (no map focus, no waiver that lapses); two engines by phase (two reports and two waiver stores for one product).

## States, and fixed

`open`; `waived`; `lapsed` (the waiver no longer matches: counted at full severity); `fixed`; `would-fix` (a proposed rework previewed: still counted); `not-evaluated` (raised on the base, and the rule could not evaluate the subject here: counted at the base's severity); `excepted` and `exception-lapsed` (a declared exception, stored with what it covered).

**Fixed** is the owner's (2026-12-07): "What about a 'fixed' status. The Atlas should differentiate a system that worked from the start and one that got work done". A key raised on a configuration's base (the same revisions and variant, no rework) is `fixed` in that configuration only when a confirmed rework is on and the subject was evaluated and passed there; otherwise it is `not-evaluated`. It is distinct from clean, open and waived, counted under its own heading on every report (`counts.fixed`, `drc`'s fold FIXED BY REWORK, "the board as fabricated has these; the next layout must take the fix in"), marked on the map (the `fixed` lens, a footprint's badge) and never hidden. `fixed_by[]` names the rework: the single switch whose configuration without it raises the key again, else every rework on whose touched parts and nets meet the row. **A draft rework fixes nothing.** `fixed_kind` is `build-dependency` when the rule reads the devicetree, Kconfig, the image or the flow file (`drc`: "this build needs rework R: on a board without it, …"), else `hardware-fault`; it is decided per rule from its `needs`, as built. A key raised in a configuration and not on its base carries `introduced_by`; a live row carries `fix`, the confirmed reworks that are off and whose switch on makes it pass.

## The new rules

Each computes from records the atlas already holds; an input that does not resolve is a `not_run` row. A pin judged by its schematic name because the part has no document (`basis: pin-name`) is one level lower.

| Module | Rules |
|---|---|
| `eerules.py`, on the schematic alone, so on an atlas with no build | `bom-part-mismatch`, `supply-pin-unpowered`, `supply-pin-no-decoupling`, `power-input-through-resistor`, `input-undriven`, `diode-or-leakage`, `net-not-crossing-mate`; every other netlist issue line a `netlist-issue` at info |
| `eecompute.py`, computed comparisons | `regulator-setpoint-vs-claim` (the divider solved over the reference's range and the resistors' tolerances), `supply-rail-vs-part-range`, `battery-chain`, `event-output-unrouted`, `event-pin-cannot-interrupt`, `driver-variant-vs-fitted-part` (its compatible clause only), `board-file-cites-stale`, `stale-driver-in-repo`, `requirement-limit-vs-part-range`, `requirement-action-no-part`, `part-without-part-number` |
| `eecone.py`, the supply tree and the enable cone | `bus-no-onboard-source`; `enable-path-power-domain` a (error: a path from an off-product connector or a button crosses a logic part the regulator's own rail powers) and b (warning, worded as a question: power-off cannot hold while the input is present) |
| `eetime.py`, `eenote.py` | `rc-time-vs-requirement` (an RC window against a duration requirement tied by the group, never by name); `schematic-note-vs-fitted` (a note naming a resistor's value, or an LED's current sum paired by position with its series resistors) |
| `fwcover.py`, firmware coverage | `feature-no-code`, `driver-self-only` (info), `requirement-no-activity` (info), `safety-function-not-in-product`; `driver-bench-only` moves one level for a core or safety feature's driver |
| `hwissues.py`, recorded issues | `issue-not-caught` |
| `violation.py`, across configurations | `rework-does-not-resolve` (a reworked issue still raised), `overlay-conflict`, `overlay-not-applied` |

**Firmware coverage answers "For the firmware going back should warn some features do not have a code feature".** `feature-no-code`: a product feature that homes a circuit group and whose linked modules have no `product` reach in `flow.json`. A `warning` for a `core` or `safety` feature in every build kind and an `error` in a production build, outside the severity gate; `info` otherwise, and at most `info` when a module's reach is `possible` or `start-not-traced`. Its exceptions are `dormant`, `elsewhere` (`declare-feature --elsewhere WHAT --basis`) and `bench-only` (`declare-feature --bench-only --basis`, which never folds a core finding in a production build), each stored with what it covered; a change reads `exception-lapsed`. No `flow.json`, not run.

**Recorded issues** (`boards/hw_issues.json`): what an engineer wrote down, drafted by an LLM agent from an exported issue into an answer file, `issues ingest <file>` (refusing a subject the netlist lacks), `issues list`; the atlas calls no tracker. An issue is `caught` when a violation's subject meets its own, `not-electrical` for a mechanical, silkscreen, layout or process kind, and otherwise an `issue-not-caught` row at info, "found by an engineer, not by the atlas": the rule check's standing measure.

**The catch rate** [measured 2026-12-07]: on the two golden sets from real EE reviews the rule check raises **6 of 6** and **15 of 21** (6 and 11 at warning or above), from 1 of 6 and 1 of 21 before it. The second set's misses: an actuator clamp (needs constants read from the build), a reset RC fed from a node that is not a rail, and four findings of low confidence.

## Configuration, the severity gate, waivers

**`[rules]` in `atlas.toml`**: `fail_on` (`error`, the default, `warning`, `never`: `drc`'s exit code), `hide_classes` (default `["map"]`), `[rules.severity]` (one rule everywhere, `off` included), `[[rules.scope]]` (`rule`, `where` one address, `severity`, a required `reason`), `[rules.params."<rule>"]`. A malformed entry is refused with its line, written as a `not_run` row and applied nowhere. **An `off` rule still runs**: its rows are not kept, and their count is printed as hidden by `atlas.toml`. `[[targets]] kind` is the build kind, `bring-up` (the default) or `production`.

**The severity gate.** No default severity rises outside it. A rule's findings on real atlases are judged real, exception, wrong or unsure in a local verdict file the owner can strike, and the registry records the outcome: a rule with five or more judged findings is `measured`, and one under 8 real in 10 drops to `info` (the owner's gate answer). A rule with fewer stays at its designed severity, marked `unmeasured` in the catalogue and the panel. Lowering is never gated. The first gate [measured 2026-12-07], on two private atlases: 22 rules, 47 findings, 37 judged, none wrong; `diode-or-leakage` and `driver-bench-only` measured, the rest unmeasured, none dropped.

**Waivers** (`waivers.py`, `waivers.json` at the atlas root, per product). `waive <rule> <entity> --reason TEXT [--basis TEXT] [--when-requires RW..] [--when-revision REV..] [--when-variant VAR..]`; `--list [--lapsed] [--unused]`, `--drop ID`, `--renew ID --reason`, `--prune` (drops every waiver no computed configuration raises). Refused: a rule that cannot be waived (`second-look`, `doc-check-failing`, `periph-change-decided`), no reason, no such violation, a second waiver for one key, and **through MCP a waiver with no basis: an LLM agent relays the engineer's words, never decides** (the owner's gate answer). A waiver records the severity and build kind it was given at and a fingerprint of what it covered: each subject part (part number, value, fit, pin-to-net map), every net one hop away, a module's reach, a feature's links, and the violation's `values` (the numbers its rule read), never its wording. It **lapses**, counted at full severity with the fields that changed, when what it covered changes, when the violation rises above the severity it was waived at, or when a bring-up waiver meets a production build. An error can be waived (the owner's gate answer), under the same lapses.

## The report

`embarch-atlas drc [V<n>|key] [--atlas A] [--rule R] [--class C] [--severity S] [--entity ADDR] [--new --base B] [--waived] [--fixed] [--all] [--json] [--fail-on error|warning|never]` reads `violations.json` and runs nothing. Its first line names the build, the hardware configuration and the build kind, and any newer revision, the configuration the firmware was built for and the configurations past the cap; the second says a violation is not a measurement. Then the counts, errors, warnings ordered by the feature's tier, `info` as counts per rule, more than ten rows of one rule collapsed to one line, then the folds (fixed by rework, waived, excepted, not evaluated) and not run. Exit 0 clean at `fail_on`, 1 violations at or above it, 2 refused. The MCP lookups `violations` and `rule` read the same rows; `why` ends with the violations naming its entity; `MAP.md` has a short Rule check section. Against a base atlas, `changes.json` gains `violations[]`, each key new, cleared, or with its state, severity or values moved. Not built: `mismatches.json`, `checks.md` and `organize.json` rendered from the ledger; they keep their own words.

## The tab's data

Every join writes `graph.json` at schema 4 (`graph4.py`), adding, all optional: `build_kind`; `violations` (the panel: counts, the configuration judged, rows grouped by severity then rule, the folds, each row's `focus` resolved to something the map draws); `rules[]`; a footprint's `viol`; the lenses `violations`, `firmware-coverage` and `fixed` (off by default) and `reworks` (on when a rework is on); and in an atlas with configurations `hardware` (the configuration bar's every menu, switch and command) and `map.marks[]`, one per operation of every rework of the drawn revision. The map builder's planned fields join this same schema 4 additively, each top-level one with its own `graphpatch.SECTION_KIND` entry.

## The files

| File | Scope, owner | Written by |
|---|---|---|
| `boards/hw_issues.json` | product, engineer | `issues ingest` |
| `waivers.json` | product, engineer | `waive`, MCP `waive` |
| `atlases/<id>/violations.json` | one build, the primary configuration | `join` |
| `atlases/<id>/config/<key12>/violations.json` | one build, another configuration | `join`, `config build` |

`atlas.toml` gains `[rules]` and `[[targets]] kind`.

## Not built

A waiver's declared `reads[]`; the constants clause of `driver-variant-vs-fitted-part` and `actuator-clamp-vs-range`; per-feature values for the firmware-coverage lens; the ledger as the source of `mismatches.json`, `checks.md` and `organize.json`. Proposed rules are listed by `embarch-atlas rules`.
