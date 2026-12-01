# bench-box/hardware/processor-class: ARM or x86 for the boxes after the first

**For the bench boxes after the first: an ARM single-board computer, a small x86 PC, or both?**

## What the owner's decisions already fix

- **The first real box is a spare ThinkPad T480, an x86 laptop; the first test runs on the owner's main PC, a T14** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)). This leaf is for the boxes after it.
- **8–16 GB of RAM, sized by builds on the box** ([round 4](../../../01-interview.md#round-4-the-fork)); **no NPU or GPU**, since the model is in the cloud ([round 1](../../../01-interview.md#round-1-method-scope-layout-model)).
- **Linux twice**: a host kernel owns the bench, the agent's world is a VM ([kernel/family](../../../kernel/family/card.md)).
- **The pins reach the DUT through a chip on the box's USB** ([drivers/pins](../../../drivers/pins/card.md)), so a pin header no longer decides the class (that card's Open item 5).
- **Host and guest images are built from one pinned definition at a commit** ([kernel/base](../../../kernel/base/card.md)).

## The facts that bear on it

- **Core delegates flashing to the vendor's own tool for parts probe-rs does not model** ([embarch.md](../../../../../embarch.md) §3): a class with no build of that tool cannot flash those parts.
- **Gathered on [kernel/base](../../../kernel/base/card.md), Open item 1**: Core builds for Linux aarch64; J-Link and nRF Util ship ARM64 Linux builds; nRF Util's ARM64 support is Tier 1 without toolchain management; the Zephyr SDK ships an aarch64 host; the HIL agent container's image is `x86_64` only; a Pi 5's GICv2 rules out Firecracker and Cloud Hypervisor, leaving QEMU with KVM; an N100 has VT-x and VT-d.
- **STM32CubeProgrammer added a Linux Arm 64-bit package in 2.23, command line only** ([ST blog](https://blog.st.com/?p=42367), [ST system requirements](https://dev.st.com/stm32cube-docs/prog/2.23.0/en/docs/markup/CubeProg_How_To_Start/CubeProg_System_Requirements.html)); before it, Linux was x86 only ([ST community](https://community.st.com/t5/stm32cubeprogrammer-mcus/support-for-arm-linux/m-p/285911/highlight/true)).
- **A Raspberry Pi 5 comes with up to 16 GB of LPDDR4X, a PCIe 2.0 x1 interface that needs an adapter for NVMe, a microSD slot and Gigabit Ethernet** ([product brief](https://cdn.sparkfun.com/assets/9/9/0/d/e/raspberry-pi-5-product-brief.pdf)).
- **The T480 takes up to 32 GB of DDR4 in two SO-DIMM sockets** ([Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF)), and the first box has two 16 GB modules fitted; its firmware reports 32 GB as the maximum ([bench-box/t480-measured.md](../../t480-measured.md#the-machine)).
- **Build time is measured for the T480 only**: a clean dev-bench build takes 37–44 s in a guest ([bench-box/t480-measured.md](../../t480-measured.md#building-in-a-guest)); slower on an ARM board is an inference ([02-hardware.md](../../02-hardware.md#the-two-classes)).

## The options

- **A. An ARM single-board computer.**
- **B. A small x86 PC**, an N100-class mini PC.
- **C. Both, one image per class**, from the one definition.
- **D. Spare x86 laptops**, as the first box is: a battery, a screen and a keyboard for repair at the bench.
- **E. x86 now, ARM later**, as a port once each bench's vendor tools are checked on it.

## Links

- Source note: [bench-box/02-hardware.md](../../02-hardware.md#open), Open item 1; item 2 (vendor tools per class) is folded in above as facts.

The decision card: [card.md](card.md).
