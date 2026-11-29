# Idea: builds from a commit

**Status:** draft, 2026-11-29.

The owner's answer in round 2 ([01-interview.md](01-interview.md#round-2-base-suite-unit-of-work-builds)), confirmed in round 4 once the box no longer hosted development ([round 4](01-interview.md#round-4-the-fork)).

## The idea

The box receives a commit, not a firmware image, and builds it itself. **Every test result traces back to source** (owner). This sizes the box at 8–16 GB of RAM (round 4).

## Why it is new

Today the agent builds in the engineer's working tree, which may hold uncommitted edits. Inference: a result then says "this build" without naming exactly which source it came from. On the box, every result names its commit, its toolchain and its bench.

## How it could work

**How the commit reaches the box.** Two options:

- **The box fetches it from the repository's remote.** The box then needs a credential for the repository, which raises the question of credentials on a disposable box ([permissions/](permissions/README.md)).
- **The workstation sends a bundle of the commit over the pipeline**, such as a git bundle (a single file holding commits). The box needs no repository credential (recommended).

**Uncommitted work.** The workstation's agent makes a throwaway commit to test it, so the rule "a commit, always" holds without exception (recommended).

**The toolchain is pinned and recorded with the result**: the SDK version and the state of the module manifest. Inference: a Zephyr workspace pins its modules in `west.yml`.

**A cache keyed by commit.** A clean build every time is slow on a small box; an incremental cache whose key is recorded with the result is faster and still traceable (recommended).

**The record.** Each result names the commit, a hash of the built image, and the bench ([filesystem/03-evidence.md](filesystem/03-evidence.md)).

**Reproducible builds, as a stretch goal**: the same commit always produces the same image hash. Inference, to be checked: Zephyr builds are not byte-for-byte reproducible by default.

## Where it lands

[apps/02-builds.md](apps/02-builds.md), [filesystem/01-workspace.md](filesystem/01-workspace.md), [filesystem/03-evidence.md](filesystem/03-evidence.md), [bench-box/02-hardware.md](bench-box/02-hardware.md).

## Risks

- **Build time on a small box.** Inference, to be measured: a Zephyr build on a board-class computer takes several times longer than on a workstation.
- **Toolchains and vendor tools on the box's processor architecture.** Inference, to be checked: some vendor flashing and programming tools ship for x86-64 Linux only.
- **Repository credentials on a disposable box**, if the box fetches from the remote itself.

## Open

1. Whether the box fetches from the remote or receives a bundle.
2. How uncommitted work is tested.
3. Whether the image hash is recorded, and whether reproducibility is a goal.
4. The cache, and when it is cleared.
5. Which toolchains the first box carries.
6. The box's processor architecture, which this idea constrains ([bench-box/02-hardware.md](bench-box/02-hardware.md)).
7. Whether the box also builds the dev-bench firmware, or only the DUT's.
