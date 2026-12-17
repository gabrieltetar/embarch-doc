# embarch-doc: the sample pass

**Status:** draft, 2026-12-16. The first of three passes behind a design search: this one prepares the private samples, [TEST-PASS.md](TEST-PASS.md) builds the tests on them, and [MODEL-PASS.md](MODEL-PASS.md) searches the design against both. Roles, models and the base hard rules follow [FABLE-PASS.md](FABLE-PASS.md). First use: the atlas redesign ([embarch-atlas/spec.md](embarch-atlas/spec.md)).

**The owner's words** (2026-12-16): "Should we have a sample pass to prepare the samples ? Then a test pass to construct the test then the Fable designer can create models and run the prepared tests with the prepared samples." And: "Can we snapshot git and linear now ? Sampel pass processes it, test pass makes sense of it".

## 1. A prepared sample

**Raw, complete and frozen; never interpreted here.** Making sense of a sample's history is the test pass's job. For each sample, kept in the local folder beside the passes and in the sample's own working copy, never in a repository:

- **Its history, snapshotted**: a git bundle of every ref with the ref list, and its tracker's issues exported whole (state, labels, comments, linked branches and pull requests).
- **Its documents**: schematics, bill of materials, a datasheet for every IC and module, and the MCU's datasheet, reference manual and register description (SVD), each with its source URL and hash in a manifest.
- **Its toolchain**: the exact versions, read from the built image and the project files, installed the real way.
- **A build on this host**, of every image, through EmbArch's build tool, its outputs kept: the extraction reads the preprocessor output and the ELF's debug information.
- **Its shared extraction**, written under the contract of §2.
- **A readiness line**: ready, or not ready with the reason. A sample that is not ready is reported, never scored.

## 2. The shared extraction's contract

Every candidate model reads the same extraction, so its contract comes before any model and any extraction: what a firmware state, an image and a hardware configuration are; which board and document versions an image is paired with; and what chip use holds for each binding. **A Fable contract agent writes it** as schemas, an invented fixture and contract tests ([FABLE-PASS.md](FABLE-PASS.md) §5 step 4), checks it against every sample, and the owner signs it at this pass's gate.

## 3. Steps

1. **Inventory**: each sample, its family and binding, its images, its refs, its tracker.
2. **Snapshot**: the git bundles, and the tracker export from a session whose desk sees that workspace.
3. **Toolchains**: versions read from each image's compiler record and the project files; the archives that need no account downloaded and their hashes recorded; the owner's install lines printed, since installing needs his password; an installer behind a vendor login is the owner's to fetch.
4. **Documents**: an Opus agent, with the web allowed for this step only, gathers every IC's and module's datasheet and the MCU's documents from the manufacturer first, a distributor second; what it cannot get is listed for the owner.
5. **Builds**: every image built on this host. A build that needs a change (a path, a define) gets it in the build tool's project configuration; a change to a source file lands on a branch of the sample's working copy, recorded.
6. **Contract, then extraction**: the contract signed, then each ready sample extracted.
7. **Readiness**: one line per sample; the owner's gate.

## 4. Roles

| Step | Who |
|---|---|
| Inventory, snapshots, toolchain versions and install lines, readiness | the owner's session |
| Documents, builds | Opus agents |
| The extraction's contract | a Fable agent |
| Installs behind a password or a vendor login, the tracker export from another desk | the owner |

## 5. Hard rules

[FABLE-PASS.md](FABLE-PASS.md) §6 binds every agent, and this pass adds:

- **The web for the documents step only**, searched by part number, never by a client's or product's name.
- **Every sample's data stays local**: the bundles, the tracker export, the documents, the builds and the extraction. Nothing from a sample reaches a repository.
- **The engineer's own clones are read, never written**: a sample's working copy is a snapshot made for the pass.

## 6. The pass folder

`.passes/<date>-samples/`, mode 700: `brief.md`, `inventory.md`, `toolchains.md`, `documents.md`, `builds.md`, `contract.md`, `readiness.md`; the sample data itself in the local folder, `samples/<name>/`.
