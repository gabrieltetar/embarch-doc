# boot-image/placement/toolchains: Where do the firmware toolchains live: the host image, the guest image, the agent's layer, or per project?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/placement/toolchains` |
| State | decided |
| Depends on | `kernel/base`, `boot-image/layers` |
| Unblocks | `boot-image/per-project`, `boot-image/snapshots/build-cache`, `boot-image/updates/trigger` |
| Recommended | F |

Where the compilers and SDKs the box builds with come from, and who may move them. The box builds from a commit ([round 4](../../../01-interview.md#round-4-the-fork)), and today the toolchain behind a result is a claim: `run_study` sends Core the commit, the dirty state and the `west` version as claims ([apps/02-builds.md](../../../apps/02-builds.md#todays-build-path)). The answer decides whether an OS update can change a firmware result, and whether the toolchain can ever become something the box observed. The leaf: [README.md](README.md); the Open items it answers: [01-image.md](../../01-image.md#open) item 2, its toolchain part, and [03-updates.md](../../03-updates.md#open) item 1.

## The options

The leaf's B, C and D keep their letters; F is the innovative brief's. The leaf's **A, in the host image** (innovation 2, buildability 2), is left off: a build runs the project's own scripts (CMake, `west` extensions, Python), so the sealed host would run project code, and every SDK change would be a host image. **E, a build container per project** (2, 4), is left off here as [per-project](../../per-project/card.md)'s question, where it is carried.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. In the guest image** | Pinned by the definition, moved only by a signed guest image; a toolchain the agent adds is a diff it proposes | One image names everything; an OS update and a toolchain update are the same signed act | Every toolchain change waits for a new guest image; the first proof runs a stock guest, so "in the image" means a setup script until the definition exists; breaks the day two projects pin different SDKs | 2 | 4 |
| **C. In the agent's layer** | The agent installs and updates toolchains freely; each result records the one it used | `west sdk install` in the guest today; nothing to build | What every developer machine does; the record is the agent's word, and a rollback removes the toolchain | 1 | 5 |
| **D. Pinned by the project** | The firmware commit names its toolchain, and the box fetches that exact set into a cache on the guest's kept disk ([layers](../../layers/card.md) G); generic host tools (CMake, Ninja, Python, `dtc`, `west`) sit in the guest image | Zephyr already pins it: the manifest pins the zephyr tree, whose `SDK_VERSION` names the SDK, and `west sdk install` reads it when no version is given (read from a search summary); `ZEPHYR_SDK_INSTALL_DIR` can hold several SDK versions ([Zephyr SDK](https://docs.zephyrproject.org/latest/develop/toolchains/zephyr_sdk.html)); one fetch step in the runner and a cache folder; an OS update never moves a project's toolchain | The cache sits on a disk the agent writes, so an SDK folder can be altered under its version name (inference); the toolchain stays a claim | 3 | 4 |
| **F. Read-only volumes the host attaches, named by the project's commit** | The commit names its toolchain as in D, or in a lock file the project adds. The **host** fetches that set once, checks its hash, keeps it as a read-only image outside both OS images and every snapshot, and attaches it to the guest, or to a sealed build guest ([build-cache](../../snapshots/build-cache/card.md)). The build's record carries the toolchain's hash as something the host observed. The agent may install any toolchain in its own world to explore; only an attached volume stands behind evidence | The compiler joins the commit in what a result traces to; an OS update never moves a project's toolchain; reproducing an old result needs the firmware commit, the OS commit and a volume the box holds by hash. systemd-sysext shows the shape: read-only extension images merged over `/usr` or `/opt`, optionally verity-protected ([systemd-sysext](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysext.html)) | A host fetch service; whether the SDK runs from a read-only path is untried, and it installs under a home folder by default (inference); toolchains with no pin need a lock-file convention; disk per version in use | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 3**: D's pin (4) plus a host service that fetches and checks, a read-only volume format, and a record field, in more than one place. **One limit the judge adds (inference):** while the build runs in the agent's guest, the host observes which toolchain it attached, not which one the build used; the hash becomes an observation of use only when evidence builds run sealed, as [build-cache](../../snapshots/build-cache/card.md) F proposes. The briefs agree that the commit, not the image, should name the toolchain.

## The innovative case

Today the toolchain is a claim. F makes it an observation: the host attached exactly one read-only volume with a known hash, and the guest could not write to it. "Pinned toolchains per project", recommended in [03-updates.md](../../03-updates.md#ideas), becomes a mechanism rather than a policy: the OS image and the toolchain move independently, so an OS update never changes a firmware result. For Zephyr projects the pin already exists in the project. The box would be the first bench computer where the compiler behind a result is observed, not reported.

## The buildable case

"Builds from a commit" then means "builds with the toolchain that commit names", and no image cycle is needed when a project moves its SDK. One cache on the kept disk serves every project and every commit, survives every rollback, and costs one download per toolchain (the ARM toolchain for an aarch64 host is 92.7 MB compressed, [sdk-ng releases](https://github.com/zephyrproject-rtos/sdk-ng/releases)). The SDK version and the manifest hash go into each result beside what `embarch-api` already sends. A host-observed build needs a build sandbox the host drives, 3 to 5 weeks (inference), and every evidence build then pays a cold VM.

## Recommendation

**F** (recommended), **reached through D**: the first box fetches what the commit names into a cache on the kept disk; the host takes over the fetch, checks the hash and attaches the set read-only once evidence builds run in a sealed guest, which is when the hash starts to mean something. It is the most innovative option the buildable case cannot sink: that case's pick is F's pin in a writable place, and its cost estimate is for the sealed build, which [build-cache](../../snapshots/build-cache/card.md) carries. **What choosing it costs:** a host fetch service and a read-only volume format; finding out whether each SDK runs read-only; a lock-file convention for vendor toolchains with no pin in the repo; disk for every pinned version in use, under retention; and fetching needs the internet or a LAN source ([updates/offline](../../updates/offline/card.md)).

## Decision

Owner, 2026-11-29: **F, reached through D.** The project's commit names its toolchain; the host fetches that set once, checks its hash, keeps it read-only outside both images and every snapshot, and attaches it to the guest, and the build's record carries the hash as something the host observed. The first box fetches what the commit names into a cache on the guest's kept disk.

## Open

1. **Toolchains with no version in the repo**, such as a vendor's SDK: a lock file the project adds, a convention to define; whether each toolchain the owner's projects use has a version to read from the commit is unchecked.
2. **Whether the Zephyr SDK runs from a read-only volume**, and whether its setup writes into its install folder. Untried.
3. **The same question from the apps side**: [apps/02-builds.md](../../../apps/02-builds.md#open) item 4, to be taken as one decision with this card; whether it links this card is left to the owner's session.
4. **Facts read from search summaries**: `west sdk install` reading `SDK_VERSION` when no version is given, and its `-t` flag installing only the named toolchains.
