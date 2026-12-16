# embarch-atlas: the single source of truth

**Status:** draft, 2026-12-16. The redesign's target: what the atlas is developed toward and every change reviewed against. It says what must hold, never what holds today. Open and frozen until the backend below is built: [UI_design.md](UI_design.md), [BUILD_design.md](BUILD_design.md), [UPDATE_design.md](UPDATE_design.md). A statement changes only by the owner's call.

**The owner's words** (2026-12-16): "I think the atlas grew a lot and start mixing different ideas. I want to create a document called single source of truth of the atlas. This document will contain statement and gates we have to dev towards/review for."

## 1. Logic: what the atlas is and holds

**A read-only hardware knowledge base for an LLM agent, one per firmware project**: the boards per document version, and the firmware plane of any commit or working tree built on request, without an LLM, and kept. It answers hardware questions with cited facts, never fetches a document and never writes in the engineer's repositories.

**Six planes:**

- **Silicon**: one chip model per MCU part (peripheral instances, registers, pins and the functions each can carry, clock gates, interrupt lines) from the vendor's SVD, the datasheet and a small per-family table. One target, one MCU.
- **Board**: parts, pins, nets, board-to-board connectors and circuit groups, from the schematic and BOM, per hardware configuration (revision, rework, variant).
- **Binding**: chip use, what one image makes of the chip on its exactly named platform, each line citing the devicetree property, macro, init code or configuration file that set it. Zephyr, the nRF5 SDK and STM32Cube are three bindings onto one chip model, so a pin, clock or interrupt question has one answer whatever the firmware.
- **Code**: what the image's code reads, writes and calls.
- **Product**: features, requirements, interface items and modes.
- **Knowledge**: document records (limits, timings, pins, registers, straps, quirks), each citing a page.

**Records in their stores are the truth**; everything else is an index rebuilt from them, byte-identical. Every relation is a claim in one vocabulary (§2), with its sources, provenance, and the firmware state, image and configuration it holds for. A derived claim stores its premises and is as trusted as the weakest, as fresh as the stalest. Rules read claims (§3).

- **Provenance, weakest first**: LLM draft (`proposed`), `llm-verified` (a second look passed it), `deterministic`, engineer-confirmed or -declared. An answer carries the weakest label it uses; a fact the agent did not look up makes it `llm-unverified`, naming what was not checked. No rule asserts from a `proposed` fact.
- **The LLM never runs inside the atlas.** A session drafts into a worklist with a cite per claim; an uncited claim is refused; the engineer confirms. A missing input is a gap or a question, never a guess.
- **Every fact knows its source's version**, so an answer says per fact whether the working tree still agrees ([UPDATE_design.md](UPDATE_design.md)).
- **The correction rate per predicate is measured**: every engineer correction is logged against its claims.
- **Not the atlas's**: measuring a board (a bench observation enters only citing its signed report), drawing.

## 2. Ontology: traversal and multi-hop

**One address scheme, `kind:id`, and one vocabulary of predicates, as data**, each with a domain, a range and an inverse; a claim outside them is refused and logged. The vocabulary is counted from real questions' hop chains, never designed top-down, and every predicate has a writer. An ambiguous peripheral instance is answered "one of" with the candidates; a register's address names its instance.

**A walk is a named path over predicates, named after the question it answers** (which rail powers this part, can this pin interrupt, what does this change impact). The walks are the patterns real questions fall into and grow only with them. **Walks run in code, not in the agent's context**: a covered multi-hop question takes at most two calls.

- **The walk comes to the agent**: every lookup that returns a hardware fact prints its walk under the answer, and `about <any name>` prints a thing's relations and default walk.
- **Three end states**: answered; in part, naming the failed hop; not covered, with the reason. Each miss is logged; a recurring gap becomes a use case.
- **One footer on every answer**: addresses cited, weakest provenance, each fact's freshness, configuration, firmware state and image, the next call.
- **An answer prints what the question needs** and pages the rest.

## 3. Mismatch: design, schematic and firmware

**A mismatch is two cited sources that disagree, or an absence with its search; never a measurement.** The three sides are compared pairwise, against datasheets and standards as reference:

| Pair | For example |
|---|---|
| design and schematic | a requirement's range against the fitted part's |
| schematic and firmware | the binding's pins, buses and interrupts against the netlist |
| design and firmware | a configured value against a standard; a feature with no code |
| a side and its reference | a value against the part's limits; a driver constant against the register map |

- **Every rule names its pair and is deterministic**: no LLM in a rule.
- **One ledger**, keyed by rule, configuration and the fewest addresses naming the fault, so a rename never moves a key.
- **A rule that could not run is listed as not run**, never a pass.
- **Judged per hardware configuration**; a fault a confirmed rework resolves reads `fixed`, never silenced.
- **A rule earns its severity**: above `info` only once at least 8 in 10 of its judged findings are real.
- **A waiver** relays the engineer's reason (an agent never decides one), fingerprints what it covered and lapses when that changes.
- **A finding goes stale with its own premises**, and runs on every binding.

## 4. Tools: the surface and the adjacent calls

**One MCP server, read-only**, its lookups named after the things engineers ask about; the only writes are an engineer's answers relayed with their basis.

**Adjacent calls a hook blocks**, denied once with the exact lookup to make (repeated, the call passes and is logged):

- reading a schematic or datasheet PDF the atlas holds;
- reading or searching the built image's binding sources (devicetree, Kconfig, `.ioc`, init code) for a fact the atlas holds fresh;
- reading the atlas's own build outputs (compiled devicetree, `.config`, `compile_commands.json`, ELF), by hand or script;
- fetching from the web a document the atlas holds;
- building or flashing the product's firmware outside EmbArch's build tool.

**Never blocked**: a file the session edited; anything outside the boundary (code behaviour, bench state); a read after a lookup that ended in part or not covered; host-side test runs.

**Weight**: the always-loaded surface (tool definitions, server instructions, the map given to the agent) is re-read every turn, so it has a token budget, open until the backend settles, and a tool stays on it only by measured calls. Whether the worker or a cheaper model reads the atlas's output is open, judged on dollars per correct answer.

## 5. Definition of done

**Every change is reviewed for these gates, and 1.0 passes them** on every binding (Zephyr, nRF5 SDK, STM32Cube), by the agent eval on the private samples: fresh sessions with and without the atlas, Sonnet and Opus, two repeats, list prices.

| # | Gate | Bar |
|---|---|---|
| D1 | Total tokens per question, against no atlas | Lower, both models |
| D2 | Cost per question, against no atlas | At least 30 % lower, both models |
| D3 | Accuracy, against no atlas | No lower, both models |
| D4 | Accuracy inside the boundary | Each model with the atlas at least Opus without |
| D5 | Multi-hop | Sonnet with the atlas beats Opus without, through the walks |
| D6 | Wrong answers under a trusted label | None |
| D7 | Every answer | Cites addresses, provenance, freshness |
| D8 | A question outside the boundary | Said so; the miss logged |
| D9 | Blocked calls in two weeks of real use | None repeated by hand |
| D10 | An uncommitted edit | Answered after the next build; stale, naming the file, before |
| D11 | Mismatch catch rate, per pair | Open, set before the first gate run |
| D12 | Building and updating an atlas | Tokens and dollars reported; not gated while frozen |

## 6. Transition

**Freeze, then migrate by statement** (owner, 2026-12-16), tracked in EMB-694.

- `embarch-atlas` `main` takes fixes only.
- Every part of today's atlas gets a row (keep, change, cut, new) tied to a statement; each change is a unit behind the eval, no gate below the frozen atlas's last measure.
- The backend (§1 to §4) first; the tab, the build and the update are designed against it after.
- An atlas the frozen code built answers until the new code rebuilds it.
- A section of [design.md](design.md) and its siblings is deleted when its row closes.
