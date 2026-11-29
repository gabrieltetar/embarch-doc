# kernel/base: the shape of the base on the kernel chosen

**On the kernel chosen, what does the rest of the base look like: a new userland, a stock distribution with an agent layer, or an immutable image with an agent layer?**

Asked last among the keystone questions, once the layers above have said what they need ([round 7](../../01-interview.md#round-7-the-pass-the-order-the-runner)). The kernel family itself is [kernel/family](../family/README.md).

## What the owner's decisions already fix

- **The base was left open** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)); **the family is asked first and the shape of the base last** ([round 7](../../01-interview.md#round-7-the-pass-the-order-the-runner)).
- **The suite runs on it unchanged** ([round 2](../../01-interview.md#round-2-base-suite-unit-of-work-builds)), so the base runs Core as a system service under its own account and `embarch-ui` as it ships.
- **The OS is LLM-native** in the layers the agent touches ([round 1](../../01-interview.md#round-1-method-scope-layout-model)).
- **The box is disposable** ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)) and **builds from a commit**, sized at 8–16 GB of RAM ([round 4](../../01-interview.md#round-4-the-fork)); every result traces back to source ([16-idea-builds-from-a-commit.md](../../16-idea-builds-from-a-commit.md)).
- **One small box, the owner's bench first** ([round 1](../../01-interview.md#round-1-method-scope-layout-model), [round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)); the processor class is open ([bench-box/02-hardware.md](../../bench-box/02-hardware.md#open) item 1).

## The facts that bear on it

**What the suite expects of the base:**

- `embarch-ui` is the systemd user service `embarch-ui.service`, started and stopped by its launcher through `systemctl --user` ([embarch-ui/spec.md](../../../../embarch-ui/spec.md)).
- Core's `install` self-elevates with `pkexec`, then `sudo`, on Linux, and `install --service` registers only a binary a signed release listed, under Core's own account ([Core spec, deployment](../../../../embarch-core/spec/deployment.md), [Core decision 157](../../../../embarch-core/decisions/platform.md)).
- The native Linux service path "ships as code and is not service-validated" ([embarch-token.md](../../../../embarch-token.md) §5).
- The vendor flashers are detected on the machine running Core, never bundled ([Core decision 36](../../../../embarch-core/decisions/flash-backend.md)).
- The recommended image shape is two layers: a base the agent cannot change (boot files, Core and its store, the pipeline and its keys) and a layer the agent owns and rolls back ([boot-image/01-image.md](../../boot-image/01-image.md#bench-box), recommended).

**From the web** (cited in the briefs; the innovative brief's were read from search summaries, to be confirmed against each page):

- dm-verity checks every block of a read-only device against a hash tree as it is read and fails a read that does not verify up to the root hash, which a signature can validate ([kernel dm-verity docs](https://docs.kernel.org/admin-guide/device-mapper/verity.html)).
- Nix flakes pin their inputs in a lock file and NixOS keeps generations to roll back to; prebuilt generic Linux binaries, the vendor flashers among them, run on NixOS only through `nix-ld` ([nix-ld](https://wiki.nixos.org/wiki/Nix-ld)).
- Snapshotting a whole root filesystem rolls back data that should not be reverted, which argues for snapshotting only the agent's volume ([btrfs-subvolume man page](https://manpages.debian.org/testing/btrfs-progs/btrfs-subvolume.8.en.html)).

**The processor class, ARM or x86** (the facts both briefs found; the conclusion is inference):

- **For ARM**: Core's suite release already builds Linux aarch64 "for a future Pi Core" ([embarch-umbrella decisions/install.md](../../../../embarch-umbrella/decisions/install.md)); J-Link ships for ARM64 Linux ([SEGGER](https://segger.com/news/seggers-complete-j-link-software-now-available-for-linux-on-arm)); nRF Util lists Debian 12 ARM64 as Tier 1 ([nRF Util revision history](https://docs.nordicsemi.com/r/bundle/nrfutil/page/guides/revision_history.html)); the Zephyr SDK ships a `linux-aarch64` bundle; an ARM board has pins on its header ([bench-box/02](../../bench-box/02-hardware.md#the-two-classes)).
- **For x86**: the HIL agent container's image is assumed `x86_64` only, with an `aarch64` host open ([embarch-umbrella decision 64](../../../../embarch-umbrella/decisions/agent-container.md)); nRF Util's ARM64 support is Tier 1 without `sdk-manager` toolchain management, and users report gaps by chip family and J-Link driver mode ([Nordic DevZone thread](https://devzone.nordicsemi.com/f/nordic-q-a/123167/nrfutil-arm64-does-not-work-with-nrf52-series)); the Pi 5's GICv2 interrupt controller rules out Firecracker and Cloud Hypervisor, leaving QEMU with KVM, while an N100 has VT-x and VT-d ([kernel/family](../family/README.md#the-facts-that-bear-on-it)).
- **Prices**: a Raspberry Pi 5 with 16 GB listed at $120 at launch in January 2025, with retailers now listing up to $305 ([Tom's Hardware](https://tomshardware.com/raspberry-pi/raspberry-pi-5-16gb-review), [CNX Software](https://cnx-software.com/2025/01/09/raspberry-pi-5-16gb-ram)); N100-class mini PCs with 16 GB and a 512 GB SSD list at about $150 to $230 ([Neowin](https://www.neowin.net/amp/this-intel-mini-pc-with-16-gb-ddr4-ram-and-512-gb-nvme-ssd-is-just-over-150/)).
- **With the pins on a USB chip** ([drivers/pins](../../drivers/pins/README.md)), the pin header no longer decides the class.
- **Nobody has flashed the target chip from either host.** That these facts point to x86 for the first box is the buildable brief's inference.

## Links

- Source note: [kernel/01-base-options.md](../01-base-options.md), Open item 1 (shared with [kernel/family](../family/README.md)); the test: [kernel/02-what-the-box-needs.md](../02-what-the-box-needs.md); the image: [boot-image/01-image.md](../../boot-image/01-image.md).
- The card: [card.md](card.md).
- The keystone pass: [questions.md](../../workflow/passes/2026-11-29-keystones/questions.md), [innovative.md](../../workflow/passes/2026-11-29-keystones/innovative.md#kernelbase), [buildable.md](../../workflow/passes/2026-11-29-keystones/buildable.md#kernelbase).
