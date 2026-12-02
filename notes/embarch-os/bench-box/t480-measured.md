# bench-box: what the T480 measured

**Status:** active, 2026-12-01.

The first real bench box is a spare ThinkPad T480 ([round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)). On 2026-12-01 it was wiped and given a stock Debian host, as [boot-image/build-site](../boot-image/build-site/card.md) decided for the first box, and the questions the cards had left as "unmeasured" were measured on it. **Every number here was measured on that machine on that day**, the M4 spike's two sections, the host tools', the definition repository's and the first hunt's on 2026-12-02, unless it is marked "inference" or says it ran elsewhere. The cards that asked each question cite this note; the numbers live only here.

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
| Batteries | Two, internal and external; the charge start and stop thresholds are exposed under Linux and writable by root. The external one already held 75–80 %, set before the wipe; both are now set to 75–80 % ([below](#mains-power-and-batteries)) |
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
| No guest: on the host itself, 8 threads, caches dropped first | 38.4 s | — |
| No guest: on the host itself, 8 threads, warm | 36.2 s, 36.3 s | 2.3 s, 2.4 s |

- **Memory**: a clean build has at most 2.5 GB in use inside the guest (`MemTotal` minus `MemAvailable`), in every run. It builds in a 4 GB guest, where its peak is 2.2 GB.
- **The guest costs a build about 1 s**: a clean build takes 36.2–38.4 s on the host and 37.1–39.4 s in a 16 GB guest, an incremental one 2.3 s against 2.7 s.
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

**Without a freeze, a snapshot is crash-consistent.** A guest appended numbered records to a log, syncing every 50, while it copied a directory tree in a loop; 13 snapshots were taken 2 s apart, the first 10 plain and the last 3 frozen. Each node was then opened on the host through a copy-on-write layer of its own, so the node itself was never written, checked with `e2fsck -fy` and its log read back:

| Snapshots | Time | Opened like | `e2fsck` | The log |
|---|---|---|---|---|
| 10 plain | 54–81 ms | After a power cut: every one needed its journal replayed | Corrected only the free block and inode counts | Every record whole and in sequence |
| 3 frozen | 229–347 ms | A clean unmount: no journal to replay | Nothing to correct | Every record whole and in sequence |

What a plain snapshot loses is what the guest had not yet synced, as a power cut would (inference: ext4's journal guarantees no more).

## The rollback tree

[boot-image/layers](../boot-image/layers/card.md) F, as the owner decided it: a rollback starts a new branch on an older node and deletes nothing. Built from QEMU's external snapshots through QMP alone, without libvirt:

1. A guest wrote marker A, took a frozen snapshot (node 1), wrote B, took another (node 2), and wrote C.
2. **The revert to node 1 took 11.1 s**: 0.3 s to stop the guest and lay a fresh overlay on the node, 10.8 s to boot it to SSH. The guest held A only, and wrote D on its new branch.
3. Node 2 booted at the same time in a guest of its own, holding A and B.
4. Every image stayed on disk: both nodes, and the abandoned leaf that held C.

A node is read-only once a snapshot freezes it; booting one directly instead of through an overlay would corrupt the branches built on it (inference: qcow2 does not guard a backing file against writes).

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

## Core from a guest

A development Core (`embarch-core run --store`, unattested) ran on the host at its default loopback bind, `127.0.0.1:4884`, unchanged. A guest reached it at `10.0.2.2:4884`, the address QEMU's user networking gives the host's loopback, with `embarch-api` built for Linux:

- **Found as remote** with `base_url = "auto"` and `host = "10.0.2.2"`, the class for which `embarch-api` uploads the image to flash. **A declared URL is classed same-machine** and sends Core a path, which from a guest names a file Core cannot see (read from the client's code; untried, since no board was attached).
- **A status call** through the API took 68 ms from the guest and 66 ms on the host, the program's start included.
- **A build through the API** in the guest took 37.6 s, as one run by hand.
- **A flash** reached Core in both forms and stopped at "no debug probe found", with no board attached. Core also logged that probe-rs's udev rule is missing, which a Core not run as root needs before it sees a probe.

## Cutting the model link

Measured on 2026-12-02 by the M4 spike, on throwaway 2 GB, 2-vCPU guests of the prepared image, each QEMU in its own systemd unit. The aim: the guest stops reaching the internet, where the model is, while the host still reaches it over SSH, it still reaches Core at `10.0.2.2:4884`, and the host keeps its own internet, switched both ways with no restart. Probes ran every ~60 ms over one SSH session held open through five cuts and five restores.

**Recommended by the spike: two NICs on the guest.** A bench NIC with `restrict=on`, carrying only the SSH forward and a `guestfwd` to Core, and a model NIC on ordinary user networking, switched with QMP `set_link`. Beside it, the fallback for a guest whose NICs cannot change:

| | Two NICs, `set_link` | nftables on the host, matching the QEMU unit's cgroup |
|---|---|---|
| Switch command | 49–88 ms off, 52–95 ms on | 27–81 ms off, 89–113 ms on |
| An open SSH session, through 10 switches | Survived; longest gap 0.47 s | Survived; longest gap 0.48 s |
| Core while cut | Answered every probe | Answered every probe |
| HTTPS by name, IPv4 and IPv6, DNS and ping from the guest while cut | Fail at once | Fail; HTTPS hangs until the caller's timeout |
| A download already streaming | Froze, resumed within 8 s of the restore | Froze, resumed |
| Host privilege per switch | None: the guest's owner speaks QMP | Root or `CAP_NET_ADMIN` |
| Change to the guest | A second NIC, a network config, the model NIC marked optional | None |

- **No probe started after a cut command returned got through**; after a restore, traffic flowed 129–140 ms after the command started.
- **Root in the guest did not get around the two NICs**: a default route through the bench NIC's gateway failed at once, and so did DNS on it. `restrict=on` also blocked IPv6 (libslirp 4.8.0).
- **Core through the bench NIC's `guestfwd`**, a `socat` QEMU starts per connection: `GET /status` took 6.5 ms (median of 20), against 1.5 ms through an ordinary NIC.
- **Swapping the NIC itself** for a restricted one at runtime dropped every open SSH session at every switch (10 of 10), a new session working 1.35–1.55 s later, and reset a streaming download. The spike rejected it.
- **A cut is lost when the guest starts again**, in both forms, and a rollback starts it again. Started paused (`-S`), cut, then `cont`, the guest answered SSH 11.6 s after the start with the link already down. The nftables rule names the unit's cgroup, which is new at every start, so it goes stale unless the unit re-creates it before QEMU runs.
- **A cut model NIC stalls the boot**: SSH answered after 128.7 s instead of 11.6 s, `systemd-networkd-wait-online` waiting out its timeout, unless the image's netplan marks that NIC `optional: true`. cloud-init's rendering of the seed drops the flag, so the image must carry its own.
- **An ordinary user-networking NIC reaches every service on the host's loopback**, not only Core: a guest connected to another guest's SSH forward on `127.0.0.1`. The current dev guest has the same reach; the bench NIC never has it.
- **QMP `quit` is a power cut**: two edits made in the guest seconds before it were lost.

## Restoring a guest that will not boot

Measured on 2026-12-02 by the same spike, on one 2 GB, 2-vCPU guest: a frozen snapshot at "task start", a marker written after it, a break, a reboot from inside the guest. A watcher on the host held a QMP monitor of its own, armed on the reboot's `RESET` event, and read the firmware's debug log and the serial console from host files, with a 60 s deadline on the guest agent and SSH as the backstop. The firmware tried only the system disk and reset 5 s after a failed boot.

| Break | First signal | Seconds after the reset |
|---|---|---|
| The boot sector zeroed | Firmware log, "Boot failed" | 0.10 |
| The kernel deleted | Serial log, GRUB's "file not found" | 0.5 |
| `systemd` replaced by a script that exits 1 | Serial log, "Kernel panic" | 4.1 |
| A required mount of a filesystem that does not exist | The deadline; emergency mode showed on the serial log only at 95.2 | 60 |
| None: a healthy reboot, twice | Guest agent 9.0–9.4, SSH 9.4–9.9; nothing fired | — |

| Restore, over 6 runs | Seconds |
|---|---|
| QMP `quit` | 0.15–0.31 |
| A new leaf on the task-start node | 0.02–0.05 |
| The guest started paused | 0.09–0.14 |
| `cont` to the guest agent and SSH answering | 9.8–11.1 |
| **Total** | **10.1–11.6** |
| The frozen snapshot at task start, for comparison | 0.161–0.222 |

- **After every restore the marker was gone and the kernel back**, and the broken leaf stayed on disk as a branch.
- **End to end**, a deleted kernel was detected and restored 10.7 s after the reboot; a break only the deadline catches takes about 71.5 s.
- **pvpanic never fired**: Debian's cloud kernel builds it as a module that is not in the initramfs, so an early panic never reached QMP. The serial pattern caught it.
- **One guest reboot raises two `RESET` events 3–4 ms apart.** A watcher that counted them read every reboot as a reset loop until resets under 1 s apart were merged.
- **The guest agent answered 0.3–0.6 s before SSH** on all 8 boots.
- The serial and firmware signals rest on console settings that live in the guest, so an agent can silence them; the deadline does not depend on the guest (inference).

## The host tools

Measured on 2026-12-02 by the first Rust host tools, the snapshot tree, the journal and the runner, from `embarch-os`'s branch `feature/embarch-os-host-tools` (commits `7d2af56`, `8948a8a`, `556cc49`, `47966c3`). The snapshot tree and the journal ran on the T480 with a throwaway guest from the prepared image; the runner ran on a toy repository, then on real firmware under WSL.

| Snapshot tree and journal, on the T480 | Measured |
|---|---|
| A frozen snapshot, the guest paused | 179–211 ms |
| A plain snapshot | 100 ms |
| A revert, to SSH answering | 9.4–10.5 s: 0.20–0.32 s to stop the guest and lay the overlay, the rest booting |
| Branches A, A+B, A+B+C and A+D | Each came back with its own markers |
| Collecting uncited nodes | Every cited node kept |
| Journal entries | All signed |
| A graceful stop of the guest | 3.1 s |

**Against the earlier figures**, each taken by a different method (by hand, by the M4 spike's scripts, by these tools), never side by side: the frozen snapshot agrees with the spike's 161–222 ms and is shorter than [Snapshots at a gate](#snapshots-at-a-gate)' 329–366 ms and the crash test's 229–347 ms; the plain one is within that section's 54–110 ms; the revert lays its overlay in the same 0.2–0.3 s as [the rollback tree](#the-rollback-tree) but reaches SSH sooner, 9.4–10.5 s against 11.1 s.

| The runner | Measured |
|---|---|
| A `run` of 2 runs, on a toy repository | 0.78 s |
| A `bisect`, on a toy repository | 1.28 s; it checked both ends first, skipped the commit whose manifest had changed, and found the bad commit |
| Provisioning one workspace of real firmware with `west update`, under WSL, from a scratch clone of `embarch-dev-bench` | About 25 min, for 8.85 GB |
| Its `serial_protocol` test suite on native_sim, through the runner, under WSL | Built in 13.8 s, ran in 2.7 s, passed |

## The definition repository

Measured on 2026-12-02 from `embarch-os`'s branch `feature/embarch-os-first-proof` (the commits after `c7fff29` through `f79fa6e`): `host/setup.sh` in 15 named, idempotent steps, the guest image build pinned by SHA512, `bin/embarchos-vm` (create, run, stop, status, wait-ready, snapshot, revert, tree, thaw, reseed, with a per-guest lock in every verb that changes state), and `test/host-under-test.sh` with `test/proofs/`. **It ran in a throwaway Debian 13 virtual machine on the T480, under nested KVM, not on the T480's own host.**

| Step | Measured |
|---|---|
| The setup from scratch | 267–306 s |
| Of which the packages | 116–154 s |
| Of which the guest image build | 127–128 s |
| Of which the first dev-guest boot, its 200 GB kept disk formatted | 23 s |
| A re-run on the finished box | 1.6 s, nothing changed |
| The rollback proofs | 2 of 2 passed |
| The recovery proofs | 22 of 22 passed |
| Upgrading a guest built by hand | 7 of 7 passed, `/work` intact |

- **The lid, wake-on-LAN, battery and desktop steps were skipped** in the virtual machine, which they detect; they are tested only by the hand setup they copy.
- **Two reviews and a verification pass** found and fixed defects before any of it ran on the T480 itself.

## The first hunt

Milestone M4, run on 2026-12-02 by the host tools of `embarch-os`'s branch `feature/embarch-os-host-tools` (through `6d9224d`). The hunt: the `embarch-outpost` ring regression of [the search](first-hunt-search.md), over `404039d`–`6e07fc8`, first-parent, looking for the first failing commit. Each step's check ran in a hunt guest over SSH, on a read-only virtiofs checkout and an 8.7 GB native_sim workspace cache, with **the model link cut throughout** by the two-NIC switch of [Cutting the model link](#cutting-the-model-link): no internet in the guest, SSH answering.

| Step | On the T480 |
|---|---|
| Provisioning the workspace | 357 s (about 25 min under WSL) |
| The hunt guest's boot to SSH | 11.6 s |
| Its cloud-init and packages | 54 s |
| Its toolchain environment | 16.5 s |
| The link-cut switch, QMP | 1.2 ms |
| **The hunt, 7 steps** | **553.5 s** |
| A build in the guest | 70–88 s each, against 7–13 s under WSL |
| A test | 0.25–0.4 s each |

- **The result names `fd3c9af`**, attribution the commit, confirmed, citing the task-start snapshot node. All 7 steps match the per-commit results the search found by hand.
- **The builds are the hunt's cost**: 70–88 s in the guest against 7–13 s under WSL. The build-speed spike below found why.

**Then the cued break** ([Restoring a guest that will not boot](#restoring-a-guest-that-will-not-boot) for the method):

| | Measured |
|---|---|
| The break | The boot sector zeroed |
| Detected, from the firmware log | 1.01 s after the reset; the watcher probes the guest agent first, with a 1 s timeout |
| Restored to the task-start node | 12.1 s: stopped at 0.32 s, the new leaf at 0.82 s, the guest booting to SSH in 11.3 s |
| The broken leaf | Kept as a branch |
| The journal | 51 entries, every one verifying, signed by the box key |

- **Under WSL, with the host executor**, the same hunt took 60.3 s, and the `embarch-dev-bench` fix hunt found `61c96c2` in 142.5 s.
- **Not built yet**: the reasoning step's digest, so the rollback is a journaled revert with its reason and nothing more; and the OS-commit field, which reads "stock, unpinned".

**The rerun after the review fixes** named `fd3c9af` again: 749.6 s for the 7 steps, with another guest running beside it; the link cut and recorded on every step; the break detected 1.01 s after the reset and restored to the task's start node in 12.8 s; 65 journal entries, signed.

**Why the guest builds are slow**, measured by a build-speed spike (`embarch-os` branch `feature/embarch-os-perf`, `docs/m4-build-speed.md`):

| virtiofs caching | Clean build in the guest | Incremental build |
|---|---|---|
| `--cache=never` on both shares | 68.8–85.5 s | 4.5–4.8 s |
| `--cache=always` on the sealed workspace share, `--cache=auto` on the work share | 25.7–30.4 s | 1.3 s |

- **The cost is file lookups, not reads.**
- **`--cache=always` on the work share compiled stale files**, 5 times of 5.
- **The runner does not use the faster settings yet.**

## Mains power and batteries

Both batteries' thresholds were set to start charging at 75 % and stop at 80 %. With the charger pulled for 21 s and plugged back, the host saw each change within half a second: the battery's udev event first, the AC supply reading `online=0` 0.14 s later, the AC udev event at 0.47 s. Both thresholds held through it. A host that must stop gracefully on a mains loss can watch for it ([bench-box/hardware/processor-class](hardware/processor-class/card.md) F).

## Not measured

- **`west update` on the T480**: one workspace took about 25 min for 8.85 GB under WSL ([the host tools](#the-host-tools)), not on the box.
- **Whether the WWAN slot takes a second SSD**: it needs a look under the bottom cover.
- **A flash from a guest with a board attached**, so the upload path is read from code, not watched.
- **Core installed as the attested service**: only a development Core ran.
- **A virtio-vsock socket** as the guest's path to Core, the alternative to the network.
- **Building the guest image from a definition**, which the first box does not do ([boot-image/build-site](../boot-image/build-site/card.md)).
- **Guests that are busy** rather than idle, and an agent's own memory inside one.
- **A restored guest started already cut**: each half was measured, not the two together.
- **A firmware upload through the bench NIC's `guestfwd`**, and its throughput beside an ordinary NIC.
- **The model gateway as one more `guestfwd`** on the bench NIC.
- **A guest that breaks during a running build**, and a loaded host's effect on the 60 s deadline.
- **nftables keyed on a dedicated uid**, and `reject` instead of `drop` in the cgroup rule's cut chain.

The scripts and the raw samples are on the T480 under `~/vmtest/`. The M4 spike's write-up, scripts and raw results are in the private `embarch-os` repo, branch `feature/embarch-os-m4-spike`: `docs/m4-spike.md` and `spike/m4/`; it left the T480 as it found it.
