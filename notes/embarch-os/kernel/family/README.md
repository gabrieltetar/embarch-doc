# kernel/family: Linux, or a kernel built for EmbArchOS

**Does EmbArchOS run on the Linux kernel, or on a kernel built for it, such as a Rust microkernel?**

Asked first among the keystone questions, because the answer changes how isolation, snapshots and drivers work on the box ([round 7](../../01-interview.md#round-7-the-pass-the-order-the-runner)). Which shape of base sits on the kernel chosen is a separate leaf, [kernel/base](../base/README.md), asked last.

## What the owner's decisions already fix

- **The base was left open**: neither the recommended Linux kernel with a new userland nor a purpose-built kernel was taken ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **The family is settled first, the shape of the base last**: "Linux, or a kernel built for EmbArchOS such as a Rust microkernel" ([round 7](../../01-interview.md#round-7-the-pass-the-order-the-runner)).
- **The suite runs on it unchanged** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)), so the base must run Core, the vendor flashers Core delegates to, and the toolchains as they are built today.
- **The box is disposable**: the agent is root, the box rolls back, consequences ask ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)). The kernel family decides what isolation and snapshots can be made of.
- **The box builds from a commit**, which sizes it at 8–16 GB of RAM ([round 4](../../01-interview.md#round-4-the-fork)).
- **Prior art about other agent operating systems is not a reason**; hardware and tool facts may be looked up and cited ([round 6](../../01-interview.md#round-6-the-process-from-here)).

## The facts that bear on it

**What any base must give** is listed as K1–K10 in [02-what-the-box-needs.md](../02-what-the-box-needs.md) (recommended, not reviewed by the owner). K1 (USB and probe drivers), K7 (the vendor flashers) and K8 (the toolchains) are what a Linux userland meets as it is, and a new kernel meets only after a port (inference, in that note).

**Linux, from the suite's own docs:**

- Core's suite release builds four targets, including Linux x86-64 and "Linux aarch64 for a future Pi Core" ([embarch-umbrella decisions/install.md](../../../../embarch-umbrella/decisions/install.md)).
- Core flashes some chip families through the vendor's own tool, refuses probe-rs for nRF54L parts, and detects those tools rather than bundling them; "the tool must be on the machine running Core" ([Core decision 36](../../../../embarch-core/decisions/flash-backend.md)).
- The agent needs no hardware: Core owns every probe and port, so the agent's boundary never needs USB passed through ([hil/12-prevention.md](../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot)).

**Linux, from the web** (cited in the [buildable brief](../../workflow/passes/2026-11-29-keystones/buildable.md#kernelfamily)):

- The Linux GPIO character device stamps edge events from `CLOCK_MONOTONIC` by default, as a "best estimate of time of event occurrence" ([kernel GPIO chardev docs](https://docs.kernel.org/userspace-api/gpio/chardev.html)).
- Overlayfs is in the kernel, and btrfs snapshots can be rolled back by mounting one in place of its subvolume ([overlayfs](https://docs.kernel.org/filesystems/overlayfs.html), [btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html)).
- J-Link software ships for 64-bit ARM Linux ([SEGGER](https://segger.com/news/seggers-complete-j-link-software-now-available-for-linux-on-arm)); nRF Util lists Debian 12 ARM64 as Tier 1 ([nRF Util revision history](https://docs.nordicsemi.com/r/bundle/nrfutil/page/guides/revision_history.html)); the Zephyr SDK publishes `linux-aarch64` and `linux-x86_64` bundles ([sdk-ng releases](https://github.com/zephyrproject-rtos/sdk-ng/releases)).

**A purpose-built kernel:** one Rust microkernel's USB drivers are partly work in progress ([redox-os/drivers](https://www.github.com/redox-os/drivers), used only as a kernel feasibility fact). A new kernel would need a USB host stack, a port of Core (Rust, tokio, `serialport`, probe-rs), and a way to run the closed vendor flashers, which ship for Linux, macOS and Windows only (inference, from the vendors' download pages, as the buildable brief reads them).

**Two Linux kernels under a hypervisor** (cited in the [innovative brief](../../workflow/passes/2026-11-29-keystones/innovative.md#kernelfamily); its web facts were read from search summaries, to be confirmed against each page):

- The Pi 5's interrupt controller is a GIC-400, which is GICv2 ([BCM2712 device-tree patch](https://lkml.iu.edu/2405.3/04138.html)). Firecracker's aarch64 support requires GICv3 ([issue 1196](https://github.com/firecracker-microvm/firecracker/issues/1196)), and Cloud Hypervisor removed GICv2 in 2020. Users report QEMU with KVM working on a Pi 5.
- The Intel N100 lists VT-x with EPT, and VT-d ([Intel](https://www.intel.com/content/www/us/en/products/sku/231803/intel-processor-n100-6m-cache-up-to-3-40-ghz/specifications.html)).
- Firecracker snapshots (memory plus state) are a developer preview; several VMs resumed from one snapshot replay the same randomness and network identity ([snapshot-support.md](https://github.com/firecracker-microvm/firecracker/blob/main/docs/snapshotting/snapshot-support.md)). Firecracker reaches a guest's init in as little as 125 ms with at most 5 MiB of overhead for a small guest ([SPECIFICATION.md](https://github.com/firecracker-microvm/firecracker/blob/main/SPECIFICATION.md)).

**A verified separation kernel under Linux guests** was added by the innovative brief with no facts checked; whether one supports the box's board, USB passthrough to a guest, and the suite's binaries is unverified (inference).

## Links

- Source note: [kernel/01-base-options.md](../01-base-options.md), Open items 1 and 3; the test the options are held to: [kernel/02-what-the-box-needs.md](../02-what-the-box-needs.md).
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), and the two briefs it argued: [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md).
