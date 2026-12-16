# embarch-atlas: the build design

**Status:** paused, 2026-12-16. Open and frozen until the backend in [spec.md](spec.md) is built. The owner's words (2026-12-16): "One design to build the atlas, one design to update the atlas. Both have to be token efficient or token less but just like the UI it is open and frozen until the backend is implemented". Updating is [UPDATE_design.md](UPDATE_design.md).

## What it will cover

Building one atlas from nothing: translating the engineer's documents (schematic PDFs, component datasheets, the MCU reference manual and its SVD, the PRD, standards) into page-cited records; reading the netlist and the bill of materials; building the firmware image and reading its binding and code for each of the three bindings (Zephyr, the nRF5 SDK, STM32Cube); making the chip model and its per-family table; and writing the claims the backend serves.

## What already holds

- **Token-efficient or token-less** (the owner's words above): scripts read everything a script can read, and an LLM is asked only for what they cannot (prose, tables text extraction mangles, figures), once per page content.
- **One atlas per firmware project, not per commit** (owner, 2026-12-16: "I would rather have one atlas that covers all commits"). The hardware side is built once per document version and board revision; **a firmware plane is built for one firmware state (a commit, or a working tree with edits) when a question asks for it**: that state is built in the atlas's own worktree on the platform versions it pins, its binding's reader turns the build outputs and sources into chip use and code facts, the plane is kept and the build folder is not. No LLM runs in it. **The chip model is the frame and Zephyr one binding of three** (owner: "don't get stuck in a Zephyr model, it's chip model with zephyr support"): each binding brings its own build command, the sign that a build finished, and its reader.
- **Its cost is measured**: tokens and dollars per atlas, reported and not gated while this design is frozen ([spec.md](spec.md) §5, D12).
- **The atlas never fetches a document**: the engineer supplies every file, and a missing one becomes a question ([spec.md](spec.md) §1).
- **Every LLM draft enters as `proposed` with a cite**, and an uncited claim is refused ([spec.md](spec.md) §1).

## Open

- **A binding's pin-function table where no machine-readable source exists**: a vendor tool's database read where it is installed, a platform module's pin-control files, or an LLM draft from the datasheet that the second look checks.

## Where it starts when it thaws

The archived design, as lessons to read: the code repo's `DESIGN.md` (the document pipeline, records, the schematic ingest ladder), [platform](../history/archive/atlas/platform.md), [library and `cad`](../history/archive/atlas/library-and-cad.md), [hardware configurations](../history/archive/atlas/hardware-configs.md), and the `atlas-translate-docs` and `atlas-build` skills. Old code is reused only where it meets a statement ([spec.md](spec.md) §6).
