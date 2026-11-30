# boot-image/placement/toolchains: where the firmware toolchains live

**Where do the firmware toolchains live: in the sealed host image, in the guest image the definition pins, or in the agent's own layer where it installs them freely?**

## What the owner's decisions already fix

- **The box builds from a commit, so every result traces back to source** ([round 4](../../../01-interview.md#round-4-the-fork)).
- **Images from one pinned definition; every result names the OS commit beside the firmware commit; the agent's guest changes are a diff it can propose** ([kernel/base](../../../kernel/base/card.md)).
- **The host owns the bench**: Core and the vendor flashers run there ([kernel/family](../../../kernel/family/card.md)); **the agent is root of its VM** ([permissions/root](../../../permissions/root/card.md)).
- **The engineer may develop on the box, inside the agent's VM** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## The facts that bear on it

- `embarch-api` runs a configured build command as an argv array and builds the tree the session is in; `run_study` sends Core the commit, the dirty state and the `west` version **as claims** ([apps/02-builds.md](../../../apps/02-builds.md#todays-build-path), from [embarch-api/spec.md](../../../../../embarch-api/spec.md)).
- Core's signed record carries the build's commit, dirty state and toolchain as claims, apart from what Core observed ([hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 1).
- The HIL notes put firmware builds inside the agent's boundary, which therefore needs the toolchain ([hil/12](../../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot)).
- Zephyr publishes container images holding the Zephyr SDK with toolchains for all supported architectures ([zephyrproject-rtos/docker-image](https://github.com/zephyrproject-rtos/docker-image)); the SDK ships `linux-x86_64` and `linux-aarch64` bundles ([sdk-ng releases](https://github.com/zephyrproject-rtos/sdk-ng/releases)).
- Recommended in [03-updates.md](../../03-updates.md#ideas): **pinned toolchains per project**, never moved by an update unless the project asks. The same question from the apps side: [apps/02-builds.md](../../../apps/02-builds.md#open), Open item 4.

## The options

- **A. In the host image.** Toolchains sealed with Core; builds run as a host service the agent asks for, so the host observes the build (inference).
- **B. In the guest image.** Pinned by the definition and moved only by a signed guest image; a toolchain the agent adds is a diff it proposes.
- **C. In the agent's layer.** The agent installs and updates toolchains freely, and each result records the one it used.
- **D. Pinned by the project.** The firmware repo names its toolchain (SDK version, manifest or container image), and the box fetches that exact set into a cache outside both images.
- **E. A build container per project inside the guest**, from the vendor's or Zephyr's published image.

## Source

[01-image.md](../../01-image.md#open), Open item 2 (the toolchains as a choice for the base), and [03-updates.md](../../03-updates.md#open), Open item 1 (whether toolchains are base or the agent's layer).

The decision card: [card.md](card.md).
