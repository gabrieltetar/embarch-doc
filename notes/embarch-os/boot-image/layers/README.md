# boot-image/layers: the layers above the sealed host

**Above the sealed host image, is the agent's world one guest disk, or does it get further layers, such as one per task?**

## What the owner's decisions already fix

- **Linux twice**: a host kernel owns the bench, the agent's world is a virtual machine with its own kernel ([kernel/family](../../kernel/family/card.md)).
- **The agent is root of its VM, nobody is root of the host**, which changes only by an image the person approves ([permissions/root](../../permissions/root/card.md)).
- **Two images from one pinned definition**: a sealed host and a guest; **what the agent changes in its guest is kept as a diff it can propose** ([kernel/base](../../kernel/base/card.md)).
- **The engineer works inside the agent's VM, as in WSL today**, and the box may host development ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).
- **The unit of work is kept open** until hand-off from the main PC has been tried ([processes/unit](../../processes/unit/card.md)).

## The facts that bear on it

- [01-image.md](../01-image.md#bench-box) recommended two layers, a base the agent cannot change and a layer it owns. Under the decisions above the base is the host image and the agent's layer is the guest (inference).
- QEMU disk images form a chain: a backing file under one or more overlays, the top one the "active layer" QEMU writes; an external snapshot adds an overlay, live or offline; `block-commit` merges an overlay down, `block-stream` copies backing data up ([QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html)).
- A libvirt disk can be marked `snapshot='no'` so it takes no part in snapshots ([libvirt domain XML](https://libvirt.org/formatdomain.html)).
- A btrfs snapshot first shares every data block with its original, and snapshots are not recursive: a nested subvolume is left out ([btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html)).
- The notes already float a snapshot per task, discarded on success, and branching snapshots ([02-snapshots.md](../02-snapshots.md#ideas)), and a per-project image ([01-image.md](../01-image.md#ideas)).
- **Inference**: since round 8 the guest also holds the engineer's own work, so a layer reset per task cannot be where that work lives.

## The options

- **A. One guest disk.** The sealed host and one writable guest; the agent's changes are its diff against the guest image, as `kernel/base` decided.
- **B. A task layer.** A throwaway overlay on the guest for each task, dropped when the task ends (kept on failure, for a look).
- **C. A guest per task.** Each task boots its own clone of the guest from a snapshot, several side by side, each a VM.
- **D. A layer per change.** Each install or config change the agent makes is its own overlay, so one change can be dropped, or proposed as a diff, on its own.
- **E. A layer per project** between the guest image and the work, holding that project's toolchains ([boot-image/per-project](../per-project/README.md) asks the project split itself).

## Source

[01-image.md](../01-image.md#open), Open item 1: whether the box has two layers (base and agent) or more, for example a third layer per task.

The decision card: [card.md](card.md).
