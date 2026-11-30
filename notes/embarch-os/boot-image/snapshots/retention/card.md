# boot-image/snapshots/retention: How many snapshots does the box keep, and for how long?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/snapshots/retention` |
| State | decided |
| Depends on | `boot-image/layers`, `boot-image/snapshots/when`, `boot-image/placement/journal`, `boot-image/snapshots/build-cache`, `bench-box/hardware/storage` |
| Unblocks | `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`, `boot-image/updates/rollback` |
| Recommended | G |

Which snapshots the box keeps on a laptop drive, and which it drops first. The answer decides whether the machine state behind a result can still be booted months later, and what a rollback can return to. The leaf: [README.md](README.md); the Open item it answers: [02-snapshots.md](../../02-snapshots.md#open) item 3.

**Which card frames which.** [bench-box/hardware/storage](../../../bench-box/hardware/storage/card.md) names this leaf in its Open item 2, and this card needs that card's drive. The judge takes storage as framing this card: the drive and its partition owners come first, and this card sets the policy and the numbers inside them; storage's size half (its Open item 1) is measured afterwards. So this card depends on storage, and not the other way round.

## The options

The leaf's A, D and E keep their letters; G is the innovative brief's. E is carried in the buildable brief's form. Left off: the leaf's **B, for a set time** (innovation 1, buildability 5), and **C, thinned with age** (2, 4), counts by age that drop a cited snapshot as readily as an uncited one; **F, none past its task** (2, 3), needs a settled task, which [processes/unit](../../../processes/unit/card.md) keeps open.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. The last N** | A fixed count, on the snapshot service's timer | A count and a delete; anyone can predict it | Drops the snapshot a result cites as readily as any other | 1 | 5 |
| **D. Kept by meaning** | Named snapshots and those a result cites are kept; the rest go first | No bench computer keeps a machine state because a result points at it; the runner already knows which snapshot a task started from | Kept snapshots grow with results on one drive | 3 | 4 |
| **E. Until space runs short, kept by meaning, capped** | Named and cited snapshots are kept; the oldest uncited one goes when free space falls under a threshold; uncited ones never pass N, to keep the qcow2 chain short | A snapshot costs space only as the guest diverges from it ([btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html)), so the threshold is the real limit; a free-space check on the service's timer | Dropping an external snapshot from the middle is a merge libvirt runs, a copy, so pruning waits for a time with no build (inference); cited snapshots still grow without bound | 2 | 4 |
| **G. Kept while cited, then reduced to a recipe** | A node is kept while anything in the log cites it: a result, a flash, a lesson, a proposal, an open task, a name. Uncited nodes are collected oldest first under a space threshold. A cited node that costs too much is reduced to its recipe, the guest image it grew from and the list of what was installed, edited and removed since, so it can be rebuilt rather than restored. What each node holds alone is measured, not guessed | The engineer can ask for the machine behind any result, months later, and get it or the recipe for it, on one laptop drive; btrfs reports each snapshot's exclusive space, the data its deletion frees ([btrfs qgroups](https://btrfs.readthedocs.io/en/latest/Qgroups.html)) | A node rebuilt from its recipe is pinned, not identical ([kernel/base](../../../kernel/base/card.md)), so a re-run on it is a new run on a similar machine; byte accounting leans to btrfs while the node store's mechanism is open; a citation index in the journal | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; E's buildability is the buildable brief's for its own form. **The buildable brief did not rate G, and the judge does: 2**: its first build, D plus E, is 4, but the recipe step, rebuilding a cited node from a list of changes, is unproven, and the buildable brief says a rebuild from the definition plus the agent's diff "is not available" as a reproduction. The briefs agree on the core rule, keep what is named or cited and collect the rest under a space threshold; they differ on what happens when cited nodes alone fill the drive.

## The innovative case

Under [layers](../../layers/card.md) F and [when](../when/card.md) G, a node exists because something will cite it, so retention follows the citations: keep what the log reaches, collect what it does not, as a repository collects unreachable objects. A collector can then drop by bytes freed, not by count. The recipe step keeps old citations honest on limited storage: the [01-image.md](../../01-image.md#ideas) idea that the agent's layer is described by a file becomes the fallback form of a node, and a result older than its machine still names a world that can be rebuilt.

## The buildable case

Named snapshots and those a result cites are kept; when free space falls under a threshold the oldest uncited one goes first; and uncited ones never pass N, to keep the chain short (inference: a long chain slows every read that falls through it). Both numbers are set once the T480's drive is chosen. Keeping every cited snapshot for as long as its result means storage that grows with results on a box with one main drive, cited snapshots moved off the box as large objects, which `network/crosses` leaves open, or a rebuild that is not a reproduction.

## Recommendation

**G** (recommended), **reached through E**: the first box keeps named and cited snapshots, drops the oldest uncited one under a space threshold, and caps the uncited at N; the recipe step arrives the first time cited nodes alone fill the drive, and says on every re-run that it ran on a rebuilt node. It is the most innovative option the buildable case cannot sink: E is G's first build, and the buildable case's objection, that a rebuild is not a reproduction, is one G states on every result it touches. **What choosing it costs:** a citation index in the journal that the collector reads; a recipe recorded for every node, which makes the agent's changes a list it can replay (inference); exclusive-space accounting, which leans to btrfs; and pruning that copies blocks on a qcow2 chain.

## Decision

Owner, 2026-11-29: **G, reached through E.** A snapshot is kept while anything in the log cites it; uncited ones are collected oldest first under a space threshold; a cited one that costs too much is reduced to its recipe and rebuilt on demand, and every re-run says so. The first box keeps named and cited snapshots and caps the uncited at N.

## Open

1. **The node store's mechanism** ([layers](../../layers/card.md) Open item 1): btrfs gives exclusive-space accounting and cheap deletes; qcow2 chains prune by merging.
2. **The threshold and N**, set once [bench-box/hardware/storage](../../../bench-box/hardware/storage/card.md) has chosen the drive.
3. **Cited snapshots moved off the box** as large objects, an alternative to recipes for nodes that matter most, which waits on `network/crosses` Open item 4.
