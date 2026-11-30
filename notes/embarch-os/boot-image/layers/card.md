# boot-image/layers: Above the sealed host, is the agent's world one guest disk, or does it get further layers?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/layers` |
| State | decided |
| Depends on | `kernel/family`, `kernel/base`, `permissions/root` |
| Unblocks | `boot-image/placement/journal`, `boot-image/placement/toolchains`, `boot-image/per-project`, `boot-image/build-site`, `boot-image/snapshots/when`, `boot-image/snapshots/workspace`, `boot-image/snapshots/retention`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/notice`, `boot-image/updates/trigger`, `boot-image/updates/rollback`, `boot-image/updates/version-skew`, `boot-image/workstation` |
| Recommended | F |

The shape of the agent's world above the sealed host: how many writable layers it has, and what a rollback does to the state it leaves. Every snapshot leaf builds on this answer, and since [round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines) the guest also holds the engineer's own work, so the shape decides what a rollback can reach. The leaf: [README.md](README.md); the Open item it answers: [01-image.md](../01-image.md#open) item 1.

## The options

The leaf's A and C keep their letters. **Both briefs added an option and both called it F**: the innovative brief's keeps F here, and the buildable brief's becomes G. The leaf's **B, a task layer** (innovation 2, buildability 3), **D, a layer per change** (3, 2), and **E, a layer per project** (2, 3) are left off: under F a task is a branch and a single change is a node the agent can step back over, which covers B and D without D's mid-chain drops, and the project split is [per-project](../per-project/card.md)'s question.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. One guest disk** | The sealed host and one writable guest disk; the agent's changes are its diff against the guest image, as [kernel/base](../../kernel/base/card.md) decided | Stock libvirt and one qcow2 disk; nothing to write | Since round 8 the engineer's work sits on the same disk, so every rollback reaches it; a rollback discards the state it leaves | 2 | 5 |
| **C. A guest per task** | Each task boots its own clone of the guest, several side by side | Parallel worlds for one agent; one task never inherits another's mess | Each clone needs its own identity (machine id, MAC, host keys), its own path to Core, its own digest and RAM for its own build on a 32 GB T480 (read from a search summary); 3 to 5 weeks across the task runner, the digest and the snapshot service (inference) | 3 | 3 |
| **F. The world as a tree of states** | The guest's disk is a tree of copy-on-write nodes. A snapshot freezes the current leaf into a node named by hash and starts a new leaf on it; **a rollback starts a new leaf on an older node and deletes nothing**; a fork starts two leaves on one node, each its own VM. Every result, flash and proposal names the node it came from; an accepted diff makes the next guest image a new root | The agent can return to any cited state without losing the one it left, so a fix made in passing is never lost to a rollback ([12-idea](../../12-idea-disposable-box.md#risks)); the engineer can boot the world behind any result. libvirt already records snapshots as a tree with branches, and an external snapshot makes the old file read-only and writes a new one ([libvirt snapshot XML](https://libvirt.org/formatsnapshot.html), as the innovative brief read it) | Pruning a middle qcow2 node is a merge, a copy, not a delete ([qemu-img](https://www.qemu.org/docs/master/tools/qemu-img.html)); a disk snapshot of a running guest is crash-consistent unless the guest agent freezes its filesystems; a node index the guest cannot rewrite; forks carry C's whole cost | 4 | 3 |
| **G. One system disk and one kept disk** | The guest has two disks: a **system disk**, the qcow2 overlay on the pinned guest image, the only thing snapshots and rollbacks touch and exactly the agent's diff; and a **kept disk** marked `snapshot='no'`, for what must outlive a rollback inside the guest: the engineer's trees, the test workspaces, the download cache | Two stock libvirt disk settings; `virt-diff` lists the system disk's changes as files, so `kernel/base`'s diff needs no new tool to be read ([virt-diff](https://libguestfs.org/virt-diff.1.html)); answers the round-8 problem with one attribute | A rollback still discards the state it leaves; whatever sits on the kept disk has no rollback at all, so its protection is git and a backup (inference) | 2 | 5 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's, except where a brief did not rate an option. **The buildable brief did not rate F, and the judge does: 3.** Without forks, F is G plus a snapshot service that keeps the branch it leaves and a record that names nodes, new code in more than one place; forks add C's work. **The innovative brief did not rate G, and the judge gives it 2**: a disk left out of snapshots is a known mechanism, newly applied to the agent's world. The briefs agree that one VM is the start and that something inside the guest must outlive every rollback; they differ on whether a rollback throws away the state it leaves.

## The innovative case

The question counts layers on the assumption that the world only goes forward or back; once it can fork ([kernel/family](../../kernel/family/card.md) E) and a rollback loses nothing, its history is a tree, not a stack. A tree answers B, C and D at once: a task is a branch, a second hypothesis is a sibling branch, and a single change is a node the agent can step back over. It needs no new storage mechanism: libvirt's snapshot tree and external snapshots are "freeze the node, write the leaf". For the agent a rollback stops being destructive; for the engineer, the node a result names is a machine they can boot and look at. No computer at a bench keeps the history of the agent's machine as a tree its results point into.

## The buildable case

G is one VM, one rollback scope, and the decided "diff it can propose" for free: the system disk's overlay is exactly what the agent changed against the pinned image. The kept disk answers the round-8 problem the leaf names, a reset that takes the engineer's work with it, with one XML attribute. B stays one external snapshot away once [processes/unit](../../processes/unit/card.md) says what a task is. C costs an identity reset per clone, lease routing per guest and a RAM rule nobody has measured on a T480; D needs a change detector outside the agent's root and a rule for changes that depend on each other, unproven. The first proof's rollback step is a revert of the system disk and a guest restart.

## Recommendation

**F** (recommended), **reached through G**: the first box's guest has G's two disks, and the system disk's snapshots are kept as a tree instead of being discarded on a revert; forks as second VMs come once a T480's RAM has been measured during a build. It is the most innovative option the buildable case cannot sink: that case's objections are to C's parallel clones and D's mid-chain drops, which F does not need at first, and its own pick is F's layout with one rule changed, a revert that keeps the branch it leaves. **What choosing it costs:** a snapshot service that keeps branches and a node index on the host that the guest cannot rewrite; pruning that copies blocks rather than deleting, which falls on [retention](../snapshots/retention/card.md); a chain that may read slower as it grows (inference, unmeasured); snapshots that are crash-consistent unless the guest agent freezes the guest's filesystems; and, for forks, C's identity reset, routing and RAM.

## Decision

Owner, 2026-11-29: **F, reached through G.** The guest's disk is a tree of copy-on-write states: a rollback starts a new branch on an older node and deletes nothing, and every result names the node it came from. The first box's guest has two disks, a system disk whose snapshots are kept as a tree and a kept disk for the engineer's trees, the test workspaces and the download cache; forks as second virtual machines come once the T480's RAM has been measured during a build.

## Open

1. **The node store's mechanism**, which no leaf holds ([questions.md](../../workflow/passes/2026-11-29-boot-image/questions.md#open) item 1(b)): libvirt external disk-only snapshots of a qcow2 system disk (a tree with branches; libvirt reverts external snapshots from 9.9.0 and deletes them from 9.0.0, so Debian 13's 11.3 and not Debian 12's 9.0, as the buildable brief read [libvirt NEWS](https://libvirt.org/news.html) and [packages.debian.org](https://packages.debian.org/search?keywords=libvirt-daemon&searchon=names&exact=1&suite=all&section=all)), or btrfs subvolumes (cheap deletes, space accounting, deltas). [bench-box/hardware/storage](../../bench-box/hardware/storage/card.md)'s buildable layout assumes a third, the guest's qcow2 with internal snapshots.
2. **How many guests a 32 GB T480 holds while one of them builds**, which forks need. Unmeasured.
3. **What a rollback does to the engineer's own system changes** (editor, shell settings) on the system disk: the kept disk holds their trees, not those (inference).
