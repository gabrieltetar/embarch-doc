# kernel/family: Does EmbArchOS run on the Linux kernel, or on a kernel built for it?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `kernel/family` |
| State | decided |
| Depends on | — |
| Unblocks | `permissions/root`, `processes/unit`, `drivers/pins`, `kernel/base` |
| Recommended | E |

The first keystone question ([round 7](../../01-interview.md#round-7-the-pass-the-order-the-runner)): which kernel family the box runs, before which shape of base sits on it ([kernel/base](../base/card.md)). It decides what isolation, snapshots and drivers can be made of, so the agent's root, the unit of work and the pins all follow from it. The leaf: [README.md](README.md); the Open items it answers: [kernel/01-base-options.md](../01-base-options.md#open) items 1 and 3.

## The options

The note's A, C and D all keep the Linux kernel and differ only above it, so at this leaf they are one option, A; their shapes are argued at [kernel/base](../base/card.md). E and F are the innovative brief's additions. The buildable brief also added an option it lettered E, a small real-time core beside Linux for pin timing; that is [drivers/pins](../../drivers/pins/card.md)' chip by another name, so it is carried there and noted under A.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. The Linux kernel** (the note's A, C and D) | One Linux kernel under everything; the agent's isolation is a container or an account above it. Pin timing, where it matters, moves to a small chip beside it | Meets every need on the K1–K10 list except K6 with stock parts: USB serial and probe drivers, udev names, GPIO with edge stamps, overlayfs and btrfs, the vendor flashers and the Zephyr SDK. Core already builds for Linux on both processor classes. "For now rather than for good": if the agent's interfaces live above the kernel, a later swap does not change them | The kernel's own model (users, files, processes) sits under everything and can leak upward ([kernel/01](../01-base-options.md#the-options)). The agent is root of something smaller than a kernel | 1 | 5 |
| **B. A purpose-built kernel**, such as a Rust microkernel | A new kernel designed for the agent from the bottom up | Every layer can be designed for the agent; a small trusted core | A USB host stack, a Core port and the closed vendor flashers all have to come first; the flashers ship for Linux, macOS and Windows only, so the owner's own DUT cannot be flashed without Linux underneath. Breaks "the suite runs unchanged". Years, not months (inference, both briefs and the note) | 3 | 1 |
| **E. Linux twice: a host kernel that owns the bench, a guest kernel that is the agent's** | The box boots one Linux that runs Core, the vendor flashers, the pipeline, the record and a hypervisor (KVM). The agent's world is a virtual machine with its own Linux kernel; its only devices are a disk, a path to Core's port and a filtered network | Isolation, snapshots and drivers answered by one mechanism. Drivers stay Linux's, on the host, so the suite runs unchanged. The agent is root of a whole kernel, may break its own boot, and costs one restore. A snapshot can hold running memory, so a rollback resumes rather than reboots, and a fork can run two hypotheses from one state | Two kernels, a hypervisor and a guest image to maintain; 8–16 GB split between two machines. Leans the box toward x86: on a Pi 5 (GICv2) Firecracker and Cloud Hypervisor do not run, leaving QEMU with KVM. Running-memory snapshots are a developer preview, and clones replay randomness and network identity | 4 | 3 |
| **F. A verified separation kernel under Linux guests** | A small formally verified kernel at the bottom, one Linux guest for Core and its drivers, one for the agent | Keeps B's small trusted base without rewriting a driver; the boundary between the agent and the bench is a proven one | The agent can do nothing more than under E. Nobody checked support for the box's board, USB passthrough to the Core guest, or the vendor tools inside it (inference) | 3 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's for B, E and F. For A, that brief rates the note's A, C and D at 2, 1 and 2 for what each puts *above* the kernel; at this leaf, which asks only for the kernel, the judge rates the Linux kernel itself 1, what every bench computer runs. Buildability is the buildable brief's for A (5) and B (1). **The buildable brief did not rate E or F**; the judge rates them. E is 3: the isolation half is stock (that brief rates "root inside a sandbox, a container or a VM" 4 at [permissions/root](../../permissions/root/card.md)), and the running-memory snapshot it is argued for is a developer preview. F is 2, an inference with no facts checked.

## The innovative case

The question is not which kernel the box runs but how many kernels there are, and whose each is. E answers isolation, snapshots and drivers with one mechanism: the host keeps Linux's drivers, so Core and its vendor flashers run exactly as today, while the agent gets a whole machine whose kernel it may load modules into, change init on, or break, each mistake costing one restore. Because the HIL notes already found the agent needs no hardware, the guest needs no USB at all. A snapshot that includes running memory makes a rollback resume rather than reboot, and lets the box fork one state into two hypotheses, with the bench lease deciding which uses the bench. No computer at a bench today gives its agent a kernel of its own to break.

## The buildable case

Every need on the K1–K10 list except K6 is met by a stock Linux kernel today, and K6 is a design question for `permissions/root`, not a kernel one. Core already ships Linux builds for both processor classes, and the vendor flashers the owner's DUT needs exist only for Linux, macOS and Windows: a purpose-built kernel cannot flash the owner's own board without Linux underneath, which is option A with extra steps, and it would break "the suite runs unchanged". Choosing Linux "for now rather than for good" closes nothing, provided the agent's interfaces are defined in the box layer above the kernel. Pin timing, the one place a small real-time kernel buys something, goes on a separate chip (`drivers/pins`).

## Recommendation

**E** (recommended). It is the most innovative option the buildable case cannot sink: that case's argument is against a new kernel (B, and with it F's unverified base), and E keeps the Linux kernel, its drivers and the unchanged suite on the host. Its isolation half is the stock KVM the buildable brief itself rates buildable as a sandbox. **What choosing it costs:** two kernels and a guest image to maintain; the box's RAM split between host and guest, with builds wanting most of it in the guest (inference); a lean toward an x86 box, because the Pi 5's GICv2 rules out Firecracker and Cloud Hypervisor (the processor class itself is asked at [kernel/base](../base/card.md)); and, for the first proof, rollback by disk snapshot and restart, since a snapshot that keeps running memory is a developer preview. If the owner picks A instead, `permissions/root` and `kernel/base` fall back to their container forms and nothing above them changes.

## Decision

Owner, 2026-11-29: **E, Linux twice.** The host's Linux kernel owns the bench (Core, the vendor flashers, the pipeline, the hypervisor), and the agent's world is a virtual machine with a Linux kernel of its own.

## Open

1. **Whether a rollback that keeps the guest's running memory pays for itself** over a disk snapshot and a restart. The innovative brief says the first proof can measure it.
2. **The processor class E leans toward.** E leans x86; the facts and the inference are on [kernel/base](../base/card.md), Open item 1, where the processor class is put to the owner.
3. **Whether "the suite runs unchanged" rules out B for good, or only for now** ([kernel/01](../01-base-options.md#open) item 3). Under A or E, a later kernel swap stays possible as long as the agent's interfaces live above the kernel (the buildable brief's condition).
4. **How the guest reaches Core's port** under E: the innovative brief's one virtio-vsock socket, or the virtual machine's network, as the HIL container reaches Core over its own. The network is tried on the T480: through QEMU's user networking a guest reaches Core's default loopback bind ([Core spec](../../../../embarch-core/spec.md) §2) at `10.0.2.2`, with Core unchanged ([bench-box/t480-measured.md](../../bench-box/t480-measured.md#core-from-a-guest)). The socket is untried.
5. **Whether F is worth a look later**, once a separation kernel's support for the chosen board is checked.
