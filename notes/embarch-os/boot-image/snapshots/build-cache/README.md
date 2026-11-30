# boot-image/snapshots/build-cache: the build cache and the rollback

**Does the build cache, the toolchain downloads, module trees and compiler cache shared across builds, sit inside the rollback scope or outside it?**

## What the owner's decisions already fix

- **The box builds from a commit; every test result traces back to source** ([round 4](../../../01-interview.md#round-4-the-fork)).
- **Every result names the OS commit beside the firmware commit**, from images pinned by one definition ([kernel/base](../../../kernel/base/card.md)).
- **The agent is root of its VM** ([permissions/root](../../../permissions/root/card.md)).

## The facts that bear on it

- Recommended in [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#bench-box): **the cache sits beside the workspaces**, shared across commits so the second build is fast; whether it can be shared safely across commits that pin different module versions is open (inference there).
- Recommended in [16-idea-builds-from-a-commit.md](../../../16-idea-builds-from-a-commit.md#how-it-could-work): a cache keyed by commit, its key recorded with the result. In [apps/02-builds.md](../../../apps/02-builds.md#ideas): **pristine for evidence, incremental for speed**.
- Zephyr's build uses ccache whenever it finds it installed, unless `USE_CCACHE` is set to `0` ([Zephyr USE_CCACHE](https://docs.zephyrproject.org/latest/build/cmake-ref/variable/USE_CCACHE.html)).
- A libvirt disk marked `snapshot='no'` takes no part in snapshots ([libvirt domain XML](https://libvirt.org/formatdomain.html)).
- **Inference**: a cache the agent can write is a cache it can poison, and a poisoned object reaches a later build that names a clean commit; a rollback that drops the cache costs a slow rebuild, not a wrong one.

## The options

- **A. Inside.** The cache rolls back with the guest.
- **B. Outside, writable by the agent.** It survives every rollback, keyed by commit and toolchain.
- **C. Outside, on the host, by content hash.** Written only by builds the host observes; read-only to the agent.
- **D. Split.** Downloads, checked by their hashes, shared outside the rollback; the compiler cache per workspace, inside it.
- **E. No cache for evidence.** A build whose result becomes evidence is always clean; an exploratory build uses any cache and says so.

## Source

[02-snapshots.md](../../02-snapshots.md#open), Open item 2, its build-cache half (the workspace is [boot-image/snapshots/workspace](../workspace/README.md)). Related: [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#open), Open item 3, whether the cache is shared across projects.

The decision card: [card.md](card.md).
