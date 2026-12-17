# embarch-doc: the sample pass

**Status:** draft, 2026-12-17. Step 0, capture, of the six steps behind a design search: this pass captures the samples raw; [TEST-PASS.md](TEST-PASS.md) builds the tests and the floor on them (steps 1 and 2); [MODEL-PASS.md](MODEL-PASS.md) measures the fact model, runs the serving rounds and settles (steps 3 to 5). The six steps replaced a first three-pass draft after a Fable review (owner, 2026-12-17). Roles, models and the base hard rules follow [FABLE-PASS.md](FABLE-PASS.md). First use: the atlas redesign ([embarch-atlas/spec.md](embarch-atlas/spec.md)).

**The owner's words** (2026-12-16): "Should we have a sample pass to prepare the samples ? Then a test pass to construct the test then the Fable designer can create models and run the prepared tests with the prepared samples." And: "Can we snapshot git and linear now ? Sampel pass processes it, test pass makes sense of it".

## 1. A captured sample

**Raw, complete and frozen; nothing designed or interpreted here.** The extraction's contract and its readers carry design, so they are measured in the fact model ([MODEL-PASS.md](MODEL-PASS.md) §1); making sense of a sample's history is the test pass's. For each sample, kept in the local folder beside the passes and in a working copy made for the pass, never in a repository:

- **Its history, snapshotted**: a git bundle of every ref with the ref list, and its tracker's issues exported whole (state, labels, comments, linked branches and pull requests).
- **Its documents**: schematics, bill of materials, a datasheet for every IC and module, and the MCU's datasheet, reference manual and register description (SVD), each with its source URL and hash in a manifest.
- **Its toolchain**: the exact versions, read from the built image's compiler record and the project files, installed the real way.
- **A build on this host** of every image, through EmbArch's build tool, its outputs kept (the preprocessor output, the ELF and its debug information, the map), **matching the found image byte for byte** where one exists; the found images themselves copied with their hashes.

## 2. The readiness matrix

**Sample by capability, decided per gate rather than per sample**, and signed by the owner at this pass's gate:

| A sample without | Is used for |
|---|---|
| a build on this host | hardware-side questions only; its family is not ready and blocks 1.0, not the search |
| history or a tracker | the agent-run gates, with no mined case; uncommitted-edit and mismatch tests use invented edits and seeded disagreements, marked as such and reported there |
| a document | everything but the questions and rules that cite it, which are dropped and counted |
| the binding it stands for | the case it really is; a binding with no real sample gets one (the atlas: a public STM32Cube example project, since the private STM32 sample uses its own drivers; owner, 2026-12-17) |

## 3. Steps

1. **Inventory**: each sample, its family and binding, its images, its refs, its tracker.
2. **Snapshot**: the git bundles, and the tracker export from a session whose desk sees that workspace.
3. **Toolchains**: versions read from each image's compiler record and the project files; the archives that need no account downloaded and their hashes recorded; the owner's install lines printed, since installing needs his password; an installer behind a vendor login is the owner's to fetch.
4. **Documents**: an Opus agent, with the web allowed for this step only, gathers every IC's and module's datasheet and the MCU's documents from the manufacturer first, a distributor second; what it cannot get is listed for the owner.
5. **Builds**: every image built on this host, compared with its found image. What a build may need, each recorded: links or case aliases listed in the repository's exclude file (folders the original build machine joined, names a case-insensitive file system tolerated); a worktree elsewhere when a vendor tool needs its own paths; a build configuration kept outside the sample; a source change on a branch of the pass's working copy.
6. **The matrix**, then the owner's gate.

## 4. Roles

| Step | Who |
|---|---|
| Inventory, snapshots, toolchain versions and install lines, the matrix | the owner's session |
| Documents, builds | Opus agents |
| Installs behind a password or a vendor login, the tracker export from another desk, the matrix's signature | the owner |

## 5. Hard rules

[FABLE-PASS.md](FABLE-PASS.md) §6 binds every agent, and this pass adds:

- **The web for the documents step only**, searched by part number, never by a client's or product's name.
- **Every sample's data stays local**: the bundles, the tracker export, the documents and the builds. Nothing from a sample reaches a repository.
- **The engineer's own clones are read, never written**: the pass builds in its own working copies, worktrees and the build tool's scratch clones.

## 6. The pass folder

`.passes/<date>-samples/`, mode 700: `brief.md`, `inventory.md`, `toolchains.md`, `documents.md`, `builds.md`, `matrix.md`; the sample data itself in the local folder, `samples/<name>/`.
