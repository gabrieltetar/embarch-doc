# bench-box: what the T480 measured

**Status:** active, 2026-12-01.

The first real bench box is a spare ThinkPad T480 ([round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)). On 2026-12-01 it was wiped and given a stock Debian host, as [boot-image/build-site](../boot-image/build-site/card.md) decided for the first box, and the questions the cards had left as "unmeasured" were measured on it. **Every number here was measured on that machine on that day**, unless it is marked "inference". The cards that asked each question cite this note; the numbers live only here.

## The setup

- **Host**: Debian 13.8, kernel 6.12, QEMU 10.0 with KVM, no libvirt. Guests booted straight from QEMU with a QMP socket and a guest agent each.
- **Guest image**: the stock Debian 13 `genericcloud` image, verified against Debian's SHA512SUMS. A first guest installed the build packages on it, and its disk became a read-only **prepared image**; every later guest booted a fresh copy-on-write overlay of it, as a sealed build guest would ([boot-image/snapshots/build-cache](../boot-image/snapshots/build-cache/card.md) F).
- **Disks**: each guest has a system overlay (32 GB virtual); the build guest also has a 64 GB kept disk holding the workspace, the toolchain and the build, as [boot-image/layers](../boot-image/layers/card.md) G's two disks.
- **The build**: `embarch-dev-bench`'s app for `nrf54l15dk/nrf54l15/cpuapp`, the current bench, in its NCS v3.4.0 workspace with `embarch-study-designer` beside it (the app's build reads the crate), and Zephyr SDK 1.0.0 (Arm toolchain only), CMake 3.31, Python 3.13 and `west` 1.5. The workspace was copied in, not fetched: no `west update` was timed. A clean build is `west build -p always`; an incremental one touches `app/src/main.c` and rebuilds.
- **Memory** was sampled once a second on both sides: the QEMU process's resident memory on the host, and `MemTotal` minus `MemAvailable` inside the guest.

## The machine

| Fact | Measured |
|---|---|
| Model | ThinkPad T480 (20L6), BIOS 1.56 |
| CPU | Core i7-8650U, 4 cores and 8 threads; VT-x with EPT and VPID |
| Memory | Two 16 GB DDR4-2400 SO-DIMMs, both slots full; the firmware reports a 32 GB maximum |
| VT-d | On: the kernel finds both DMA-remapping units, with the IOMMU in translated mode by default |
| TPM | A discrete Infineon TPM 2.0 (revision 1.16), enabled |
| Firmware boot | UEFI with Secure Boot on; Debian's signed boot chain starts with it unchanged |
| Storage | Kioxia XG6 512 GB NVMe, linked at PCIe 3.0 **x2** in an x4-capable slot |
| Network | Intel I219-LM Ethernet at 1 Gb/s; Intel 8265 Wi-Fi |
| Batteries | Two, internal and external; the charge start and stop thresholds are exposed under Linux and writable by root. The external one already held 75–80 %, set before the wipe |
| WWAN slot | Not visible to software: the firmware's slot table lists only the media-card and SIM slots, and no WWAN card is fitted |

## Booting a guest

| Guest | SSH answers | Ready |
|---|---|---|
| Stock cloud image, first boot, installing the build packages | 12.3 s | 106 s |
| Fresh overlay of the prepared image, 16 GB and 8 vCPUs | 12.2 s | 12.4 s |
| Fresh overlay of the prepared image, 4 GB and 2 vCPUs, while other guests run | 14–17 s | 14–18 s |

Right after booting, the 16 GB build guest held 0.8 GB of host memory; the idle 4 GB guests settled at 525 MB each.

## Building in a guest

| Guest | Clean build | Incremental build |
|---|---|---|
| 16 GB, 8 vCPUs, caches dropped first | 39.4 s | — |
| 16 GB, 8 vCPUs, warm | 37.1 s, 38.3 s | 2.7 s, 2.8 s |
| 4 GB, 8 vCPUs | 42.3 s, 38.2 s | — |
| 4 GB, 4 vCPUs | 44.4 s, 40.9 s | — |

- **Memory**: a clean build has at most 2.5 GB in use inside the guest (`MemTotal` minus `MemAvailable`), in every run. It builds in a 4 GB guest, where its peak is 2.2 GB.
- **Cores barely help**: halving the vCPUs costs 2–3 s. Why is inference: much of the build is CMake configuring, which runs on one core.
- **Disk for one project**: 3.9 GB on the kept disk, of which the workspace is 2.9 GB, the Zephyr SDK 0.8 GB, the Python environment 0.24 GB and the build 61 MB.
- **Setting the toolchain up** in a fresh guest, from a copied workspace and SDK, took 25 s, downloads included: registering the SDK, a Python environment and the workspace's requirements.
- **A night's hunt** (inference, from the clean build): about 90 clean builds an hour, so a bisect is bounded by the study's run time and the flash, not by the build.

## Snapshots at a gate

An external snapshot of the build guest's system disk through QMP (`blockdev-snapshot-sync`), with and without freezing the guest's filesystems through its agent first:

| When | Plain | With freeze |
|---|---|---|
| Guest idle | 62 ms | 366 ms (freeze 260, snapshot 91, thaw 15) |
| 15 s into a clean build | 110 ms | 329 ms (freeze 253, snapshot 66, thaw 10) |

The builds that took a snapshot mid-way ran in 36.2 s and 38.4 s, within the spread of the builds that did not. Each snapshot left a new overlay of 0.5–5 MB, and the chain grew by one image each time.

## Guests beside a build

Idle guests of 4 GB and 2 vCPUs each, booted from the prepared image in steps of four while the 16 GB build guest stayed up, with a clean build at each step:

| Idle guests | Host memory they hold | Host memory free during the build | Swap | Clean build |
|---|---|---|---|---|
| 0 | — | 27.0 GB | 0 | 37.1 s, 38.3 s |
| 4 | 2.1 GB | 25.0 GB | 0 | 36.9 s |
| 8 | 4.2 GB | 23.0 GB | 0 | 37.9 s |
| 12 | 6.3 GB | 20.9 GB | 0 | 39.1 s |
| 16 | 8.4 GB | 18.8 GB | 0 | 40.2 s |

Each idle guest holds 525 MB, whatever its 4 GB allowance. **About 45 idle guests would fit beside one build before the host runs short** (inference: 18.8 GB free less a 2 GB margin, at 525 MB each). A guest doing work, an agent running in it, holds more; that was not measured.

## Not measured

- **A build on the host itself**, so the virtual machine's cost to a build is unknown.
- **`west update`** for a fresh workspace, and the network it needs.
- **Whether the WWAN slot takes a second SSD**: it needs a look under the bottom cover.
- **Whether a snapshot taken without a freeze is consistent**: only its time was measured.
- **Building the guest image from a definition**, which the first box does not do ([boot-image/build-site](../boot-image/build-site/card.md)).
- **Guests that are busy** rather than idle, and an agent's own memory inside one.

The scripts and the raw samples are on the T480 under `~/vmtest/`.
