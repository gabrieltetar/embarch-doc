# boot-image/snapshots/workspace: Do the test workspaces sit inside the rollback scope or outside it?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `boot-image/snapshots/workspace` |
| State | decided |
| Depends on | `permissions/root`, `kernel/base`, `network/crosses`, `boot-image/layers` |
| Unblocks | `boot-image/snapshots/build-cache`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`, `bench-box/hardware/storage`, `bench-box/role/source-edits` |
| Recommended | F |

Where the source trees live relative to the rollback: the test workspaces, each a clean checkout of one commit, and, since [round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines), the engineer's own working tree in the guest. The answer decides whether a rollback can delete a build a plan needs or work the engineer wanted, and whether the commit a result names is something the box observed or a claim the build makes ([hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 1). The leaf: [README.md](README.md); the Open item it answers: [02-snapshots.md](../../02-snapshots.md#open) item 2, its workspace half.

## The options

The leaf's B, C and E keep their letters; F is the innovative brief's. Left off: the leaf's **A, inside** (innovation 1, buildability 5): a rollback mid-plan deletes the build the plan needs, and since round 8 takes the engineer's tree with it; **D, inside, guarded** (2, 4): a lock that still loses the workspace at the next rollback.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. Outside, in the guest** | A guest disk left out of snapshots; a workspace lives as long as its work ([filesystem/01-workspace.md](../../../filesystem/01-workspace.md#bench-box)'s recommendation) | One `snapshot='no'` disk ([libvirt domain XML](https://libvirt.org/formatdomain.html)) | The agent can change the tree between checkout and flash, so the commit stays a claim | 2 | 5 |
| **C. Outside, on the host** | The host checks the commit out and gives it to the guest read-only; builds write to a scratch area of their own | The commit and a clean tree become what the box observed, not a claim the build makes | A checkout service on the host; `west update` is a Python tool, so the sealed side runs it, and whether it ever runs project code is unchecked; read-only virtiofs needs libvirt 11.0 (read from a search summary); builds that write into the source tree fail | 4 | 3 |
| **E. One store for every source tree** | The test workspaces and the engineer's trees on one disk kept out of every snapshot, [layers](../../layers/card.md) G's kept disk; a test workspace is a fresh checkout per commit, deleted when its work ends | B's disk holding both; a rollback never reaches source; the image a DUT is flashed with reaches the host at flash time, and the task runner keeps it and its hash in a host build record | The commit and dirty state stay claims, because the agent is root of the disk they sit on | 3 | 5 |
| **F. Two owners, one path into evidence** | Test workspaces are C: the host turns a commit it holds, received as a git bundle over the log, into a read-only tree for the guest, and builds write to a scratch disk. The engineer's working tree is B: a guest disk outside every snapshot, theirs to edit. **The only path from the engineer's tree to a result is a commit**: "test what I have" makes a throwaway commit the host takes in and checks out like any other | A rollback never touches source; every result's commit is one the host checked out itself; the agent's own edits reach a test only as a commit, which is also [bench-box/role/source-edits](../../../bench-box/role/source-edits/card.md)'s rule | C's host checkout service and its `west update` question; the engineer's disk has no rollback at all, so its protection is git and a backup (inference) | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 3**, C's rating, since F's engineer half is B (5) and its test half is C. The briefs agree that no source tree belongs inside the rollback, and that the engineer's tree needs a disk no snapshot covers; they differ on whether the test workspaces are the host's or the agent's.

## The innovative case

The HIL notes record the commit and the dirty state as the build's claim, and [filesystem/03-evidence.md](../../../filesystem/03-evidence.md#bench-box) says the box's own checkout becomes an observation only if the agent cannot change the tree between checkout and flash. C does that by construction. Round 8 put the engineer's own work in the guest, and that work is not disposable, so it sits on a disk no snapshot covers. Joining the two by "a commit, always" ([16-idea](../../../16-idea-builds-from-a-commit.md#how-it-could-work)) keeps one rule: evidence comes only from trees the host made. A rollback then reaches neither kind of source, which removes most of [during-plan](../during-plan/card.md) and [notice](../notice/card.md).

## The buildable case

One kept disk for every source tree is one XML attribute, and with the filesystem note's rule, a fresh checkout per commit deleted when its work ends, a plan does not depend on the guest after the flash: the image reaches the host at flash time, as bytes `embarch-api` uploads to Core or as a file in a host folder, and the runner keeps it with its hash. The commit and the dirty state stay claims, as the HIL notes record them today. C is the later step that makes them observations, 1 to 2 weeks plus finding out whether `west update` alone ever runs project code (inference).

## Recommendation

**F** (recommended), **reached through E**: the first box keeps every source tree on the kept disk, test workspaces fresh per commit; the test workspaces move to host checkouts, read-only to the guest, when evidence builds move to a sealed guest ([build-cache](../build-cache/card.md)), and the engineer's tree stays where E put it. It is the most innovative option the buildable case cannot sink: that case's pick is F's engineer half for every tree, and its doubt about `west update` on the host prices C rather than ruling it out; if `west update` does run project code, the checkout can run in a sealed helper guest instead of on the host (inference). **What choosing it costs:** a checkout service, on the host or in a sealed helper; a rule that no project code runs on the sealed side; a read-only share per workspace and a scratch folder per build; builds that write beside their source fail; and an engineer's tree protected by git and a backup, not by snapshots.

## Decision

Owner, 2026-11-29: **C, outside, on the host.** The host checks the commit out and gives it to the guest read-only; builds write to a scratch area of their own. F, two owners with the engineer's tree on a guest disk and one path into evidence, reached through E, was recommended and not taken.

## Open

1. **The kept disk's place in the box's storage.** [bench-box/hardware/storage](../../../bench-box/hardware/storage/card.md) F puts the guest, its workspaces and caches on a second drive it calls wholly disposable; under this card the engineer's tree is on a kept disk that is not disposable, so it belongs on the main drive's side of that card's trust line, or is backed up off the box (judge, inference). That card's Open item 2 names this leaf.
2. **Whether `west update` alone ever runs project code** (manifest imports, extensions), and so where a host checkout can run.
3. **How the guest's `embarch-api` hands Core an image**: it uploads bytes to a Core it classes as remote and sends a path to a same-machine one, and both are configuration (the buildable brief's Open item 6). On the T480 a guest gets the upload with `base_url = "auto"` and `host = "10.0.2.2"`, and a declared URL would send a path from inside the guest that Core cannot open ([bench-box/t480-measured.md](../../../bench-box/t480-measured.md#core-from-a-guest)). Whether the box enforces the first is open.
4. **The same question in the filesystem folder**: [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#open) item 5, to be taken as one decision with this card; whether it links this card is left to the owner's session.
5. **[bench-box/role/source-edits](../../../bench-box/role/source-edits/card.md)** names this leaf in its Open item 1: under F the agent's throwaway commits live in its own tree on the kept disk, survive every rollback, and reach a test only as a commit. That card does not list this one in its Depends on; the owner's session adds it there.
