# embarch: glossary

**Status:** active, 2026-09-02.

The load-bearing terms used across every doc in this repo. **This doc restates no design — it links to the doc that owns each term.**

**Deliberately no version numbers or constant values here.** A derived value recorded away from the work that derives it is a fact with a shelf life ([reversals](embarch-decision-reversals.md) row 18), and this page went stale on exactly that twice.

| Term | Meaning | Owning doc |
|---|---|---|
| **DUT** | Device Under Test — the physical firmware and hardware being flashed, reset or bench-tested. **Distinct from dev-bench, which tests it** | [core](embarch-core/spec.md) |
| **Core** | `embarch-core`, the OS-level service owning the debug probe and serial console — **the lowest layer, and the only one that touches hardware** | [core](embarch-core/spec.md) |
| **dev-bench** | `embarch-dev-bench`, the physical rig **playing the DUT's BLE counterpart**. It **will** also sample power; that front end is deferred, not built ([roadmap](suite/roadmap.md) 4) | [dev-bench](embarch-dev-bench/spec.md) |
| **suite** | The whole `embarch-*` set of sub-projects together | [embarch.md](embarch.md) |
| **project** | A named, configured build target in the API's config — **one repo's buildable thing, with how to build it** | [api config](embarch-api/interfaces/config.md) |
| **target** | One concrete buildable (board, soc, cpucluster, variant, revision, app) combination within a discovery project, **validated against the files a build actually needs rather than what a board file declares** | [api](embarch-api/decisions.md) decision 12 |
| **discovery kind** | `static` — a hand-authored project entry — or `zephyr-west`, where **every target is scanned live on each call and nothing is written down** | [api](embarch-api/decisions.md) decision 12 |
| **board qualifier** | Zephyr's own naming grammar for a buildable target: `<board>@<revision>/<soc>/<cpucluster>/<variant>` | [zephyr](embarch-zephyr.md) |
| **chip** | An opaque probe-rs target name — **a different namespace from a Zephyr board, with no mechanical mapping, which is why nothing guesses it** | [core](embarch-core/spec.md) |
| **probe** | A physical debug probe probe-rs can attach to. **Declared as belonging to a role by a human, because no software can derive which board a probe is wired to** | [topology](embarch-topology/spec.md) |
| **hw_lock** | Core's single mutex serializing **all** DUT probe and serial access. **A second process calling a hardware function directly, without sharing it, is a real class of bug** | [core](embarch-core/decisions.md) decision 4 |
| **topology class** | `local` / `wsl-host` / `remote` — the three ways the API and Core can be arranged relative to each other. **Detected live on every call; only the class is ever persisted, never an address** | [topology](embarch-topology/spec.md) |
| **Study** | A scripted sequence of steps plus measurement, run on the dev bench or Core's own host runner (`run_host_study`). **Entirely static once submitted** | [study-designer](embarch-study-designer/spec.md) |
| **Step** | One action within a study, with a timeout, an optional pre-delay the bench sleeps *before* running it, and a continue-on-fail rule | [study types](embarch-study-designer/interfaces/types.md) |
| **study seal** | Any of a study's **three** CRC-32s — over `steps`, over `streams`, over `protocols` — **each covering one contiguous span, each recomputed and overwritten by whoever submits, each checked independently at both hops so a mismatch says *which* part is corrupt.** Siblings rather than one widened seal, because a seal sits between the spans on the wire | [study-designer](embarch-study-designer/decisions/versioning.md) |
| **wire schema version / host type version** | Two hand-bumped constants, **one per hop they guard**: the Core↔dev-bench handshake, and the API↔Core status check. **The host one is a strict superset** — a study crosses that hop whole, including fields dev-bench never sees — so it moves for host-only changes too. **Both are mismatch *detectors*, never negotiators**, and a compile-time assertion holds the host one at or above the wire one | [study-designer](embarch-study-designer/decisions/versioning.md) |
| **version gate** | A study's refusal to run against firmware that is not the build it declares — **checked before any step runs**, naming both strings. `"any"` is a legal, explicit answer | [study-designer](embarch-study-designer/decisions.md) decision 40 |
| **provenance** (study) | What a result actually ran against: the bench and DUT firmware versions **and how each was established** — reported by the bench, flashed this run, or merely declared. **An unverified assertion must not look identical to a verified reading** | [study-designer](embarch-study-designer/decisions.md) decision 40 |
| **stream tap** | One declared capture in a study: **where bytes come from, how long the tap lives, and how to render what arrives** — all declared parameters, so there is one pipeline rather than one per kind of data | [taps](embarch-study-designer/interfaces/taps.md) |
| **raw before decode** | Core's rule for every tap: **the bytes that arrived are written byte-for-byte first, and only then decoded.** A decode that fails costs the rendering, never the capture | [core](embarch-core/decisions.md) decision 30 |
| **signal link** | A named signal originating at the DUT — an outpost UART, a console UART, an SWO pin — **with a declared route.** A study names the *signal*, never the carrier | [topology](embarch-topology/decisions/links.md) decision 18 |
| **dev-bench bypass** | A signal link routed `Direct`: **straight to a serial port on the Core machine, skipping the bench.** Modelled as a first-class route rather than "the temporary way it happens to be wired", so **moving it later is one field and no saved study is rewritten** | [topology](embarch-topology/decisions/links.md) decision 18 |
| **outpost** | `embarch-outpost` — a Zephyr module an engineer compiles into the **DUT's own** debug firmware, emitting a thread/ISR/GPIO-callback/marker timeline out a TX-only UART | [outpost](embarch-outpost/spec.md) |
| **frame** (outpost) | The unit of the outpost wire: a COBS-delimited batch of records, carrying its own CRC and **Core's arrival stamp**. That stamp is the clock that *places* a trace against every other stream; the DUT's own per-record counter is the one that *measures* | [outpost wire](embarch-outpost/interfaces/wire.md) |
| **manifest** (outpost) | The build artifact mapping a trace's opaque IDs to names — markers, thread addresses, ISR vectors — **generated from the linked image, so no CRC of it exists at compile time.** Matched by build ID, and **a mismatch costs the *names*, never the capture** | [outpost](embarch-outpost/decisions/manifest.md) |
| **`.eap` / protocol manifest** | "EmbArch Protocol" — a small purpose-built text grammar, **authored by an engineer in the *firmware* repo**, describing a DUT's own protocol as a state machine so the suite executes it instead of guessing it | [protocols](embarch-study-designer/decisions/protocols.md) |
| **`RunProtocol`** | The action that **hands the BLE link to an `.eap` state machine for the length of one step** | [protocols](embarch-study-designer/decisions/protocols.md) |
| **guard-reachable** | The half of the `.eap` grammar that **crosses the wire to dev-bench, because a running state machine has to evaluate it in real time.** The rest stays host-side | [protocols](embarch-study-designer/decisions/protocols.md) |
| **dev-bench log level** | How verbose the bench's own firmware is **for one study** — applied on dispatch and reverted afterwards. **Runtime filtering can only reduce below what the build compiled in**, so the Kconfig that looks like a default is really a ceiling | [dev-bench](embarch-dev-bench/decisions/logging.md) decision 39 |
| **dev-bench debug log** | Every log line the bench sends, in a file beside Core's own — **so debugging a study after the fact does not mean correlating two files by timestamp** | [core](embarch-core/decisions.md) decision 37 |
| **host study** | Run by Core itself | [core](embarch-core/decisions/host-study.md) 95 |
| **bench lease** | Session holds the bench | [core](embarch-core/decisions/lease.md) 93 |
| **instrument** | A declared bench device | [topology](embarch-topology/decisions/instruments.md) 49 |
| **bench board** | A board with no role | [topology](embarch-topology/decisions/enrollment-bench.md) 41 |
| **role** | `dut` or `dev-bench` | [topology](embarch-topology/decisions/enrollment.md) 35 |
| **enrolment** | A human binds probe to board | [topology](embarch-topology/decisions/enrollment.md) 14 |
| **bootload** | Image via the DUT's bootloader | [core](embarch-core/decisions/bootload.md) 77 |
| **ledger** | What ran on hardware | [api](embarch-api/decisions/ledger.md) 98 |
| **publish** | A run as one zip | [api](embarch-api/spec.md) |
| **saved bench** | A bench file in the repo | [ui](embarch-ui/decisions/saved-benches.md) 44 |
| **live bench** | A saved bench applied | [ui](embarch-ui/decisions/bench-live.md) 90 |
| **source plane / map plane** | A source plane is one of the atlas's seven sources of truth, each with its own version key; a map plane is one layer the atlas map draws: schematic, features, binding, code, product. **"Plane" alone means the map's** | [atlas map](embarch-atlas/design/map.md) |
| **part role** | What one small part does for its anchor or net, by rule: a kind and a sentence. **A part no rule fits has none** | [atlas map](embarch-atlas/design/map.md) |
| **circuit group** | The parts of one board that do one job, drawn together. Engineer-owned: rules and an LLM draft it, the engineer confirms | [atlas map](embarch-atlas/design/map.md) |
| **feature** | What the product does, in the engineer's words. **The cut into features is the floor plan of every map plane** | [atlas map](embarch-atlas/design/map.md) |
| **commons** | A feature nobody asked for and everything needs: the power tree, the MCU core, debug | [atlas map](embarch-atlas/design/map.md) |
| **home / serves** | A circuit group's one feature, and the other features it serves; stored on the group | [atlas map](embarch-atlas/design/map.md) |
| **unassigned / not grouped** | A group no feature has taken, and a part in no group: **two different states, neither filled by guessing** | [atlas map](embarch-atlas/design/map.md) |
| **footprint** | The one rectangle a feature or a group has, **the same on every map plane** | [atlas map](embarch-atlas/design/map.md) |
| **address** | An atlas entity's id: a kind prefix and the atlas's own key (`grp:main:u4`). A map link takes any of them | [atlas map](embarch-atlas/design/map.md) |
| **product story** | What the product is for: its purpose, its chains from the physical world to an output, and a tier per top-level feature. Claims and the engineer's answers only, never a build fact | [atlas map](embarch-atlas/design/map.md) |
| **tier** | One of eight, asked in order, the first yes winning: dormant, service, core, transport, interface, auxiliary, power, platform. **It decides where a feature sits on the floor** | [atlas map](embarch-atlas/design/map.md) |
| **origin** | The MCU's tile corner every map position is measured from; the core is laid out around it | [atlas map](embarch-atlas/design/map.md) |
| **neighbour table** | Each entity's pointers along fixed moves, per atlas. **The Atlas tab's keys and an LLM agent's `near` read the same rows** | [atlas map](embarch-atlas/design/map.md) |
| **activity** | A firmware entry point and the path the image allows from it. **Its name is a product claim, its presence a fact of one build** | [atlas firmware planes](embarch-atlas/design/firmware-planes.md) |
| **ghost** | A removed part or group drawn where it last stood, while the map shows what changed since a base atlas | [atlas map](embarch-atlas/design/map.md) |
| **portal** | One side of a mated connector pair, drawn as a tile that leads to the far side: another board of the product, or another module of the same design in a stack | [atlas map](embarch-atlas/design/map.md) |
| **unit-to-unit interface** | The mating between one side of a module and the opposite side of the next identical module in a stack | [atlas map](embarch-atlas/design/map.md) |
| **outside tile** | A tile beside the floor for something outside the product: a chain's source (where the quantity is) to the west, its sink (where the chains are combined) to the east, or an external one feature links | [atlas map](embarch-atlas/design/map.md) |
| **folded block** | `map:idle`, the one block on the origin tile that holds the peripherals no feature uses | [atlas map](embarch-atlas/design/map.md) |
| **stand-in** (atlas) | A feature's block for a peripheral that sits on the origin tile because two features use it | [atlas map](embarch-atlas/design/map.md) |
| **layout engine** | The version of the map's layout rules a kept layout was laid by. **A newer engine lays the floor afresh once, and the map names every change since** | [atlas map](embarch-atlas/design/map.md) |
| **break** (atlas) | A neighbour-table pointer with nowhere to go, marked `⌿` with its reason; `near --to` stops at the first | [atlas map](embarch-atlas/design/map.md) |
| **firmware strip** | The fixed band under every feature tile's head where the code plane draws that feature's activities. **Never sized by what it holds** | [atlas firmware planes](embarch-atlas/design/firmware-planes.md) |
| **driver card** | On the code plane, one device's card, keyed by its devicetree address and drawn on the group or block its node binds: two devices of one driver are two cards | [atlas firmware planes](embarch-atlas/design/firmware-planes.md) |
| **reached from a product entry** | The words for the reach class `product`: a static thread, an interrupt, a table callback or a state leads there. **The suite never says a function "runs" or "is used"** | [atlas firmware planes](embarch-atlas/design/firmware-planes.md) |
| **strict hop rule** | Firmware flow closes a chain hop only by a kernel object one activity writes and another reads, or by a device API call that names its one device, both ends reached from a product entry. **Never through infrastructure or a module two features share** | [atlas firmware planes](embarch-atlas/design/firmware-planes.md) |
| **requirement coverage** | How far a requirement is traced into the firmware: traced, linked, or no code | [atlas firmware planes](embarch-atlas/design/firmware-planes.md) |
| **roster** (atlas) | The origin's panel on the code plane: threads by stated priority, the firmware's own kernel objects no one feature owns, init order, a coverage line | [atlas firmware planes](embarch-atlas/design/firmware-planes.md) |
| **rule** (atlas) | One named check of the atlas, built or proposed, in one registry with its class, what it reads and its severity; `embarch-atlas rules` prints them | [atlas rule check](embarch-atlas/design/rule-check.md) |
| **violation** | One rule failing on one subject in one build and hardware configuration, keyed by rule, variant and subject. **Two cited sources that disagree, never a measurement of the board** | [atlas rule check](embarch-atlas/design/rule-check.md) |
| **fixed** (atlas) | The state of a violation the configuration's base raises and a confirmed rework that is on resolves. **Distinct from clean, open and waived: counted under its own heading, marked on the map, never hidden** | [atlas rule check](embarch-atlas/design/rule-check.md) |
| **waiver** | The engineer's acceptance of one violation: a reason, a basis, the severity and build kind it was given at, and a fingerprint of what it covered. **It lapses when what it covered changes** | [atlas rule check](embarch-atlas/design/rule-check.md) |
| **severity gate** | The judgement on real atlases a rule's findings pass before its severity may rise; a rule not judged enough runs at its designed severity, marked unmeasured | [atlas rule check](embarch-atlas/design/rule-check.md) |
| **revision** (atlas) | One released state of a board's design, one schematic source; once a board has two, its files sit in one folder per revision | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **rework** | A named list of netlist operations (cut, wire, fit, dnp, swap, value, a note) done by hand on built boards of one revision. **Proposed until the engineer confirms it, and a proposed one fixes nothing** | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **variant** (atlas) | The same PCBs populated differently, product-wide. **Not a Zephyr board variant** | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **hardware configuration** | One revision and a set of reworks per board, plus one variant: written as an expression (`main@A+chg-100ma/lite`), named (`cfg:`), or carried by a unit | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **unit** (atlas hardware) | One physical product carrying one hardware configuration, declared with its dated history, never measured. **Not the unit of a unit-to-unit interface, which is a module in a stack** | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **absorbed** | A rework whose every result already holds in a later revision of its board | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **effective netlist** | The netlist and BOM of one hardware configuration, every changed part, pin and net naming the rework or variant that changed it | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **primary configuration** | The hardware configuration a firmware target is built for; every atlas answer is for it unless it names another | [atlas hardware configurations](embarch-atlas/design/hardware-configs.md) |
| **work in flight** | What the firmware repository's unmerged branches add, read from local refs and their changed lines, never fetched and never built unless asked. **Drawn hatched, never cited as what the firmware has** | [atlas work in flight](embarch-atlas/design/work-in-flight.md) |
| **card** (atlas) | One atlas entity as a glance: what it is, why it is there, how to probe it, with cites. Text for an LLM agent; text and a small map crop for the chat. **Not a datasheet's card, nor a driver card** | [atlas card](embarch-atlas/design/card.md) |
| **placement file** | A board's pick-and-place (centroid) export from the EDA tool: each part's side, position and rotation. **The atlas's only source for which side of the board a part is on** | [atlas card](embarch-atlas/design/card.md) |
| **agent eval** | The atlas's measurement of LLM agents' answers: the same question to fresh headless sessions with and without the atlas, graded against the primary sources. **A script, never a tool an agent can call** | [atlas agent eval](embarch-atlas/design/agent-eval.md) |
| **golden set** | One atlas's questions with answers checked against the primary sources, each naming how it was verified and whether the repository leaks it. **A client's stays local** | [atlas agent eval](embarch-atlas/design/agent-eval.md) |
| **bypass rate** | By-hand reads of what the atlas covers (PDFs, netlists, `.config`, `zephyr.dts`) over those reads plus atlas lookups | [atlas agent eval](embarch-atlas/design/agent-eval.md) |
