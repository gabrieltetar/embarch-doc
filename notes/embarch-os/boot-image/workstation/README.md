# boot-image/workstation: images on the engineer's own computer

**Does the workstation run EmbArchOS's images at all, or only a layer installed on the engineer's own OS?**

## What the owner's decisions already fix

- **One OS, two roles, the bench box first** ([round 4](../../01-interview.md#round-4-the-fork)).
- **The first test hosts EmbArchOS on the owner's main PC, a Lenovo T14; the first real bench box is a spare T480** ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).
- **The engineer works inside the agent's VM, as in WSL today**; at a box worked alone, a desktop on the host is the person's window into that VM, and the agent never runs on the host ([round 10](../../01-interview.md#round-10-working-at-the-box-alone), which revises [round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)'s sealed host; [permissions/root](../../permissions/root/card.md)).
- **Two images from one pinned definition: a sealed host and a guest** ([kernel/base](../../kernel/base/card.md)); whether the base is the same on both roles is that card's Open item 4.

## The facts that bear on it

- EmbArch is built for **Windows with WSL2, and Linux** ([goals](../../../goals/00-goals.md)), so the engineer's computer already has an OS the engineer chose.
- The note's inference: EmbArchOS on the workstation is more likely a layer installed on it than an image that replaces it ([01-image.md](../01-image.md#workstation)). Recommended for the first proof: any computer with the suite's client side and a pipeline client can hand the box work ([workstation/01-role.md](../../workstation/01-role.md#ideas)).
- The HIL notes' agent boundary on a workstation is a dev container, or a WSL distro of its own with interop off, since WSL interop lets any Linux user start Windows processes as the Windows user ([hil/12](../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot), inferred there).
- The person's devices hold copies of the two logs and steer by appending signed objects ([ui/surface](../../ui/surface/card.md)).
- **Inference**: on a Windows machine a host image cannot be the machine's OS without replacing Windows. Whether the guest image runs there is partly checked: `wsl --import` takes a tar file, so the guest needs a tar form to become a WSL distro ([WSL custom distributions](https://learn.microsoft.com/en-us/windows/wsl/use-custom-distro)); nested virtualization in WSL 2 is on by default on Windows 11 ([WSL configuration](https://learn.microsoft.com/en-us/windows/wsl/wsl-config)); and on the machine the buildable brief was written on, `/dev/kvm` exists in WSL2 with QEMU 8.2.2 and libvirt 10.0.0 installed (read on that machine, 2026-11-29). Running the guest image either way is untried. (Updated by the judge from both briefs; this line first said it was unchecked.)

## The options

- **A. No image.** The suite's client side and a pipeline client, installed on the engineer's OS.
- **B. The guest image only.** The agent's world runs as a VM or a WSL distro on the engineer's OS, which plays the host's part, without the seal.
- **C. Both images, nested.** The host image runs as a VM on the engineer's machine, with the guest inside it (inference: one reading of the T14 first test).
- **D. The full image as the machine's OS**, replacing the engineer's, on a machine given over to it.

## Source

[01-image.md](../01-image.md#open), Open item 5: whether the workstation runs an image at all, or only a layer on the engineer's OS. The same question: [workstation/01-role.md](../../workstation/01-role.md#open), Open item 1.

The decision card: [card.md](card.md).
