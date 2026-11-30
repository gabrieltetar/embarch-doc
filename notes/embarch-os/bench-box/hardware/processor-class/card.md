# bench-box/hardware/processor-class: For the boxes after the first, an ARM single-board computer, a small x86 PC, or both?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/hardware/processor-class` |
| State | decided |
| Depends on | `kernel/family`, `kernel/base`, `drivers/pins`, `bench-box/role/duts-per-box` |
| Unblocks | `bench-box/hardware/enclosure`, `bench-box/hardware/storage` |
| Recommended | F |

What class of computer the bench boxes after the first one are. The first real box is a spare ThinkPad T480 and the first test runs on the T14 (round 8); Linux twice ([kernel/family](../../../kernel/family/card.md)) and one pinned definition for host and guest ([kernel/base](../../../kernel/base/card.md)) are decided, and with the pins on a USB chip ([drivers/pins](../../../drivers/pins/card.md)) a pin header no longer decides the class. The leaf: [README.md](README.md); the Open item it answers: [02-hardware.md](../../02-hardware.md#open) item 1, with item 2 (vendor tools per class) folded in as facts. [kernel/base](../../../kernel/base/card.md) Open item 1 asks the same question for the first box, which round 8 has since answered.

**Why it frames `enclosure` and `storage`**: the class decides what fits in the computer's case and how many drives it takes, so both depend on this card. The innovative brief has it depending on them, because F's rule puts the bench in the head and the record off the box; the judge keeps the rule here and lets those two cards decide how it is met.

## The options

The leaf's A, B and D keep their letters; F is the innovative brief's. The leaf's **C, both classes, one image each** (innovation 2, buildability 2), is left off as A's work on top of B's; its **E, x86 now and ARM later** (innovation 2, buildability 4), is B with the port left open, which is how the buildable brief picks B.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. An ARM single-board computer** | A Raspberry Pi 5-class board | Low power and size; Core already builds for Linux aarch64, and J-Link and nRF Util ship ARM64 Linux builds | A second, aarch64 build of host and guest; the HIL agent container's image is `x86_64` only; nRF Util's ARM64 build has no toolchain management; STM32CubeProgrammer has had a Linux Arm 64 package only since 2.23, command line only ([ST](https://blog.st.com/?p=42367)); a Pi 5's GICv2 leaves QEMU with KVM as the only hypervisor; NVMe needs a PCIe adapter ([Pi 5 brief](https://cdn.sparkfun.com/assets/9/9/0/d/e/raspberry-pi-5-product-brief.pdf)) | 2 | 2 |
| **B. A small x86 PC, an N100-class mini PC, with an ARM port left open** | The same `x86_64` images the T480 runs, from the one definition | VT-x, VT-d and EPT for KVM ([Intel N100](https://www.intel.com/content/www/us/en/products/sku/231803/intel-processor-n100-6m-cache-up-to-3-40-ghz/specifications.html)); a model one can buy again, so a reference box is a claim with evidence; the image's drivers for its network and storage are checked once | Tops out at 16 GB on one memory channel ([Intel](https://www.intel.com/content/www/us/en/products/sku/231803/intel-processor-n100-6m-cache-up-to-3-40-ghz/specifications.html)), the top of the decided range, and the guest's builds want most of it (inference); no battery, no screen | 1 | 4 |
| **D. Spare x86 laptops** | As the first box is | The same images; the battery rides through a short power cut and the screen and keyboard serve a repair at the bench (inference) | Each spare is a different model, so there is no one reference box to test, and the supply is whatever is lying around | 3 | 4 |
| **F. The computer is a replaceable part** | D, plus a rule: **nothing about the bench lives on the computer.** The pins, the gate, the face, the hub and the DUT's identity live in the bench head ([enclosure](../enclosure/card.md)), and everything unique the box writes is replicated off it ([storage](../storage/card.md)). Any x86-64 machine with hardware virtualisation that boots the image is a box; the T480 is the reference; replacing one is moving one USB cable and pairing again | Replace, upgrade or borrow the computer without rewiring or re-describing the bench. Laptops add a battery that turns a mains loss into a graceful stop, which matters because a kill, a crash or a power loss runs no safe-off ([hil/12-prevention.md](../../../../hil/12-prevention.md)) (inference: the host must watch its AC state), and a screen for the console [network/crosses](../../../network/crosses/card.md) keeps for repairs needing presence | One image must boot on many models, and beyond the reference they are "boots, not tested"; batteries kept full for years age and can swell (inference; a charge threshold under Linux on the T480 is unchecked); Core's signing key lives on the host's disk, so a new computer starts a new log and the report says so ([hil/06-report-and-publish.md](../../../../hil/06-report-and-publish.md)) | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate F, and the judge does.** F is 3: the class itself is D's (4), but "replaceable" leans on a bench head and on replication, which is [network/crosses](../../../network/crosses/card.md) E's later stage rather than the first box's. The briefs disagree on D's worth more than its numbers: the innovative brief rates the laptop's battery and screen as an arrangement no bench computer has (3), the buildable brief rates it buildable (4) but rejects it as a reference, since a reference must be a model one can buy again.

## The innovative case

The leaf asks which computer, as if the computer were the box. With the pins and the gate on a USB chip, the bench lives in the head and the computer becomes a commodity: any x86-64 machine that boots the image, replaced by moving one cable. Laptops are the best members of that class, not a stopgap: the battery is the box's power-loss buffer, the screen its presence console. x86-64 follows from decisions already made, since the HIL agent container is `x86_64` only and a Pi 5's GICv2 leaves QEMU as the only hypervisor on ARM; replaceable follows from [kernel/base](../../../kernel/base/card.md) F, one definition for any such machine.

## The buildable case

The T480 already forces the one definition to `x86_64` first, so an N100-class mini PC is the first box's image on a buyable model: no second architecture, no second vendor-tool matrix, the HIL agent container as it is, KVM on VT-x. A reference box has to be a model one can buy again, which spare laptops are not. ARM costs an aarch64 build of both images and of the HIL container (about 1–2 weeks, inference), a vendor-tool check per bench on ARM64 Linux, QEMU as the only hypervisor, and an NVMe adapter. The one risk in B is memory: 16 GB on one channel, measured on the T480 first.

## Recommendation

**F** (recommended), **with the T480 as the reference now and an N100-class PC admitted to the class** as the buyable reference when a box is bought. F's rule does not choose between a laptop and a mini PC; it says any x86-64 machine with virtualisation that boots the image is a box, and that nothing about the bench lives on it. So the buildable case's strongest point, that a reference must be buyable again, chooses which machine is the reference after the T480, not whether the computer is a part, and B sits inside F. **What choosing it costs:** one image tested on a reference and only booted elsewhere; the bench head and replication carrying everything the computer no longer holds; a new Core key, and a new log, whenever the computer is replaced; batteries to watch on laptops; and the 16 GB ceiling of an N100-class box measured against the T480's builds first.

## Decision

Owner, 2026-11-29: **F, the computer is a replaceable part.** Nothing about the bench lives on the computer: the pins, the gate, the face, the hub and the DUT's identity live in the bench head, and everything unique the box writes is replicated off it. Any x86-64 machine with hardware virtualisation that boots the image is a box; the T480 is the reference now, and an N100-class PC is admitted as the buyable reference.

## Open

1. **Whether 16 GB is enough for the guest's builds**, measured on the T480 before an N100-class box is bought.
2. **T480 facts read from search summaries**: its memory ceiling, VT-d, and a battery charge threshold under Linux, to be read from the machine or Lenovo's page.
3. **The vendor flashing tools each bench needs on ARM64 Linux**, if the ARM port is taken up ([02-hardware.md](../../02-hardware.md#open) item 2).
4. **The same question is open in** [apps/02](../../../apps/02-builds.md#open) item 1 and [16-idea](../../../16-idea-builds-from-a-commit.md#open) item 6. Whether those link this card is left to the owner's session.
