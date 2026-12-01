# boot-image/per-project: one guest image, or one per project

**Does one guest image serve every firmware project on the box, or does each project get a guest image of its own?**

## What the owner's decisions already fix

- **The box builds from a commit** ([round 4](../../01-interview.md#round-4-the-fork)) and **may host development too** ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).
- **Images from one pinned definition at a commit, every result naming the OS commit beside the firmware commit** ([kernel/base](../../kernel/base/card.md)).
- **The owner's bench first**: one engineer, one Core, one machine ([round 3](../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The first real box is a spare ThinkPad T480** ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## The facts that bear on it

- The note's own idea: **a box dedicated to one project carries only that project's toolchains, which keeps it small** ([01-image.md](../01-image.md#ideas), inference).
- The vendor flashers are Core's and sit on the host ([kernel/family](../../kernel/family/card.md)), so what differs per project in the guest is its toolchains and tools (inference).
- Zephyr's published container images carry the toolchains for all supported architectures in one image ([zephyrproject-rtos/docker-image](https://github.com/zephyrproject-rtos/docker-image)).
- The T480 takes up to 32 GB of RAM in two slots and one drive in its main bay, a 2.5-inch SATA drive or an M.2 2280 drive; a second M.2 drive fits only in the WWAN slot ([Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF); read from search summaries, to be confirmed on the sheet).
- **One project takes 3.9 GB of disk and a 37–44 s clean build**, measured on the first box with the dev-bench firmware ([bench-box/t480-measured.md](../../bench-box/t480-measured.md#building-in-a-guest)).

## The options

- **A. One image for every project**, carrying every toolchain the owner's projects need.
- **B. One image per project**, carrying only that project's toolchains; the box boots the guest for the project at hand.
- **C. One shared guest image plus a layer per project** (its toolchains, its module tree) on top ([boot-image/layers](../layers/README.md), option E).
- **D. The project defines its guest.** The firmware repo carries its guest definition, or names a container image, so the firmware commit and the OS commit together name the whole build environment.
- **E. One guest, a container per project inside it.**

## Source

[01-image.md](../01-image.md#open), Open item 4: whether one image serves every project, or each project gets its own.

The decision card: [card.md](card.md).
