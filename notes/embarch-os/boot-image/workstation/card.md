# boot-image/workstation: Does the workstation run EmbArchOS's images, or only a layer on the engineer's own OS?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/workstation` |
| State | draft |
| Depends on | `kernel/base`, `network/crosses`, `ui/surface`, `boot-image/layers`, `boot-image/build-site` |
| Unblocks | — |
| Recommended | E |
| Needed by | after the first proof |

What EmbArchOS is on the engineer's normal computer, its second role. The engineer already chose that computer's OS, Windows with WSL2 or Linux ([goals](../../../goals/00-goals.md)), and its work is not disposable; the owner's first test hosts EmbArchOS on the main PC, a T14, before the T480 becomes the box ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)). The leaf: [README.md](README.md); the Open item it answers: [01-image.md](../01-image.md#open) item 5.

## In plain words

Besides the first test, what does your main PC run of EmbArchOS: only the tools that talk to the box, the agent's machine, or the whole box nested inside?

- **A, tools only:** your PC keeps its own system and only runs the programs that talk to the box.
- **B, the agent's machine:** your PC runs the same machine the box's agent works in, on top of your own system.
- **C, the whole box, nested:** your PC runs the box's full setup in a virtual machine with the agent's machine inside it; this is how the first test runs.
- **E, one agent machine on both:** your PC and the box run the same agent machine, and a working state on one can be sent to the other.

## The options

The leaf's A, B and C keep their letters; E is the innovative brief's. The leaf's **D, the full image as the machine's OS** (innovation 2, buildability 4), is left off: on a machine given over to it, it is a bench box, not a workstation.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. No image** | The suite's client side and a pipeline client on the engineer's OS: the task route and `embarch-ui` through the tunnel, as [ui/surface](../../ui/surface/card.md) and [network/crosses](../../network/crosses/card.md) decided for the first box | Today's suite, a WireGuard client and a browser; nothing replaces or seals the engineer's OS | Installing a client; the two roles share nothing below the suite | 1 | 5 |
| **B. The guest image only** | The agent's world runs as a VM or a WSL distro on the engineer's OS, which plays the host's part, without the seal | The same agent world on both roles; round 8 already puts the engineer inside the agent's VM, as in WSL today | `wsl --import` takes a tar file ([WSL custom distributions](https://learn.microsoft.com/en-us/windows/wsl/use-custom-distro)), so the guest needs a tar form and WSL's own setup; interop must be off for the HIL boundary ([hil/12](../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot)); Core's port has to be reachable from it | 3 | 3 |
| **C. Both images, nested** | The host image runs as a VM on the engineer's machine, with the guest inside it | Nested virtualization in WSL 2 is on by default on Windows 11 ([WSL configuration](https://learn.microsoft.com/en-us/windows/wsl/wsl-config)); on the machine the buildable brief was written on, `/dev/kvm` exists in WSL2 with QEMU 8.2.2 and libvirt 10.0.0 installed; the only way to run the box's images on the T14 first test | The probes reach the nested host through two USB hops, untried; libvirt 10.0 is below the 11.0 that read-only virtiofs needs (read from a search summary) | 3 | 3 |
| **E. One guest on both roles, and its worlds travel** | The workstation runs the guest image (B) from the same definition as the box. Since both start from the same image, a world node on the workstation can be sent to the box as a delta over that image, and back, as an object named by hash. The engineer's agent can hand the box "this commit, and the world I built it in" for an exploratory run, while evidence builds still run sealed on the box ([build-cache](../snapshots/build-cache/card.md)) | The box can reproduce the engineer's environment exactly, and the engineer can pull the world behind a failing result onto their laptop to look at it; "one OS, two roles" becomes literal at the layer the engineer touches | B's costs; a WSL distro lives in a virtual disk, so a node's delta has to be file-level, and `btrfs send` needs btrfs on both ends (inference); a world from the workstation may hold the engineer's secrets, so a strip rule is needed | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate E, and the judge does: 2**: B (3) plus deltas of a world between two platforms with different disk formats, which nobody has tried. The briefs agree that nothing seals or replaces the engineer's own OS, and that the T14 first test needs the box's images on the main PC; they differ on whether the workstation's own design carries an image at all.

## The innovative case

Round 8 put the engineer inside the agent's VM, so the workstation already lives in a guest-shaped world; giving it the same guest image costs little and makes "one OS, two roles" literal. The sealed host stays a property of the bench box: the workstation has no bench to protect behind it. Worlds that move as deltas are `network/crosses` applied to machine state: an object named by hash, carried by the log. A failing result on the box becomes "open this world on my laptop", which no bench computer offers.

## The buildable case

Round 8 put the first test on the owner's main PC, so there the box's images run as nested VMs: that is the bench-box role hosted on the workstation for a test, not the workstation's design, and it is the only place C is needed. Once the T480 is the box, the workstation needs only the client side. Nothing replaces or seals the engineer's own OS, which holds work that is not disposable. B as the workstation's design needs a guest that also boots as a WSL distro, interop off and a path to Core, 1 to 2 weeks (inference); C's double USB path is unproven.

## Recommendation

**E** (recommended), **reached through A, with C only for the T14 first test**: the workstation role starts as the client side; the first test runs the box's images nested on the main PC; the guest image runs on the workstation once CI builds it ([build-site](../build-site/card.md)) in a WSL-importable form, and worlds travel as deltas once the box's nodes are named. It is the most innovative option the buildable case cannot sink: that case objects to sealing the engineer's OS and to C as a design, and E does neither; its B costs are E's first step. **What choosing it costs:** a guest image in a tar form WSL imports as well as a VM disk; interop off in that distro; a file-level delta format between two disk formats; a rule that strips the engineer's secrets from a world before it travels; and nested virtualization's speed, unmeasured, on the T14.

## Decision

Owner, 2026-11-29, on the first test only: **EmbArchOS runs in a virtual machine on the main PC's Windows, with the agent's machine nested inside it** (C, for that test). It needs nested virtualisation and the probe's USB passed into the virtual machine, both untried (inference). What the workstation runs after the first test is not yet asked.

Owner, 2026-12-02 ([round 12](../../01-interview.md#round-12-the-proposal-accepted-three-of-its-open-items-answered)): **that first test is dropped**, since the T480 covers it and the DK milestone proves the flash there. The card stays a draft for what the main PC runs.

## Open

1. **The same question elsewhere**: [workstation/01-role.md](../../workstation/01-role.md#open) item 1 and [kernel/base](../../kernel/base/card.md) Open item 4 (whether the base is the same on both roles), to be taken as one decision with this card; whether they link it is left to the owner's session.
2. **Nested KVM's speed for a Zephyr build** on the T14, and the probes' two USB hops for the first test. Unmeasured, untried.
3. **Whether the machine the buildable brief read is the T14**: inference there.
