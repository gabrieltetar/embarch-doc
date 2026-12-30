# embarch-atlas: the single source of truth

**Status:** active, 2026-12-28. The redesign's target: what must hold, never what holds today. Its [build](BUILD_design.md), [update](UPDATE_design.md) and [UI](UI_design.md) designs are active. A statement changes only by the owner's call.

**The owner's words** (2026-12-16): "... This document will contain statement and gates we have to dev towards/review for."

## 1. What the atlas is and holds

**A read-only hardware knowledge base for an LLM agent, one per firmware project**: the boards per document version, and the firmware plane of any commit or working tree, built on request by a build the atlas saw, without an LLM, and kept. It answers hardware questions with cited facts, and never fetches a document or writes in the engineer's repositories, bar its git-excluded folder.

Six planes:

- Silicon: one chip model per MCU part (peripheral instances, registers, pins and their possible functions, clock gates, interrupt lines) from the vendor's SVD, the datasheet and a small per-family table. One target, one MCU.
- Board: parts, pins, nets, board-to-board connectors and circuit groups, from the schematic and BOM, per hardware configuration (revision, rework, variant).
- Binding: chip use, what one image makes of the chip on its exactly named platform, each line citing the devicetree property, macro, init code or configuration file that set it. The four bindings (Zephyr, nRF5 SDK, STM32Cube, bare CMSIS) share one chip model, so a pin, clock or interrupt question has one answer.
- Code: what the image's code reads, writes and calls.
- Product: features, requirements, interface items and modes.
- Knowledge: document records (limits, timings, pins, registers, straps, quirks), each citing a page.

**One fact store per firmware state and target**, on a versioned contract; a store its check refuses is never served. **A covered plane holds its facts**: a source whose records were all dropped fails the check, since an agent reads the gap as "does not exist".

**Records in their stores are the truth**; everything else is an index rebuilt from them, byte-identical. Every relation is a claim (§2) with its sources, provenance, and the firmware state, image and configuration it holds for. A derived claim stores its premises and is as trusted as the weakest, as fresh as the stalest.

- Provenance, weakest first: LLM draft (`proposed`), `llm-verified` (a second look passed it), `deterministic`, engineer-confirmed or -declared. No rule asserts from a `proposed` fact. A firmware value comes from build outputs (preprocessor, ELF debug information); one still inferred is `proposed` until confirmed once.
- **An answer's label is computed by code from its cites, never written by the agent**: the weakest among the cited rows when the atlas printed every cited address or page in that session and the cited rows say what the answer says, else `llm-unverified`. An answer of "unknown", or that the sources don't say, never gets a trusted label.
- **The LLM never runs inside the atlas.** A session drafts into a worklist; an uncited claim is refused; the engineer confirms. A missing input is a gap or a question, never a guess.
- Every fact knows its source's version, so an answer says per fact whether the working tree still agrees.
- The correction rate per predicate is measured: every engineer correction is logged against its claims.
- Not the atlas's: drawing, and measuring a board (a bench observation enters only citing its signed report).

## 2. Ontology and walks

**One address scheme, `kind:id`, and one vocabulary of predicates, as data**, each with a domain, a range, an inverse and a writer; a claim outside them is refused and logged. The vocabulary is counted from real questions' hop chains, never designed top-down.

**A walk is a path over predicates, named after the question it answers. It runs in code, not in the agent's context**: a covered multi-hop question takes at most two calls.

- **Every lookup that returns a hardware fact prints its walk** under the answer; `about <any name>` prints a thing's relations and default walk.
- Three end states: answered; in part, naming the failed hop; not covered, with the reason. Each miss is logged; a recurring gap becomes a use case.
- One footer on every answer: addresses cited, weakest provenance, each fact's freshness, configuration, firmware state and image, the next call.
- An answer prints what the question needs and pages the rest.

## 3. Mismatch: design, schematic and firmware

**A mismatch is two cited sources that disagree, or an absence with its search; never a measurement.** The three sides are compared pairwise, against datasheets and standards as reference:

| Pair | Example |
|---|---|
| design, schematic | a requirement's range against the fitted part's |
| schematic, firmware | the binding's pins, buses and interrupts against the netlist |
| design, firmware | a configured value against a standard; a feature with no code |
| a side, its reference | a value against the part's limits |

- **Every rule reads claims, names its pair and is deterministic**: no LLM.
- One ledger, keyed by rule, configuration and the fewest addresses naming the fault, so a rename never moves a key.
- A rule that could not run is listed as not run, never a pass.
- Judged per hardware configuration; a fault a confirmed rework resolves reads `fixed`, never silenced.
- Severity is scored by D11 and by the findings engineers judge wrong.
- A waiver relays the engineer's reason (an agent never decides one), fingerprints what it covered and lapses when that changes.
- A finding goes stale with its own premises, and runs on every binding.

## 4. Tools and adjacent calls

**One MCP server, read-only, with six lookups** named after the things engineers ask about: `about`, `net`, `fw`, `code`, `search`, `findings`. The only writes are an engineer's answers relayed with their basis.

**Adjacent calls a hook blocks**, denied once with the exact lookup to make (repeated, a read passes and is logged):

- reading a schematic or datasheet PDF, or fetching from the web a document, that the atlas holds;
- reading or searching the built image's binding sources (devicetree, Kconfig, `.ioc`, init code) for a fact the atlas holds fresh;
- reading the atlas's own build outputs (compiled devicetree, `.config`, ELF), by hand or script;
- building or flashing the product's firmware outside EmbArch's build tool: denied every time, with one named override, each use logged.

Never blocked: a file the session edited; anything outside the boundary (code behaviour, bench state); a read soon after a lookup by the same agent; host-side test runs.

**The always-loaded surface has a token budget** (tool definitions, server instructions, the map given to the agent); a tool stays on it only by measured calls.

## 5. Definition of done

**The hard score for every candidate design and for 1.0**, gates unordered, on every binding, by the agent eval on the private samples' held-out questions: with and without the atlas, Sonnet and Opus, two repeats, list prices. Under 50 paired runs a gate is reported, not passed. **An answer is graded on what it says, not how it is written**: a net given as its address is the net.

D1 to D3 are against no atlas. A D1 or D3 difference within the no-atlas arm's own run-to-run spread reads "level": 5 % (Sonnet) and 4 % (Opus) of tokens, 4.9 and 1.2 points of accuracy.

| # | Gate | Bar |
|---|---|---|
| D1 | Total tokens per question | Lower or level, both models |
| D2 | Cost per correct answer | At least 30 % lower on Sonnet, no higher on Opus |
| D3 | Accuracy | No lower, or level, both models |
| D4 | Accuracy inside the boundary, set by set | Each model with the atlas at least Opus without |
| D5 | Multi-hop | Sonnet with the atlas beats Opus without, through the walks |
| D6 | Wrong answers under a trusted computed label | None |
| D7 | Every answer | Cites addresses, provenance, freshness |
| D8 | A question outside the boundary | Said so; the miss logged |
| D9 | Blocked calls over 20+ real sessions, after the build | None repeated by hand, bar a fixed hook or atlas fault |
| D10 | An uncommitted edit | Answered after the next build; stale, naming the file, before |
| D11 | Mismatch catch rate, per family | Beats both baselines on cross-side cases |
| D12 | Building and updating an atlas | Tokens and dollars reported; not gated while frozen |

## 6. Transition

**Search the design, then build**, tracked in EMB-694.

- `embarch-atlas` `main` takes fixes only and is the frozen baseline; open atlas branches feed the redesign, none lands.
- [The design search](../MODEL-PASS.md) settles the design on §5's score; its own §5 is the stop rule, its §6 the variables. Settled after three rounds, not five, stable and not won, by the owner's call; its statements become this document.
- Old code is reused only where it meets a statement; the old design is [archived](../history/archive/atlas/design.md).
- One switch at 1.0, once all bindings pass and the tab and translation are redone.
