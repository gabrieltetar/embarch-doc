# boot-image/updates/offline: an update on a box with the LAN only

**How does an update reach a box that has the LAN but no internet?**

## What the owner's decisions already fix

- **The pipeline is the OS's own, on the LAN first and over the internet after** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience), [round 4](../../../01-interview.md#round-4-the-fork)).
- **Two signed logs, replicated**: each side copies the other's whenever it can reach it, over the LAN or a relay; objects are named by hash ([network/crosses](../../../network/crosses/card.md)).
- **An OS update is a commit the person signs**, built from one pinned definition ([kernel/base](../../../kernel/base/card.md)).
- **Plans run, reasoning waits** while the internet is down ([round 5](../../../01-interview.md#round-5-the-box-on-its-own)).

## The facts that bear on it

- `embarch verify-release` checks a release offline and fetches nothing; its embedded trust root ages by a new log shard about every six months, so an older `embarch` needs `--refresh-trust-root`, and network, for a release logged to a newer shard ([release-signing proposal](../../../../../embarch-release-signing-proposal.md), [umbrella commands](../../../../../embarch-umbrella/spec/commands.md)).
- `embarch install-core` takes a folder or an archive, not a URL ([umbrella commands](../../../../../embarch-umbrella/spec/commands.md)).
- `systemd-sysupdate` fetches versions and their `SHA256SUMS` over the network and verifies them by default ([systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html)). It also takes a local file, folder or subvolume as a source, but `Verify=` applies only to URL sources, and on a local `regular-file` source no integrity or authentication check is done, so a carried update has to be checked first ([sysupdate.d](https://www.freedesktop.org/software/systemd/man/latest/sysupdate.d.html), read 2026-11-29; added by the judge from both briefs).
- Large files under `network/crosses` cross by hash on request, or are carried; open there (its Open item 4).
- **Inference**: an image built on the box from its definition needs its package sources, so a box with no internet builds only from sources the LAN offers ([boot-image/build-site](../../build-site/README.md)).

## The options

- **A. Not at all.** The box updates only when it has the internet.
- **B. From the workstation, through the pipeline.** The update is a signed object in the workstation's log, fetched by hash.
- **C. From a mirror on the LAN** the box is set up to trust.
- **D. By hand at the box.** A signed image on removable media, with the person present.
- **E. As a definition commit.** The box builds the update itself from sources the workstation relays.

## Source

[03-updates.md](../../03-updates.md#open), Open item 3: how an update reaches a box with no internet, only the LAN.

The decision card: [card.md](card.md).
