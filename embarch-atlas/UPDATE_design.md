# embarch-atlas: the update design

**Status:** paused, 2026-12-16. Open and frozen until the backend in [spec.md](spec.md) is built, except the firmware section below, which the owner asked to explore now. The owner's words (2026-12-16): "One design to build the atlas, one design to update the atlas. Both have to be token efficient or token less but just like the UI it is open and frozen until the backend is implemented". Building is [BUILD_design.md](BUILD_design.md).

## What it will cover

Keeping one project's atlas current: a new firmware commit, an uncommitted edit in the engineer's working tree, a changed hardware document, a changed platform.

## What already holds

- **Token-efficient or token-less** (the owner's words above): only what changed is read again, and an LLM sees only pages whose content changed.
- **One atlas per firmware project; a firmware plane per firmware state, built on request** ([BUILD_design.md](BUILD_design.md)).
- **Every fact knows its source's version**, so an answer says per fact whether the working tree still agrees ([spec.md](spec.md) §1).
- **An uncommitted edit shows in the answers it touches after the next build; until then they read stale, naming the file** ([spec.md](spec.md) §5, D10).
- **Its cost is measured**: tokens and dollars per update, reported and not gated while this design is frozen ([spec.md](spec.md) §5, D12).

## Firmware: dirty trees, and a build that refreshes the atlas

**Explored, not decided** (2026-12-16). The owner's words: "We should also think about how to handle dirty trees as well as they are the most common during dev. One venue to explore is could a firmware build trigger a atlas rebuild without LLM ? Let's explore this design in a firmware section of the update design."

### A firmware state, and why its plane needs no LLM

- **A firmware state** is a commit, the content of every firmware input its build read that differs from that commit (the dirty part), and the build configuration (board and revision, variant, defines). Its id hashes the three, so two trees with the same edits share one plane, and an edit undone returns to the commit's plane.
- **Regenerating a firmware plane is a build and a deterministic read.** Chip use, code facts and the firmware rules are read by rule from the build's outputs and the sources it read. What an LLM or the engineer wrote about the firmware (an activity's name, a feature's link to a module, a waiver, an answer) is a product claim keyed by what it names and fingerprinted, as waivers are: it attaches to every state whose fingerprint still matches and lapses, visibly, where it does not. Nothing is asked of an LLM again.
- **So a firmware build can refresh the atlas with no LLM**, as long as every binding's reader stays deterministic. That condition is the design's to keep, and a test per binding checks it: the same build read twice gives the same plane, byte for byte.

### Three ways a build can refresh the atlas

| | How | For | Against |
|---|---|---|---|
| **A. The build pushes** | EmbArch's build tool hands each finished build's output folder to the atlas, which reads it in the background | the build the engineer or the agent runs anyway refreshes the atlas, at no second build; a dirty tree is covered the moment it is built | a state nobody builds stays stale |
| **B. The atlas pulls** | a question about a state with no plane makes the atlas build that state in its own worktree | any commit answerable without anyone building it | a second build of what may be built anyway; the first question waits for it |
| **C. Both** | A for every build that happens, B only for a commit a question names and nobody built | the common case free, the rare case possible | two paths that must give the same plane |

**Recommendation: C, with dirty trees through A only.** [spec.md](spec.md) §4 already routes every product build through EmbArch's build tool, so that tool is the one place to push from, for every binding. A dirty tree is in the middle of an edit, so the atlas never builds one itself: it waits for the engineer's or the agent's build, as the owner answered on 2026-12-09 ("I would wait for the build to update the atlas"). A commit is stable, so pulling one is safe. Both paths run the same reader, so a test holds their planes byte-identical.

### Between the edit and the build

- **Facts the edit touches read stale, naming the file**; no value is read from edited text.
- **Only what moved is read again**: a build that changed one source regenerates that unit's code facts and the chip-use lines whose inputs moved; the hardware side is untouched.
- **The rules whose inputs moved run again on the new plane**, and their findings belong to that state: a dirty state's findings never move a waiver or a commit's ledger.

### Which state answers, and what is kept

- **A question that names no state answers for the session's working tree**, from its newest plane; a fact the tree changed since that plane's build reads stale.
- **Kept**: the newest plane of each worktree (a dirty state's plane is replaced by the next build's), and the planes of tags, branch tips and commits asked for recently; the rest are evicted. A plane is the extracted files; a build folder is never kept.

### What each binding brings

Three things, so that Zephyr is one binding and not the model: how to build a state; how to tell a build finished and which state it built; a reader from the build's outputs and sources to chip use and code facts. Zephyr's build records its inputs and outputs (its build information, the compiled devicetree, the resolved Kconfig, the ELF); for the nRF5 SDK and STM32Cube, the ELF, the configuration headers, the `.ioc` file and init code.

### To measure before deciding

- The time from a build's end to its plane answering, per binding.
- Tokens per regenerated plane: zero by construction; the measure confirms it.

### Open

- The default state above, for a session outside any worktree of the project.
- How long the evicted planes' history matters, for questions across commits ("which commit changed this pin").

## Where it starts when it thaws

The archived design, as lessons to read: [freshness](../history/archive/atlas/freshness.md) (the firmware input ledger, per-fact marks, loading a bench build, the push from the build tool), [the index](../history/archive/atlas/design.md) "Bumping when HEAD moves", [platform](../history/archive/atlas/platform.md) (building a commit on the platform it pins), [work in flight](../history/archive/atlas/work-in-flight.md) and the `atlas-update` skill. Old code is reused only where it meets a statement ([spec.md](spec.md) §6).
