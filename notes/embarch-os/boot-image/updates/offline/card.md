# boot-image/updates/offline: How does an update reach a box that has the LAN but no internet?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/updates/offline` |
| State | kept-open |
| Depends on | `kernel/base`, `network/crosses`, `ui/surface`, `boot-image/build-site`, `boot-image/updates/trigger` |
| Unblocks | — |
| Recommended | F |
| Needed by | after the first proof |

How a signed image or suite release gets onto a bench with no route to the internet. [trigger](../trigger/card.md) decides when an update starts; this card decides how its bytes arrive and what checks them. The pipeline is the OS's own, LAN first ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)), and each side copies the other's signed log whenever it can reach it ([network/crosses](../../../network/crosses/card.md)). The leaf: [README.md](README.md); the Open item it answers: [03-updates.md](../../03-updates.md#open) item 3.

## In plain words

How does an update reach a box that is on your network but has no internet?

- **B, from your main PC:** over the same link that carries the box's work.
- **C, from a local server:** a folder on your network that the box fetches from.
- **D, by hand:** you bring the update on a USB stick, and the box checks it is signed before installing.
- **F, anything that carries it:** your PC, your laptop, your phone or a USB stick; the box checks the signature and never trusts the carrier.

## The options

The leaf's B, C and D keep their letters; F is the innovative brief's. Left off: the leaf's **A, not at all** (innovation 1, buildability 5): a LAN-only box never updates; **E, as a definition commit** (3, 2): the box builds its own images, which [build-site](../../build-site/card.md) keeps in CI, plus every package relayed over the LAN.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. From the workstation, through the pipeline** | The update is a signed object in the workstation's log, fetched by hash | An update as an object in a replicated log; the same check as any object | An image or a suite archive is a large object, which `network/crosses` leaves open (its Open item 4); the first box's task route has no upload for one | 3 | 3 |
| **C. From a mirror on the LAN** | An HTTP folder on the LAN the box is set up to fetch from | `systemd-sysupdate` fetches URL sources and checks them by default ([systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html)); trust comes from the signature, not the mirror | One more service someone runs; how offline networks have always updated | 1 | 4 |
| **D. By hand at the box** | The person carries a signed archive to the box on removable media; the host's install step runs the offline signature check before anything installs | `embarch install-core` takes a folder or an archive and `verify-release` checks it offline ([umbrella commands](../../../../../embarch-umbrella/spec/commands.md)); the person's presence at the box is an approval a host with no login otherwise cannot take | A USB stick; `systemd-sysupdate` does no integrity or authentication check on a local `regular-file` source, and `Verify=` applies only to URL sources ([sysupdate.d](https://www.freedesktop.org/software/systemd/man/latest/sysupdate.d.html), read 2026-11-29), so the check has to run first | 1 | 4 |
| **F. Any paired carrier** | An update, a host image, a guest definition commit, a toolchain volume, a suite release, is an object named by hash in the workstation side's log. Any device that holds a copy of that log and reaches the box may deliver it: the workstation, the person's laptop or phone walking into the lab, a USB stick carrying a log segment. The box checks the signature and the hash, never the carrier; a large object crosses as the parts the box lacks | The box needs no update server and no internet; an update moves the way a message does, by the path the person's devices already have ([ui/surface](../../../ui/surface/card.md)) | A phone holds only part of the log, and sending only the parts the box lacks is new code (inference); large-object replication first; the offline check's trust root still ages | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 2**: B's large-object replication (3) plus partial transfers and carriers that hold part of a log, which is unproven. **One limit applies to every option** (both briefs): `embarch verify-release` embeds a trust root that ages by a new log shard about every six months, so an `embarch` older than a release needs `--refresh-trust-root`, and network, to check it ([release-signing proposal](../../../../../embarch-release-signing-proposal.md)).

## The innovative case

`network/crosses` decided that each side copies the other's log whenever it can reach it, and `ui/surface` decided that the person's devices hold copies of the logs. An update that is an object in that log reaches an offline box by the same path a task does, and the box applies it only after the person's signature. The stock updater already reads local sources, so the delivered object lands where it looks. Under `network/crosses` the carrier stops mattering once the object is named by hash and signed: a bench with no internet stays current with nothing installed for it but the pipeline it already has.

## The buildable case

The person carries the signed suite release, and later the signed image, to the box on a USB drive; the host's install step runs the offline signature check before anything installs, and the person's presence is the approval. The archive is the same file B would carry as an object, so when replication carries large files only the transport changes, not what is checked. B needs large-object replication with resumable transfers and an install triggered by an object instead of a person at the box, 2 to 3 weeks on top of the replication layer (inference).

## Recommendation

**F** (recommended), **reached through D, then B**: the first box takes a signed archive on removable media with the person present, checked offline before the install; the same archive crosses as an object from the workstation once large objects replicate; and any device that holds the log can carry it after that. It is the most innovative option the buildable case cannot sink: that case's pick carries the very file F names by hash, and it prices the replication F needs rather than ruling it out. **What choosing it costs:** large-object replication with partial transfers; an install on the sealed host triggered by an object and the person's signature rather than their presence; a carried refresh of the trust root, whose form is unchecked; and the package sources a candidate guest build needs ([build-site](../../build-site/card.md)), carried the same way.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **An aging trust root on an offline box**: whether a refreshed root can travel as a signed object; carrying a newer `embarch` on the same media only moves the question to who vouches for that binary.
2. **Large objects on a phone**: how much of the log a phone holds, and whether it can carry an image ([network/crosses](../../../network/crosses/card.md) Open item 4).
