# kernel: the base options

**Status:** draft, 2026-11-29.

What EmbArchOS boots on. **Left open by the owner** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)); this note keeps the options and their trade-offs for the round that decides. The test every option is held to is [02-what-the-box-needs.md](02-what-the-box-needs.md).

## Decided

- **The kernel family is Linux twice** (owner, 2026-11-29, [kernel/family](family/card.md)): a host Linux kernel owns the bench, and the agent gets a virtual machine with its own Linux kernel. A purpose-built kernel is not the base.
- **The base is built from a commit like the firmware** (owner, 2026-11-29, [kernel/base](base/card.md)): a sealed host image and a guest image from one pinned definition, every result naming the OS commit, the agent's guest changes kept as diffs it can propose. The first proof runs a stock-distribution host and a stock guest. In round 2 the recommendation offered, a Linux kernel with a new userland, was not taken; neither was a purpose-built kernel ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **The suite runs on it unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so the base must run the suite's binaries as they are built today.
- **The OS is LLM-native** in the layers the agent touches ([round 1](../01-interview.md#round-1-method-scope-layout-model)).

## The options

| Option | What it is | For | Against |
|---|---|---|---|
| **A. Linux kernel, new userland** | Keep the Linux kernel and its drivers; replace init, the shell, the filesystem layout, permissions and the human surface | The USB, serial and GPIO drivers the bench needs exist (inference); the suite runs as built; the new thinking goes where the agent works | The kernel's own model (users, files, processes) still sits underneath and leaks upward |
| **B. A purpose-built kernel** | A new kernel, for example a Rust microkernel (a kernel that keeps only the minimum in privileged code and runs drivers as ordinary programs) | Every layer can be designed for the agent; a small trusted core | Every probe, serial and GPIO driver is rewritten; the suite would need porting, which round 2 rules out; years, not months (inference) |
| **C. A stock distribution plus an agent layer** | An existing Linux distribution, unchanged, with EmbArchOS as services and configuration on top | The fastest to a first proof; nothing to maintain below the agent layer | The least LLM-native: the agent still meets a desktop OS's shell and files |
| **D. A Linux kernel, an immutable image, and the agent layer** | A middle path: a read-only system image built for the box, with the agent layer on top | Rollback and updates by image ([boot-image/](../boot-image/README.md)) | Still Linux's model underneath, as in A |

## Bench box

Options A, C and D all keep the Linux kernel, so they differ in what sits above it, not in what reaches the hardware (inference). **Option B is the only one that changes how the box reaches its probes**, and the only one that conflicts with the suite running unchanged.

## Workstation

**Not designed yet: the box comes first** (owner, [round 4](../01-interview.md#round-4-the-fork)). Inference: the workstation is the engineer's own computer, often Windows with WSL2 ([goals](../../goals/00-goals.md#built-for)), so it may not boot EmbArchOS's base at all; see [workstation/01-role.md](../workstation/01-role.md).

## Ideas

- **Start on C for the first proof, design toward A or D**: the proof tests the agent layer, which does not depend on the base (recommended).
- **Choose the base last**: the layers above state what they need, and the base that gives it most simply wins (recommended; this is what [02-what-the-box-needs.md](02-what-the-box-needs.md) is for).
- **A purpose-built kernel only where it pays**: a small real-time core beside Linux for timestamping pin edges precisely (inference: some single-board computers have a second core suited to this).

## Open

1. Carded → [kernel/family](family/card.md), [kernel/base](base/card.md): Which option, or whether the first proof uses one and the design another.
2. Whether "the agent never sees the kernel" holds, or some kernel concept (a process, a signal, a file descriptor) leaks into what the agent reads.
3. Whether the suite running unchanged rules out option B for good, or only for now. → see [kernel/family](family/card.md)
4. Whether the base is the same on both roles.
5. Whether a real-time core for pin timing is worth having.
