# bench-box: the hardware

**Status:** draft, 2026-11-29.

What class of computer the bench box is. Only its memory is decided; the processor family, storage, ports and power are open. **Every claim about a particular board or vendor tool below is an inference, to be checked on hardware.**

## Decided

- **One small box at the bench** (owner, [round 1](../01-interview.md#round-1-method-scope-layout-model)).
- **The first real box is a spare Lenovo ThinkPad T480**, an x86 laptop, and **the first test hosts EmbArchOS on the owner's main PC, a Lenovo T14** (owner, [round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)). Item 1 below stays open for the boxes after it. **On the main PC, the first test runs EmbArchOS in a virtual machine under Windows**, with the agent's machine nested inside it (owner, 2026-11-29, [boot-image/workstation](../boot-image/workstation/card.md)). Since dropped: the T480 covers that first test ([embarch-os decision 53](../../../embarch-os/decisions.md)).
- **It builds firmware from a commit, which sizes it at 8–16 GB of RAM** ([round 4](../01-interview.md#round-4-the-fork)).
- **The model is in the cloud**, so the box needs no neural processing unit (NPU, a chip for running models) and no GPU for the agent ([round 1](../01-interview.md#round-1-method-scope-layout-model)).
- **Its own pins are wired to the DUT** ([round 5](../01-interview.md#round-5-the-box-on-its-own)), which favours a board that exposes general-purpose input/output (GPIO) pins.
- **The computer is a replaceable part**: any x86-64 machine with virtualisation that boots the image is a box, nothing about the bench lives on it; the T480 is the reference, an N100-class PC the buyable one (owner, 2026-11-29, [bench-box/hardware/processor-class](hardware/processor-class/card.md)).
- **One SSD**, partitioned for the host's slots, a host data partition and the guest; F, two drives split by trust, was recommended and not taken (owner, 2026-11-29, [bench-box/hardware/storage](hardware/storage/card.md)).
- **A bench head at the DUT, with a self-describing adapter card per DUT design**; the computer sits anywhere on one USB cable (owner, 2026-11-29, [bench-box/hardware/enclosure](hardware/enclosure/card.md)).
- **Any link carries the logs, and the box's radio is part of the bench record**; the first box is on Ethernet only, its radio off and recorded so (owner, 2026-11-29, [bench-box/hardware/network-link](hardware/network-link/card.md)).

## The two classes

Left open; the trade-offs are inference.

| | ARM single-board computer | Small x86 PC |
|---|---|---|
| Example class | A Raspberry Pi 5-class board | An N100-class mini PC |
| Pins for the DUT | **On the board** | Need an add-on: a USB GPIO adapter or a small microcontroller board |
| Vendor flashing tools | **Inference, to be checked**: some vendors ship no arm64 Linux build | Inference: the widest Linux support |
| Zephyr toolchains | Inference: the Zephyr SDK ships arm64 Linux hosts; to be checked per vendor | Inference: supported everywhere |
| Build time | Inference: slower per build | Inference: faster per build |
| Storage | Often a microSD card or an add-on NVMe drive | Usually an NVMe drive inside |
| Power | Low, often USB-C | Higher, a barrel or USB-C supply |

**The deciding question is the vendor tools.** Core delegates flashing to the vendor's own tool for parts probe-rs does not model ([embarch.md](../../../embarch.md) §3), so a box whose processor family has no build of that tool cannot flash those parts.

## Storage

Inference, to be sized: the toolchains for one vendor workspace, the build directories, the bench record, and room for **snapshots**, because the box rolls back ([boot-image/02-snapshots.md](../boot-image/02-snapshots.md)). A microSD card is a poor fit for many small writes and snapshots (inference); a solid-state drive is the recommended floor.

## Ports

- **USB**: one port each for the debug probe, the DUT's serial console, the dev-bench board when there is one, and an instrument; four is the floor for a simple bench (inference, from the [Core spec](../../../embarch-core/spec.md)'s diagram).
- **Ethernet**: recommended over Wi-Fi for the remote pipeline and the model link, which the box cannot work without for reasoning.
- **The pins**: [03-instrument-pins.md](03-instrument-pins.md).

## Power

Recommended: the box and the DUT do not share a supply, so a DUT fault cannot reset the box. **Whether the box can switch the DUT's power** is an idea in [03-instrument-pins.md](03-instrument-pins.md).

## Ideas

- **A reference box**: one named board the owner tests, so "EmbArchOS runs on it" is a claim with evidence (recommended).
- **Both classes, one image per class**, chosen by which vendor tools a bench needs (inference: doubles the image work).
- **A microcontroller board as the box's pin expander**, so an x86 box gains pins the same way an ARM box has them (inference).

## Open

1. Carded → [bench-box/hardware/processor-class](hardware/processor-class/card.md): ARM single-board computer or small x86 PC, or both.
2. Whether the vendor flashing tools the owner's benches need have builds for the chosen processor family (to be checked, not assumed).
3. How much RAM is enough: 8 GB or 16 GB, measured on a real build.
4. Carded → [bench-box/hardware/storage](hardware/storage/card.md): Storage size and type, measured once snapshots are designed.
5. Carded → [bench-box/hardware/network-link](hardware/network-link/card.md): Ethernet only, or Wi-Fi allowed.
6. Carded → [bench-box/hardware/enclosure](hardware/enclosure/card.md): Whether the box sits in an enclosure with the DUT, or beside it.
