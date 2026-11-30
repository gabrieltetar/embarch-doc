# boot-image/snapshots/workspace: the test workspaces and the rollback

**Do the test workspaces, each a clean checkout of one commit, sit inside the rollback scope or outside it?**

## What the owner's decisions already fix

- **The box builds from a commit, so every test result traces back to source** ([round 4](../../../01-interview.md#round-4-the-fork)).
- **The box may host development, inside the agent's VM, as in WSL today** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).
- **The agent is root of its VM; Core and the bench are on the sealed host** ([permissions/root](../../../permissions/root/card.md)).
- **Plans run while reasoning waits** ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).

## The facts that bear on it

- Recommended in [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#bench-box): a workspace per commit, **read-only to the agent**, and **a workspace lives as long as the work that uses it, then goes, whatever the snapshot does**. A rollback mid-plan that deletes the build a plan is about to flash would break the plan.
- The HIL notes record the commit and the dirty state as the build's claim, apart from what Core observed ([hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 1). The box's own checkout becomes an observation only if the agent cannot change the tree between checkout and flash ([filesystem/03-evidence.md](../../../filesystem/03-evidence.md#bench-box), inference there).
- `embarch-api` never knowingly runs a git command that changes the tree; the checkout belongs to the OS ([apps/02-builds.md](../../../apps/02-builds.md#bench-box), inference there).
- A libvirt disk marked `snapshot='no'` takes no part in snapshots, and a read-only disk defaults to that ([libvirt domain XML](https://libvirt.org/formatdomain.html)).
- **Inference**: the engineer's own working tree, in the guest since round 8, is not disposable either, so it shares this question.

## The options

- **A. Inside.** The workspace is part of the guest and rolls back with it.
- **B. Outside, in the guest.** A guest disk left out of snapshots; a workspace lives as long as its work (the filesystem note's recommendation).
- **C. Outside, on the host.** The host checks the commit out and gives it to the guest read-only; builds write to a scratch area of their own.
- **D. Inside, guarded.** It rolls back with the guest, but a rollback is refused while a plan uses the workspace.
- **E. One store for every source tree**, the test workspaces and the engineer's own, kept out of every snapshot.

## Source

[02-snapshots.md](../../02-snapshots.md#open), Open item 2, its workspace half (the build cache is [boot-image/snapshots/build-cache](../build-cache/README.md)). The same question: [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#open), Open item 5.

The decision card: [card.md](card.md).
