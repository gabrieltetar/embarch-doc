# embarch-os: spec

**Status:** planned, 2026-12-01. Design accepted; `embarch-os` is a private GitHub repo whose `main` holds no code yet.

What is true now. Why: [decisions.md](decisions.md). Unresolved: [open.md](open.md). The research behind each decision, its options and their costs: [notes/embarch-os/](../notes/embarch-os/README.md).

## 1. What it is

**EmbArchOS is an operating system whose main user is an LLM agent, built to run EmbArch at the bench** (decisions 1–7): the model is in the cloud, the suite runs on it unchanged, the agent's world is disposable, and only acts with real consequences ask. **The first bench box is a spare ThinkPad T480** (39), a stock Debian host with QEMU and KVM; the owner also develops on it, at a desktop on the host, with the work in the guest (11).

| Constant | Value |
|---|---|
| A clean firmware build in a guest, against the host | 37.1–39.4 s against 36.2–38.4 s [measured 2026-12-01, T480, 16 GB guest] |
| A fresh guest from the prepared image, ready | 12.4 s [measured 2026-12-01] |
| A revert to an older snapshot node, to SSH | 11.1 s [measured 2026-12-01] |
| Core as the guest sees it | `10.0.2.2:4884`, through QEMU's user networking, Core unchanged [measured 2026-12-01] |

Every number and how it was taken: [t480-measured.md](../notes/embarch-os/bench-box/t480-measured.md).

## 2. The first box, as it runs

The target form of each part is its decision's; this is what the first box runs of it.

- **Linux twice** (8, 10): the host runs Core under its own account, the vendor flashers, the hypervisor and the host tools; the agent is root of its guest, a stock Debian cloud image with Claude Code pinned (12, 24). The agent never runs on the host (11).
- **The guest's two disks** (16, 21): a system disk kept as a snapshot tree, a rollback starting a new branch and deleting nothing; a kept disk outside it for the engineer's trees, the download cache and the toolchains the commit names (23). The Rust `snap` crate takes the snapshots and reverts, the shell `embarchos-vm` creates, runs and stops the guest (59). Snapshots on request, on a timer, at each runner task and before an update (17); named and cited ones kept (18); a rollback never asks (19).
- **Builds**: the host checks the commit out, read-only to the guest (20); evidence builds run pristine (22). `embarch-api` in the guest classes Core as remote ([measured](../notes/embarch-os/bench-box/t480-measured.md#core-from-a-guest)), so it uploads the image to flash (read from code; untried with a board).
- **Plans** (26–28): a signed task object of a closed kind, `run` then `bisect`, signed by a key in an allowed-signers file and run by the runner on the host, with no model.
- **The journal** (33, 34): hash-chained entries in a host folder, appended through the runner and read-only to the guest, each signed with the box key `snap init --key` sets ([measured](../notes/embarch-os/bench-box/t480-measured.md#the-host-tools) on the M2 tools).
- **Results** (30–32): a signed object naming every input (the firmware commit, the project's `embarch/` tree by hash, the OS commit, the bench and unit, the task) and the digests the agent was given (25); the verdict decided by code, the agent's summary a second object. Until the DK, the runner alone judges a native_sim run from its check's exit code (52).
- **Reaching it**: Ethernet only, radio off, recorded with every run (38). The tunnel, the task route and the task page (36, 37) come after the first proof.
- **The DUT's reset** goes through the probe until the pin chip lands (43, 44).

## 3. The first proof

**The overnight hunt** (46), handed from the main PC: between a good and a bad commit, find the one where a check fails, bisected with no model, the model link cut for most of the night, the guest broken once and restored (49), and the agent sorting and reporting in the morning. **The hunt goes after a real regression in real firmware**, not one planted in a proof firmware (57): the `embarch-outpost` trace ring overrunning its RAM budget at its smallest size, bisected with `--first-parent`, the answer the merge `fd3c9af` (58). The hand-off's wait for the task route is open ([open.md](open.md)). **Until a board is attached to the T480, the DUT is a native_sim stand-in**, each commit run as a Linux program; the nRF54L15 DK replaces it for the flash and the host study (47, 48). The runner alone judges each stand-in run from its check's exit code (52). The stand-in proves the bisect, the cut link, the rollback, the journal and the result with no hardware, and not the flash, Core's lease, the reset or Core's outcome record (inference). The first rung on the main PC is dropped (53).

## 4. Repos

| Repo | What it holds | State |
|---|---|---|
| `embarch-os` | The definition repository: first the host setup scripts, then the Rust host tools (50): the snapshot tree, the journal, the plan runner; later the gateway and the task route. | Private on GitHub (56); the work on pushed branches, `main` the initial commit |
| `embarch-core`, `embarch-api`, `embarch-ui` | Hosted unchanged (4) | — |

## 5. Milestones

The owner's, with the design (51).

| | Milestone | Done when |
|---|---|---|
| M1 | **`embarch-os` reproduces the T480's setup**: built on a branch, tested in a throwaway VM, reviewed and fixed; not yet run on the T480 itself, not merged; [measured](../notes/embarch-os/bench-box/t480-measured.md#the-definition-repository) | A wiped T480 reaches [the measured setup](../notes/embarch-os/bench-box/t480-measured.md#the-setup) from the repo's scripts alone, and every result names the OS commit it ran from |
| M2 | **The snapshot tree and the journal**: built on an `embarch-os` branch, reviewed and fixed, not merged; [measured](../notes/embarch-os/bench-box/t480-measured.md#the-host-tools) | A revert is a new branch with every node kept, as the T480 showed by hand; the journal is hash-chained in a host folder, read-only to the guest, its entries signed with a box key |
| M3 | **The runner's `run`, then `bisect`, and the result object**: built on the same branch, reviewed and fixed, not merged | A signed task object runs on the host with no model; `bisect` wraps `git bisect run`; the result names every input and its snapshot node |
| M4 | **The hunt on native_sim**: run on the T480 on the confirmed case (58): found `fd3c9af` with the link cut and the guest restored, twice; not merged; digest and morning report not built; [measured](../notes/embarch-os/bench-box/t480-measured.md#the-first-hunt) | The runner finds the commit that introduced the chosen real regression, judging each run by its check's exit code (52), with the model link cut and the guest restored mid-hunt. Recommended by the M4 spike until the gateway exists: a second guest NIC switched off through QMP; [measured](../notes/embarch-os/bench-box/t480-measured.md#cutting-the-model-link), with the [restore](../notes/embarch-os/bench-box/t480-measured.md#restoring-a-guest-that-will-not-boot) |
| M5 | **The nRF54L15 DK** | The hunt flashes each candidate through Core from the guest and runs it on the kit as a host study with no prompt, the lease taken per run |
| Later | **The model gateway; the tunnel, task route and task page; the pin chip** | As decisions 24, 36, 37 and 43 stage them |

## 6. What it deliberately does not do

- **Not a general-purpose OS**: it runs EmbArch and firmware work.
- **No local model**, and no rewrite of the suite (3, 4).
- **No agent on the host**, and no shell crossing the pipeline (11, 36).
