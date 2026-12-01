# bench-box/hardware/storage: the box's storage type and layout

**What storage does the box use, by type and by layout across drives? Its size is measured once snapshots are designed.**

## What the owner's decisions already fix

- **The box is disposable and rolls back** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **A sealed host image in two slots, checked block by block, and a guest image, built from one definition**; the first proof runs a stock host and guest ([kernel/base](../../../kernel/base/card.md)).
- **Core's logs are the journal** and survive every rollback ([filesystem/memory](../../../filesystem/memory/card.md)).
- **Two signed logs, replicated whenever the other side is reachable** ([network/crosses](../../../network/crosses/card.md)).

## The facts that bear on it

- **What a rollback must never undo** sits outside the agent's layer: evidence, journal, pairing keys, Core's store, approvals, the queue ([boot-image/02-snapshots.md](../../../boot-image/02-snapshots.md#bench-box)).
- **The T480 has one M.2 2280 slot for storage, its PCIe 3.0 x4 SSD run at x2, and its WWAN slot can take a second SSD, exclusive with WWAN** ([Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary). On the machine itself the SSD links at PCIe 3.0 x2, and the WWAN slot is invisible to software, so the second SSD is still unconfirmed ([bench-box/t480-measured.md](../../t480-measured.md#the-machine)).
- **A Raspberry Pi 5 boots from microSD and reaches NVMe through a PCIe adapter** ([product brief](https://cdn.sparkfun.com/assets/9/9/0/d/e/raspberry-pi-5-product-brief.pdf)).
- **A microSD card is a poor fit for many small writes and snapshots** (inference, [02-hardware.md](../../02-hardware.md#storage)).
- **How many snapshots are kept, and for how long**, is open ([boot-image/02](../../../boot-image/02-snapshots.md#open) item 3); **one project takes 3.9 GB**, measured on the first box ([bench-box/t480-measured.md](../../t480-measured.md#building-in-a-guest)).
- **The offline queue can fill the box's storage** during a long outage (a named risk, [13-idea](../../../13-idea-plans-run-reasoning-waits.md#risks)).

## The options

- **A. A microSD card.**
- **B. On-board eMMC.**
- **C. One SSD**, SATA or NVMe, with the host's slots and the guest on partitions.
- **D. Two drives**: one for the host's two slots and Core's store, one for the guest, workspaces and build caches.
- **E. C or D, holding a bounded window**: the signed logs replicate every result off the box, so local storage keeps only recent evidence.

## Links

- Source note: [bench-box/02-hardware.md](../../02-hardware.md#open), Open item 4 (type and layout; size is a measurement).

The decision card: [card.md](card.md).
