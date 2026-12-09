# notes/zephyr-platform: Zephyr and its modules in the atlas

The research behind [embarch-zephyr-platform-proposal.md](../../embarch-zephyr-platform-proposal.md): **how the atlas handles different Zephyr versions, how it represents Zephyr, and a better design.** The owner asked on 2026-12-08. A Claude Fable designer agent then drew ten concepts and recommended one, and a Claude Fable critic and red team scored them, kept the recommendation with eight amendments and wrote the final build spec of 21 units. The owner's session merged both into the proposal. **Every answer below is the owner's, 2026-12-08.** He answered "all recommended" at the gate, and **a build is running from [02-review.md §6](02-review.md#6-the-final-build-spec).**

Builds on [notes/atlas/04-platform.md](../atlas/04-platform.md), the platform plane of [the planes proposal](../../embarch-atlas-planes-proposal.md) (2026-11-15).

## The ask

Verbatim, 2026-12-08:

> How are different Zephyr versions handled in the atlas ? How is Zephyr represented in the atlas ? Propose a better design if needed

He then chose all three parts of the session's answer, **"A+B+C, use Fable to scope it first"**. The two files call these parts "the brief":

- **A.** Build each commit with its own manifest, without touching the engineer's workspace: read `west.yml` at the commit, compare it with the workspace, build from atlas-owned trees where they differ, record `manifest: exact | differs | unknown` in the stamp, and mark a build that cannot be made exact `mixed`, with a finding naming each project.
- **B.** Zephyr as a first-class entity: `sw:zephyr` and one per module, with version, revision and manifest status; a MAP.md headline line; a row in the MCU tile's panel; a lookup; the diff between atlases opening with "platform moved", the binding differences for the compatibles the board uses, and which findings changed because of the bump.
- **C.** Later pieces: version-specific decoding in one table keyed by Zephyr version range instead of special cases in code, and a rule that catches a devicetree property its binding no longer declares, before a build fails on it.

What prompted it: a firmware branch from before a Zephyr bump failed to build, because its board devicetree set a property the newer Zephyr had moved to another binding. The atlas's drift guard had passed, because it compares the workspace with the manifest west reads now, not with the commit's.

## Files

| File | Subtopic |
|---|---|
| [01-design.md](01-design.md) | How the atlas handles Zephyr today and eight places it breaks, ten concepts, three in depth, the recommended locked platform with its stamp, MAP line, tab, rules and lookups, a staged path A1 to C5, eight questions |
| [02-review.md](02-review.md) | A rubric written before reading the design, the three finalists scored, a champion with eight amendments, a red team's eight blockers, seventeen fixes and seven later items, **the final build spec U1 to U21**, six gate questions |

## The owner's answers

| Question | Answer |
|---|---|
| A pinned revision missing from every local clone | **Fetch it into the atlas's own cache.** The engineer's clones and refs are never written; the stamp records what was fetched |
| Atlas-owned workspaces on disk | **Keep the last two**; older ones are removed, and the stamp says so |
| The gate ([02 §7](02-review.md#7-the-owners-gate)) | **"all recommended"**, which answers the six below |
| G1: the trees a build is made from when the workspace does not hold the commit's platform | **Plain directories in the atlas's own cache**, checked out from the clones' objects; nothing written in the clones |
| G2: who runs the one real build that proves `west build` accepts trees from outside the workspace | **The owner's session runs the gate script once**; builders test against a stub `west` |
| G3: the atlas of a commit while the engineer has an uncommitted edit inside Zephyr or a module | **The platform the commit pins, built from the cache**; `status` names the edited files |
| G4: what the git hook's background bump may do unasked | **Build from the cache, yes; fetch from the network, no** |
| G5: one cache per product or one per machine (the designer and the critic disagreed) | **One per product**, under the user's cache folder |
| G6: pairing an older firmware commit with a separate manifest repo's commit | **Record the pair at every build from now on, propose one by date for older commits, confirm a range with one command**; `unverified` until then |
| The rows the review marked "take the recommendation" | **Taken**: an opt-in lock file the engineer commits, built last (design Q3, unit U21); a ninth rule class `platform` (design Q5); `diff --isolate` by hand only (design Q7); one MAP.md line, not a section; honesty ships before the store; the platform line covers the application image first; a patch the base already carries is skipped as west skips it |

`questions.md`, which 01-design.md §7 mentions, was the pass's question list; this table holds its answers.

## What stays outside this repo

Both agents read two real west workspaces and their built atlases. Names, paths, revisions tied to one product and every figure from them stay outside every repo; the bodies point at that evidence as E1 to E14 and V1 to V8. Every worked example is the invented Tern-2 product.

## Vocabulary

- **Platform**: everything in the image that is not the firmware repo's own code: Zephyr, every west project the build draws from, and the patches applied to them.
- **Pin**: what a commit asks for, one revision per project plus an ordered patch list. **Lock**: a pin with every revision resolved to a commit and every patch to its SHA-256.
- **Platform key**: a hash over the lock, restricted to the projects the build used.
- **Basis**: how firmly a commit's pin is known: from the commit's own files, a lock file, a record of an earlier build, the engineer's declaration, or a date (`proposed`).
- **Cache entry** (the review's "store entry"): a plain tree of one project at one revision with its patches applied, keyed by its tree hash.
- **Used-file ledger**: one row per platform file the build compiled or read, with its blob hash.

## Open

The red team's later items, L1 to L7 ([02 §5](02-review.md#later)), are carried in [embarch-atlas/open.md](../../embarch-atlas/open.md).
