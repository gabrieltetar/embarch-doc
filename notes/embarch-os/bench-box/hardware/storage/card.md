# bench-box/hardware/storage: What storage does the box use, by type and by layout across drives?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `bench-box/hardware/storage` |
| State | decided |
| Depends on | `kernel/base`, `network/crosses`, `bench-box/hardware/processor-class` |
| Unblocks | — |
| Recommended | F |

What the box stores on, and where the line falls between what the agent may destroy and what must survive. The box rolls back ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)); a sealed host image sits in two slots beside a guest image ([kernel/base](../../../kernel/base/card.md)); Core's logs are the journal ([filesystem/memory](../../../filesystem/memory/card.md)); and two signed logs replicate whenever the other side is reachable ([network/crosses](../../../network/crosses/card.md)). The size is measured once snapshots are designed. The leaf: [README.md](README.md); the Open item it answers: [02-hardware.md](../../02-hardware.md#open) item 4, its type and layout half.

## The options

The leaf's C, D and E keep their letters; F is the innovative brief's. The leaf's **A, a microSD card** (innovation 1, buildability 2), and **B, on-board eMMC** (innovation 1, buildability 2), are left off: both belong to ARM boards and the cheapest mini PCs, which [processor-class](../processor-class/card.md) does not recommend, and a microSD card is a poor fit for many small writes and snapshots ([02-hardware.md](../../02-hardware.md#storage), inference).

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **C. One SSD** | Laid out as (inference): space for the host's two slots (the first proof runs one stock host), a host data partition for Core's store, the task log, the result objects and the keys, and a partition holding the guest's qcow2 image with its internal snapshots; the guest's workspaces and build caches stay inside the guest image, in rollback scope | The drive the T480 already has; stock partitioning; every partition maps to one owner, the host's, Core's or the agent's | A runaway build or a broken guest filesystem is fenced only by a partition boundary; nothing leaves the box until replication runs | 1 | 5 |
| **D. Two drives** | One for the host's two slots and Core's store, one for the guest, workspaces and build caches | The guest's writes on a device of their own | A part to buy and fit: the T480's WWAN slot can take a second drive, exclusive with WWAN ([Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary); a mini PC may have one M.2 slot (inference) | 2 | 3 |
| **E. C or D, holding a bounded window** | The signed logs replicate every result off the box, so local storage keeps only recent evidence | Local storage becomes a cache of a replicated record; answers the risk that the offline queue fills the box ([13-idea](../../../13-idea-plans-run-reasoning-waits.md#risks)) | Needs replication, [network/crosses](../../../network/crosses/card.md) E's later stage; a retention rule that never sweeps evidence not yet replicated (Core already sweeps captures past 50 runs, never an unpublished run's, [hil/03-test.md](../../../../hil/03-test.md#a-run)) | 3 | 3 |
| **F. Two drives split by trust, and nothing unique on the box** | The main SSD holds the host's two sealed slots, Core's store and the logs. A second SSD, in the T480's WWAN slot if it takes one, holds the guest, its workspaces and build caches, and is **wholly disposable**: it can be wiped and rebuilt from the guest image and the replicated logs at any time. With E's window, **nothing the box writes exists only on the box once replication has run** | A runaway build that fills a disk, or a filesystem the agent breaks, cannot reach Core's store or the logs (inference: the guest sees only the block device the hypervisor gives it); the box is disposable down to its drives; on one SSD, F is C with the same trust line | The WWAN slot's form factor and interface are unconfirmed (search summaries); a second drive to buy; a drive that dies before the next copy loses the latest results, so replication lag is the window of loss | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate F, and the judge does.** F is 3: on one SSD it is C (5), the second drive is D (3), and "nothing unique" waits on replication. The briefs agree on the trust line, host and Core's store apart from the guest; they differ on whether a second drive is the target or a later option.

## The innovative case

The leaf sorts drives by size and type; under [permissions/root](../../../permissions/root/card.md) E and [network/crosses](../../../network/crosses/card.md) E, the split that matters is what the agent may destroy against what must survive, and whether anything survives only on the box. The agent is root of its guest, so with the guest on its own device a runaway build cannot reach Core's store. Because every result replicates, the bounded window also answers the offline-queue risk: it fills only during an outage, the one time the queue matters, and a rule says what is dropped first, build caches before evidence. It completes [processor-class](../processor-class/card.md) F: with the bench in the head and the record off the box, the computer and its drives are parts.

## The buildable case

One SSD is the drive the T480 already has, partitioned so that every partition maps to one owner: the host's slots, a host data partition for Core's store, the task log, the result objects and the keys, and the guest's qcow2 with its internal snapshots. The guest's workspaces and build caches stay inside the guest image until the boot-image pass decides otherwise. A second drive needs a part checked against the machine and a layout across two drives in the image definition; a window needs replication and a retention rule that never sweeps unreplicated evidence. Both stay open, and neither changes the partition map's owners.

## Recommendation

**F** (recommended), **reached through C**: the first box draws F's trust line as C's partitions on its one SSD; the second drive takes the guest partition's place when it is bought and the WWAN slot is confirmed; the bounded window replaces "keep everything" once results replicate. It is the most innovative option the buildable case cannot sink: that case's pick is F's layout on one drive, with the same owners on the same side of the line. **What choosing it costs:** a second drive, and the T480's WWAN-slot facts confirmed against the machine; a layout across two drives in the image definition; replication before "nothing unique" holds; a retention rule that drops caches before evidence; and, until the boot-image pass decides, build caches lost with every guest rollback.

## Decision

Owner, 2026-11-29: **C, one SSD.** Space for the host's two slots, a host data partition for Core's store, the task log, the result objects and the keys, and a partition holding the guest's image and its snapshots. F, two drives split by trust with nothing unique on the box, reached through C, was recommended and not taken.

## Open

1. **The size**: measured once snapshots are designed ([02-hardware.md](../../02-hardware.md#open) item 4, its size half).
2. **The boot-image pass's `boot-image/snapshots/retention`, `boot-image/snapshots/workspace` and `boot-image/snapshots/build-cache` leaves**, not yet carded: how many snapshots are kept, and whether workspaces and build caches survive a rollback.
3. **The T480's WWAN slot**: which form factor and interface a second SSD takes there. Software cannot tell: the firmware lists no such slot and no WWAN card is fitted ([t480-measured](../../t480-measured.md#the-machine)); it needs a look under the bottom cover.
