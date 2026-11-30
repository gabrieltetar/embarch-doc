# passes/2026-11-29-boot-image: the buildable brief

**Status:** draft, 2026-11-29.

The buildable advocate's case on the nineteen questions in `notes/embarch-os/workflow/passes/2026-11-29-boot-image/questions.md`, in its order. For each question it argues for the design that gets a first box working soonest while keeping every owner decision in `notes/embarch-os/01-interview.md`, above all **the existing suite runs on it unchanged** (round 2) and the keystone cards already decided: Linux twice (`kernel/family`), the agent root of its own VM with nobody root of the host (`permissions/root`), two images from one pinned definition reached through a stock host and guest (`kernel/base`), and two signed logs reached through a tunnel and a task route (`network/crosses`). Buildability is rated on the scale in `notes/embarch-os/workflow/card-template.md`. **Every pick is the buildable advocate's recommendation, not a decision.** Anything not read in a doc, a datasheet or on a machine is marked inference. Times are inference throughout, for one engineer working alone.

**The first box these picks add up to** (recommended; each line is argued in the leaf named):

- **The T480 runs a stock Debian 13 host** (`kernel/base`, reached through its C). Debian 13 rather than 12 because its libvirt, 11.3, reverts and deletes external disk snapshots (libvirt 9.9 and 9.0) and exports a host folder read-only over virtiofs (libvirt 11.0); Debian 12's libvirt is 9.0, which does neither revert nor read-only shares without backports (`snapshots/when`, `placement/journal`).
- **One guest VM under QEMU/KVM, from a stock Debian cloud image, with two disks**: a **system disk**, a qcow2 overlay on the pinned guest image, which is the only thing snapshots and rollbacks touch and is the agent's diff; and a **kept disk**, marked `snapshot='no'`, holding the engineer's trees, the test workspaces and the download cache (`layers`, `snapshots/workspace`, `snapshots/build-cache`).
- **Host folders the guest sees read-only over virtiofs**, which libvirt never snapshots: the journal and the build record (`placement/journal`).
- **The box layer from the keystone brief** (task runner, digest tool, tunnel endpoint) **gains two small parts on the host**: a **snapshot service** that takes, names, lists, reverts and prunes snapshots, each an entry in the task log; and a **model gateway** that holds the model credential and meters tokens (`snapshots/when`, `placement/agent-runtime`).
- **Toolchains are whatever the project's commit names**, fetched into the kept disk's cache (`placement/toolchains`, `per-project`).
- **Core, unchanged, on the host.** The image a DUT is flashed with is on the host at flash time, whatever happens to the guest after (`snapshots/workspace`, `snapshots/dut-state`; how it gets there is Open item 6).
- **No image is built for the first box, and nothing updates itself**: updates are carried to the box by the person (`build-site`, `updates/*`).

Each pick says which innovative option it leaves open and what that option would cost.

## boot-image/layers

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. One guest disk** | The sealed host and one writable guest disk; the agent's changes are its diff against the guest image | **5** | Stock libvirt and one qcow2 disk; nothing to write |
| **B. A task layer** | A throwaway overlay on the guest per task, dropped when the task ends | **3** | The overlay is one stock external snapshot, but "task" has no settled meaning while `processes/unit` is kept open, and since round 8 a layer reset per task also resets the engineer's work in the guest |
| **C. A guest per task** | Each task boots its own clone of the guest, several side by side | **3** | Linked clones are stock qcow2 backing files, but each clone needs its own identity (MAC, machine id, host keys), its own path to Core, its own digest, and RAM for its own build on a 32 GB T480: new code across the task runner, the digest and the snapshot service |
| **D. A layer per change** | Each install or config change is its own overlay | **2** | At block level, dropping one overlay from the middle of a chain leaves a corrupt filesystem, because a later overlay's blocks assume the earlier ones (inference); done at file level it needs a change detector that root in the guest cannot bypass, which is unproven |
| **E. A layer per project** | An overlay per project between the guest image and the work | **3** | A qcow2 overlay is written against one exact backing image, so every guest-image update invalidates every project layer (inference) |
| **F. One system disk and one kept disk** (new) | The guest has two disks: a **system disk**, the qcow2 overlay on the pinned guest image, the only thing snapshots and rollbacks touch; and a **kept disk** marked `snapshot='no'`, for what must outlive a rollback inside the guest: the engineer's trees, the test workspaces, the download cache | **5** | Two stock libvirt disk settings; no new code |

**Why the leaf missed F**: it counts layers that roll back, and since round 8 the guest also holds work that must not. F is A split along that line, which A's one-disk form cannot say.

### Pick

**F.** One VM, one rollback scope, and the decided "diff it can propose" for free: the system disk's overlay is exactly what the agent changed against the pinned guest image, and `virt-diff` lists it as files, so `kernel/base`'s diff needs no new tool to be read. The kept disk answers the round-8 problem the leaf names (a reset would take the engineer's work with it) with one XML attribute. B stays one external snapshot away: once `processes/unit` says what a task is, the task runner takes a snapshot at its start and drops it at its end, and nothing in F's layout changes. The first proof's rollback step (bench-box `04-minimum-box.md` step 7) is a revert of the system disk and a guest restart.

### What the innovative option costs

- **C, a guest per task** (the forkable world): an identity reset per clone (machine id, MAC, SSH host keys; clones also replay randomness, `kernel/family` facts), a path to Core and lease routing per guest, a rule for how many guests fit in RAM while one builds, and a decision about which guest the engineer works in. Inference: 3 to 5 weeks of task-runner and snapshot-service work, plus measuring how many guests a 32 GB T480 holds during a Zephyr build.
- **D, a layer per change**: file-level layers inside the guest, a change detector outside the agent's root (on the host, reading the disk, so after the fact rather than before), and a rule for changes that depend on each other. Inference: months, with the dependency problem unproven.

### Depends on / unblocks

- **Depends on:** `kernel/family`, `kernel/base`, `permissions/root` (decided). `processes/unit` is kept open, and F does not need it.
- **Unblocks:** `boot-image/snapshots/when`, `boot-image/snapshots/workspace`, `boot-image/snapshots/build-cache`, `boot-image/snapshots/retention`, `boot-image/placement/journal`, `boot-image/per-project`, `boot-image/workstation`. Related, not carded: `bench-box/hardware/storage` (the two disks can be two partitions of one drive or two drives).

### Facts used

- QEMU disk images form a chain of overlays over a backing file; `block-commit` and `block-stream` merge them: [QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html), as cited in `notes/embarch-os/boot-image/layers/README.md`.
- A libvirt disk marked `snapshot='no'` takes no part in snapshots: [libvirt domain XML](https://libvirt.org/formatdomain.html), as cited in `notes/embarch-os/boot-image/layers/README.md`.
- `virt-diff -a old.img -A new.img` lists the differences between files in two disk images (names, sizes, checksums, content), and the page describes comparing a VM with an earlier snapshot of it: [virt-diff](https://libguestfs.org/virt-diff.1.html).
- Debian publishes cloud images for bookworm and trixie, including a `nocloud` variant "suitable for use locally with QEMU": [Debian cloud images](https://cloud.debian.org/images/cloud/).
- libvirt implements external snapshot deletion from 9.0.0 and reverting external snapshots from 9.9.0: [libvirt NEWS](https://libvirt.org/news.html). Debian 12 ships libvirt 9.0.0, Debian 13 ships 11.3.0, bookworm-backports 11.3.0: [packages.debian.org](https://packages.debian.org/search?keywords=libvirt-daemon&searchon=names&exact=1&suite=all&section=all).
- The T480 takes at most 32 GB in two SO-DIMM sockets: [Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary.
- The engineer works inside the agent's VM: `notes/embarch-os/01-interview.md`, round 8. The agent's guest changes are a diff it can propose: `notes/embarch-os/kernel/base/card.md`.

## boot-image/placement/agent-runtime

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. In the agent's layer** | The agent updates its runtime like any tool | **5** | Claude Code's native install updates itself in the background; nothing to build |
| **B. Pinned in the guest image** | The definition fixes the version; only a new guest image moves it | **5** | The native installer takes a version number, `DISABLE_UPDATES` blocks every update path, and the signed apt repository never auto-updates; all stock |
| **C. Runtime in the guest, limits on the host** | A model gateway on the host holds the credential, meters tokens and enforces the budget | **4** | Claude Code already sends its requests to `ANTHROPIC_BASE_URL`; the new part is one gateway service in the box layer, plus a host firewall rule on the VM's interface so the guest reaches the model only through it |
| **D. Runtime on the host** | The runtime runs sealed on the host and acts into the guest through one channel | **2** | Claude Code's tools run where Claude Code runs, so every shell call would have to be carried into the guest through a channel nobody has built; the alternative is an OS-native loop, a second agent runtime |
| **E. Two runtimes** | An OS-native loop on the host, Claude Code in the guest | **2** | D's loop plus Claude Code: two runtimes to keep, and the unattended one is the unbuilt one |

### Pick

**C, with B's pin.** The worry behind the item is that an agent that updates its runtime changes its own limits. On this box the limits that matter are the model credential, the token budget and the route to the model, and C puts all three on the host, where root of the guest cannot reach. The runtime stays Claude Code in the guest, installed at a named version with `DISABLE_UPDATES` set, so the guest image names its version; the agent can still change the running copy, being root, and a rollback undoes that, but whatever it runs, its requests pass through a gateway that meters them. The suite needs nothing new: the agent reaches Core through `embarch-api`'s MCP tools as today. **For the first proof B alone is enough** (an afternoon, inference); the gateway is the next box-layer part, and it is where `processes/unit` D's "spending recorded per task" can land whichever way that card is decided. D stays open: an OS-native loop can later run on the host behind the same gateway.

### What the innovative option costs

**D or E, an OS-native loop on the host**: tool definitions for Core, builds, the digest and files in the guest; a channel into the guest for its file and shell tools, which the sealed host would then own; context assembly, retries and model errors; prompts written for nobody watching. Inference: 2 to 3 months to reach what Claude Code headless does on its first day, and a second runtime to keep current with every model change. D also moves an agent's tool execution onto a host with no login, so a bug in the loop is a bug on the sealed side.

### Depends on / unblocks

- **Depends on:** `permissions/root`, `kernel/base`, `shell/view` (decided). `processes/unit` is kept open and not needed.
- **Unblocks:** `boot-image/updates/trigger`, `boot-image/updates/rollback`.

### Facts used

- Claude Code reads managed settings from `/etc/claude-code/managed-settings.json`, but an administrator of the machine can edit that source: [managed settings](https://code.claude.com/docs/en/managed-settings.md), as cited in the leaf.
- Claude Code can send model requests through a gateway set by `ANTHROPIC_BASE_URL`, which keeps the provider key server-side, tracks usage and enforces budgets: [LLM gateways](https://code.claude.com/docs/en/llm-gateway), as cited in the leaf.
- Native installs update in the background; `DISABLE_AUTOUPDATER` stops the background check only, `DISABLE_UPDATES` blocks every update path; the native installer takes a version number; the apt, dnf and apk repositories are signed and do not auto-update; managed settings `requiredMinimumVersion` and `requiredMaximumVersion` refuse to start outside a range: [Claude Code setup](https://code.claude.com/docs/en/setup).
- The runtime candidates and the recommendation that it hold no credential but the model's: `notes/embarch-os/apps/03-agent-runtime.md`.
- Under `kernel/base` the host carries the plan runner and the view compositor: `notes/embarch-os/kernel/base/card.md`.

## boot-image/placement/journal

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. A host store, append-only through a host service** | The guest reads it; adds to it only by asking the service | **4** | The task runner on the host already writes the task log (keystone brief); new code: one "append lesson" call on its socket, and a read-only virtiofs share, stock from libvirt 11.0 |
| **B. A guest disk of its own**, out of every snapshot | The agent writes it freely | **5** | One `snapshot='no'` disk. **Excluded**: the agent can rewrite or delete it, which gives up the cost the owner accepted at `filesystem/memory`, a store "outside every rollback and outside the agent's reach" |
| **C. Split by writer** | Task log on the host, lessons on a guest disk | **4** | A's and B's parts together; two places to read, and the lessons are back in the agent's reach |
| **D. The box's signed log is the journal** | Task log and lessons are signed objects in the box's log | **3** | The first box already writes tasks, approvals and results as signed objects (`network/crosses`); task steps and lessons are more object types and a box key in the runner; the copy off the box is that card's replication cost |
| **E. In the guest, copied out** | Both inside the rollback, every entry copied to the host | **3** | A copier inside the agent's root and a window between write and copy; the copy on the host is A's store with one more hop |

### Pick

**A, written in D's entry format.** The host's task runner owns a journal folder on the host's data partition, beside Core's data folder and not in it. It appends task-log entries itself, and lessons, checks and retirements when the agent asks over its socket; the guest mounts the folder read-only. Each entry is one JSON line carrying its own hash and the previous entry's hash, the shape Core's call log already uses, so the journal can later be emitted as signed objects in the box's log without changing what an entry holds. libvirt does not snapshot a virtiofs share, so no guest rollback reaches it, and a later host-image update leaves the data partition alone (inference). It keeps `filesystem/memory`'s cost as the owner accepted it: the agent adds lessons and cannot rewrite them; a retirement is a new entry.

### What the innovative option costs

**D, the journal as signed objects**: a per-box signing key held by the host service; object types and a schema for task steps, lessons, checks and retirements; and `network/crosses` E's replication for the copy off the box. Inference: 1 to 2 weeks for the key and the types in the runner, replication excluded, since that card already carries it. A's format choice above makes D a change of encoding, not of content.

### Depends on / unblocks

- **Depends on:** `filesystem/memory`, `permissions/root`, `network/crosses`, `kernel/base` (decided); `boot-image/layers` (the host shares).
- **Unblocks:** `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state` (both write rollback entries here), `boot-image/updates/rollback` (the journal outlives a host rollback). Related: `notes/embarch-os/filesystem/02-memory.md` Open items 2 and 3.

### Facts used

- Core's run log and call log are hash-chained, their heads in a store only Core's account writes: `notes/hil/12-prevention.md`.
- A call-log line is `{"entry": {...}, "hash": "<sha256 of the entry>"}`, every entry carrying `seq` and `prev`: `embarch-core/interfaces/call-log.md`.
- "Snapshot operations managed by libvirt do not snapshot the state of the files shared via virtiofs"; a share needs shared memory backing; the guest needs Linux 5.4 or later: [libvirt virtiofs](https://libvirt.org/kbase/virtiofs.html).
- libvirt accepts a `readonly` virtiofs share from 11.0.0; virtiofsd has a `--readonly` flag: [libvirt devel list](https://lists.libvirt.org/archives/list/devel@lists.libvirt.org/thread/GACWEU6BIL4YWGZBUIWXEZWKPHL465WP), [virtiofsd](https://docs.rs/crate/virtiofsd/latest), both read from a search summary. Debian 13 ships libvirt 11.3.0: [packages.debian.org](https://packages.debian.org/search?keywords=libvirt-daemon&searchon=names&exact=1&suite=all&section=all).
- The journal is Core's logs plus a task log; lessons carry checks; the cost names a store outside every rollback and the agent's reach: `notes/embarch-os/filesystem/memory/card.md`.
- The first box writes every task, approval and result as a signed, hash-named object: `notes/embarch-os/network/crosses/card.md`.

## boot-image/placement/toolchains

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. In the host image** | Toolchains sealed with Core; builds run as a host service | **2** | A build runs the project's own scripts (CMake, west extensions, Python), so the sealed host would run project code; it needs a build sandbox there, unproven, and a signed host update for every toolchain change |
| **B. In the guest image** | Pinned by the definition, moved only by a new guest image | **4** | Until the definition exists (the first proof runs a stock guest) "in the image" means a setup script; every toolchain change waits for a new guest image |
| **C. In the agent's layer** | Installed and updated freely; each result records the one used | **5** | `west sdk install` in the guest today; nothing to build |
| **D. Pinned by the project** | The repo names its toolchain; the box fetches that exact set into a cache outside both images | **4** | Zephyr already pins it: the west manifest pins the zephyr tree, whose `SDK_VERSION` file names the SDK, and `west sdk install -t <toolchain>` installs that version with only the named toolchains. New code: one fetch step in the task runner and a cache folder on the kept disk |
| **E. A build container per project** | The vendor's or Zephyr's published image, inside the guest | **4** | Podman in the guest and a published image, stock; the Zephyr image carries every architecture's toolchain, and each project has to name one |

### Pick

**D, with the generic host tools (CMake, Ninja, Python, `dtc`, `west`) in the guest image.** "Builds from a commit" then means "builds with the toolchain that commit names", and no image cycle is needed when a project moves its SDK. `ZEPHYR_SDK_INSTALL_DIR` may point at a folder holding several SDK versions, and the build picks the one it needs, so one cache on the kept disk serves every project and every commit, survives every rollback, and costs one download per toolchain (the ARM toolchain for an aarch64 host is 92.7 MB compressed; the x86-64 size was not listed). The SDK version and the manifest hash go into each result beside what `embarch-api` already sends as claims (commit, dirty state, `west` version). It is also `03-updates.md`'s recommended "pinned toolchains per project". A project on a vendor's toolchain manager follows the same rule if it pins a version (Open item 4).

### What the innovative option costs

**A, a build the host observes**, which turns the toolchain from a claim into an observation: a build sandbox the host drives (a throwaway build VM per evidence build, from a second guest image), toolchains in a signed image, and a rule that the host itself never runs project code. Inference: 3 to 5 weeks, and every evidence build pays a cold VM and a cold cache.

### Depends on / unblocks

- **Depends on:** `kernel/base` (decided); `boot-image/layers` (the kept disk).
- **Unblocks:** `boot-image/per-project`, `boot-image/snapshots/build-cache`, `boot-image/updates/trigger` (an update never moves a project's toolchain). The same question from the apps side: `notes/embarch-os/apps/02-builds.md` Open item 4.

### Facts used

- With no version given, `west sdk install` reads the `SDK_VERSION` file in the Zephyr base directory; `-t`/`--toolchains` installs only the named ones: [Zephyr `sdk.py`](https://pigweed.googlesource.com/third_party/github/zephyrproject-rtos/zephyr/+/02d0e96bf18cb7572019e48bdbee06e7da4d49c6/scripts/west_commands/sdk.py), [west tips](https://interrupt.memfault.com/blog/west-tips-and-tricks), both read from a search summary.
- Zephyr SDK 1.0.1 ships `minimal`, `gnu` and `llvm` bundles; the minimal bundle holds no toolchain and each toolchain is its own download; `toolchain_gnu_linux-aarch64_arm-zephyr-eabi` is 92.7 MB; `hosttools_linux-x86_64` is 67.4 MB: [sdk-ng releases](https://github.com/zephyrproject-rtos/sdk-ng/releases).
- `ZEPHYR_SDK_INSTALL_DIR` can point to a parent folder holding several SDK versions, from which the build chooses: [Zephyr SDK](https://docs.zephyrproject.org/latest/develop/toolchains/zephyr_sdk.html).
- `embarch-api` sends the commit, dirty state and `west` version as claims: `notes/embarch-os/apps/02-builds.md`, from `embarch-api/spec.md`.
- The HIL notes put firmware builds inside the agent's boundary: `notes/hil/12-prevention.md`.

## boot-image/per-project

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. One image for every project** | One guest image for the box | **5** | Under the toolchains pick the image carries only generic host tools, the same for every project; nothing to build |
| **B. One image per project** | Each project boots its own guest | **3** | N images to build and keep, a guest switch per task, and the engineer's work split across guests |
| **C. One image plus a layer per project** | A project overlay on the shared image | **3** | The overlay is bound to one exact guest image, as at `layers` E (inference) |
| **D. The project defines its guest** | The repo carries its guest definition or names a container image | **2** | Every firmware repo gains a definition, and the box builds a guest per project commit with a definition tool not yet chosen (`kernel/base` Open item 2) |
| **E. One guest, a container per project** | Podman inside the guest | **4** | Stock; a project that already publishes a container image runs it there |

### Pick

**A, with E allowed per project.** One guest image for the box; what differs per project is its west workspace and its toolchain set, both named by the project's commit and both on the kept disk. A project that brings its own container image runs it with Podman inside the same guest, so E needs no decision here. The T480 has one main drive and at most 32 GB of RAM, and one guest keeps all of it for the one build that runs at a time. The note's reason for a per-project image, "it keeps the box small", is met by the cache: a project fetches only its own toolchains.

### What the innovative option costs

**D, the project defines its guest**: a guest-definition format in each firmware repo, a builder per project commit (on the box or in CI), a guest switch per task whose boot time is unmeasured, and results naming three commits. Inference: 3 to 6 weeks once the definition tool exists, plus a change in every firmware repo the owner tests.

### Depends on / unblocks

- **Depends on:** `boot-image/layers`, `boot-image/placement/toolchains`.
- **Unblocks:** `boot-image/snapshots/build-cache`, `boot-image/snapshots/retention`.

### Facts used

- Zephyr's published container images carry the toolchains for all supported architectures: [zephyrproject-rtos/docker-image](https://github.com/zephyrproject-rtos/docker-image), as cited in the leaf.
- The T480 takes one 2.5-inch drive or one M.2 2280 SSD as its main drive, a second only in the WWAN slot, and at most 32 GB of RAM: [Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary.
- The vendor flashers are Core's and sit on the host: `notes/embarch-os/kernel/family/card.md`.
- Disk and build time per project are unmeasured: `notes/embarch-os/apps/02-builds.md` Open items 2 and 3.

## boot-image/build-site

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. On the box** | The box builds its own next images from the definition at a signed commit | **2** | The host would build its own next image, running package scripts as root on the sealed side, or the guest would build it, and then the agent can plant the host image the person signs; package sources must be reachable; build time on the T480 is unmeasured |
| **B. In CI** | EmbArch's CI builds and signs the images; the box downloads and checks them | **4** | The suite already decided Sigstore keyless signing from GitHub Actions and built an offline `verify-release`; a standard public-repo runner has 4 CPUs, 16 GB and 14 GB of SSD; mkosi builds Debian images from apt. New: one workflow, and image files among what verify checks |
| **C. On the workstation** | The engineer's machine builds them and sends them over the pipeline | **3** | It runs in WSL2 (KVM is there on the machine this brief was written on), but the image then crosses the pipeline as a multi-gigabyte object, which `network/crosses` leaves open (its Open item 4), and on today's host the workstation account is the one the agent runs as (`notes/hil/12-prevention.md`), so the agent could touch what it builds (inference) |
| **D. Both, compared** | Built in CI and rebuilt on the box; installed only when the hashes agree | **2** | Needs bit-identical images, and `kernel/base` already records that pinned is not reproducible; finding every timestamp and file-order difference is open-ended (inference) |
| **E. Split by image** | Host downloaded signed; guest built on the box | **3** | Two pipelines, and the guest build needs package sources reachable from the box |
| **F. None for the first box** (new) | No image is built: a stock Debian installer for the host and a stock Debian cloud image for the guest, set up by a script kept in the definition repository, which becomes the definition's first draft | **5** | Stock everything; this is `kernel/base`'s decided first stage |

**Why the leaf missed F**: it asks where images are built, not whether the first box builds one, and `kernel/base` decided the first proof runs a stock host and guest.

### Pick

**B, reached through F.** The first box builds nothing: a stock Debian 13 install and a stock cloud image, configured by a script in the definition repository, which is what `kernel/base` decided ("F's definition is written once both have been tried on the box"). When the definition exists, CI builds both images from the commit the person signs, with the signing the suite already decided for its own releases, and the box checks them offline the way `embarch verify-release` checks a suite release today. The box's CPU stays on firmware builds, the box needs no package sources of its own, and the host never runs an image builder. D stays open: a box can rebuild a CI image later to measure reproducibility, without anything else changing.

### What the innovative option costs

- **A, the box builds itself**: an image builder on the sealed side running with root or user namespaces (inference), an egress rule from the host to package sources that the host otherwise never needs, and a build that holds the box's CPU for a time nobody has measured on a T480 (15 to 60 minutes per image, inference). If the guest builds the host's image instead, the person's signature covers a commit while the agent's root touched the bytes.
- **D, both compared**: package sources pinned by timestamp (snapshot.debian.org serves the archive as of any date), a fixed build date, deterministic filesystem creation, and a diff tool for two images that disagree. Inference: weeks of finding nondeterminism, with no promise of reaching zero.

### Depends on / unblocks

- **Depends on:** `kernel/base`, `network/crosses` (decided).
- **Unblocks:** `boot-image/identity`, `boot-image/updates/trigger`, `boot-image/updates/offline`, `boot-image/updates/rollback`.

### Facts used

- Suite releases are signed by Sigstore keyless signing from GitHub Actions, one signed manifest per release; decided 2026-11-16: `embarch-release-signing-proposal.md`.
- `embarch verify-release` checks offline and fetches nothing; `embarch install-core` takes a folder or an archive and checks it in an admin-only staging folder: `embarch-umbrella/spec/commands.md`.
- A standard GitHub-hosted Linux runner has 4 CPUs, 16 GB and 14 GB of SSD for public repositories, 2 CPUs and 8 GB for private ones: [GitHub-hosted runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners).
- mkosi is "a fancy wrapper around `dnf --installroot`, `apt`, `pacman` and `zypper` that generates customized disk images": [mkosi](https://github.com/systemd/mkosi).
- snapshot.debian.org serves the Debian archive as it was at a timestamp, usable as an apt source: [snapshot.debian.org](https://snapshot.debian.org/).
- Debian publishes cloud images for bookworm and trixie: [Debian cloud images](https://cloud.debian.org/images/cloud/).
- The images are pinned, not bit-identical; the first proof runs a stock host and guest: `notes/embarch-os/kernel/base/card.md`.
- On the machine this brief was written on (Ubuntu 24.04 under WSL2, Intel Core Ultra 7 265U), `/dev/kvm` exists and QEMU 8.2.2 and libvirt 10.0.0 are installed: read on that machine, 2026-11-29.

## boot-image/identity

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The image hash** | The SHA-256 of the image, shown as is | **5** | `sha256sum` |
| **B. The OS commit**, short, with the hash in the record | The definition's commit, as git shows it | **5** | git |
| **C. A version name** (`IMAGE_VERSION`), mapped to commit and hash | A date or release number | **5** | An `os-release` field made for images; the release script sets it |
| **D. Words from the hash** | A few words a person reads aloud | **4** | A word list and a few lines in the digest tool; no stock tool renders an arbitrary hash as words (`ssh-keygen -B` works on key files only) |
| **E. One per reader** | A version name for the person; commit and hash in every result | **4** | C, plus the task runner writing commit and hash into every result object it signs; Core's own signed record already carries the suite half (`suite_version`, `manifest_sha256`) |

### Pick

**E.** The person sees a version name, the way the suite already names its releases (`suite-v0.1.0`) and the way the release-signing proposal has a report read "Core: suite-v0.2.0, release verified": a name looked up in a verified manifest, not taken on the box's word. Every result carries the OS commit and the image hash, which `kernel/base` decided anyway. On the first box, which has no built image, the name is the Debian release from `os-release` plus the setup script's commit. D can be drawn from the same hash on any screen later, so leaving it for later costs the pick nothing.

### What the innovative option costs

**D, words from the hash**: a word list fixed for good once results cite it, a word count chosen between readability and collision odds, and the same words on the box's face, the task page and every report. Inference: 1 to 2 days. Its risk is the comparison it invites: four words from an 11-bit-per-word list carry 44 bits (arithmetic), so a person who matches the words has matched a truncated hash, and the brief would want that said where the words are shown.

### Depends on / unblocks

- **Depends on:** `kernel/base` (decided); `boot-image/build-site`.
- **Unblocks:** `boot-image/updates/version-skew`, `boot-image/updates/rollback` (naming the version to go back to).

### Facts used

- `os-release` has `IMAGE_ID` and `IMAGE_VERSION` for systems shipped as whole images: [os-release](https://www.freedesktop.org/software/systemd/man/latest/os-release.html), as cited in the leaf.
- The release-signing proposal's report line and the suite's version names: `embarch-release-signing-proposal.md`. Core serves `binary_sha256` on `/status`: `embarch-umbrella/decisions/schema-skew.md`, decision 56.
- Core's signed record reads `suite_version` and `manifest_sha256` from `installed-release.json` as `observed.release`: `embarch-core/interfaces/installed-release.md`.
- `ssh-keygen -B` shows "the bubblebabble digest of specified private or public key file": [ssh-keygen](https://man.openbsd.org/ssh-keygen.1).
- Core shows a person its key's fingerprint at install, for comparing by eye: `notes/hil/12-prevention.md`.

## boot-image/snapshots/when

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Per task**, at its start | A snapshot when a task begins | **3** | One stock libvirt command at task start, but "task" means only the runner's task while `processes/unit` is kept open, and a snapshot taken while the engineer is working captures their system disk mid-edit |
| **B. Before each change to the guest** | The OS snapshots when it sees an install or a config edit | **2** | The OS has to see the change before it is written: a package-manager hook inside the guest runs under the agent's root and can be skipped, and a config edit gives no warning at all |
| **C. On a timer** | A snapshot at a fixed interval | **5** | A systemd timer on the host calling libvirt |
| **D. Only on request**, named | The agent or the engineer asks, with a name | **4** | One call on the host service's socket for the agent, one on the task page for the engineer |
| **E. At every reasoning step** | So any step can be replayed or forked | **2** | Needs `processes/unit` E, which is kept open, and a snapshot chain as long as the step log |
| **F. Continuously** | Every write kept | **1** | No mechanism checked (the leaf's own note) |
| **G. On request, on a timer, at each runner task and before an update** (new) | One snapshot service on the host with four triggers, each calling the same libvirt snapshot | **4** | New code in one place, the snapshot service |

**Why the leaf missed G**: it lists the triggers as alternatives, but they do not exclude each other, and each covers a gap the others leave.

### Pick

**G.** A named request covers the agent's "before toolchain upgrade" and the first proof's deliberate break; the timer bounds what a rollback can lose when nobody asked; a snapshot when the task runner starts a task gives A's clean start for work handed to the box, without defining `processes/unit`'s unit; and a snapshot before a guest-image update makes rolling that update back a revert (`updates/rollback`). **The mechanism for the first box**: libvirt external, disk-only snapshots of the system disk, which Debian 13's libvirt reverts and deletes; a rollback is a revert and a guest restart, as `kernel/family` set for the first proof. Not memory snapshots: libvirt does not snapshot a virtiofs share and advises against reverting a guest that uses one to an earlier state, so a revert with memory would resume a guest whose view of the shared journal is stale (inference from that warning). Each snapshot records its name, its reason, who asked, and the head of Core's call log at that moment (used at `snapshots/dut-state`).

### What the innovative option costs

**E, a snapshot at every reasoning step**, so any step can be replayed or forked: `processes/unit` E decided first; a snapshot per step, hundreds per task (inference), which makes the qcow2 chain long or needs another mechanism; forking needs `layers` C's clones and their cost; and resuming memory state conflicts with the virtiofs shares. Inference: 2 to 4 weeks after `processes/unit` is decided.

### Depends on / unblocks

- **Depends on:** `kernel/family` (decided); `boot-image/layers`. `processes/unit` is kept open; G does not need it.
- **Unblocks:** `boot-image/snapshots/retention`, `boot-image/snapshots/during-plan`, `boot-image/updates/rollback`. Related, not carded: `bench-box/first-proof/rollback-step`.

### Facts used

- An external QEMU snapshot adds an overlay and can be taken live: [QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html), as cited in the leaf.
- libvirt deletes external snapshots from 9.0.0 and reverts them from 9.9.0: [libvirt NEWS](https://libvirt.org/news.html); Debian 13 ships 11.3.0: [packages.debian.org](https://packages.debian.org/search?keywords=libvirt-daemon&searchon=names&exact=1&suite=all&section=all).
- libvirt does not snapshot virtiofs-shared files, and "reverting to an earlier state is not recommended"; virtiofsd before 1.11 cannot take part in snapshots with memory: [libvirt virtiofs](https://libvirt.org/kbase/virtiofs.html).
- For the first proof, rollback is a disk snapshot and a restart: `notes/embarch-os/kernel/family/card.md`.
- The first proof's step 7 breaks the box's software and rolls back: `notes/embarch-os/bench-box/04-minimum-box.md`.
- Every lease-gated call becomes a numbered entry in Core's call log: `embarch-core/interfaces/call-log.md`.

## boot-image/snapshots/workspace

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Inside** | Rolls back with the guest | **5** | Nothing to build, but a rollback mid-plan deletes the build the plan needs, and since round 8 the engineer's tree goes with it |
| **B. Outside, in the guest** | A guest disk left out of snapshots | **5** | One `snapshot='no'` disk |
| **C. Outside, on the host**, read-only to the guest | The host checks the commit out and shares it read-only | **3** | A checkout service on the host (git and `west update` from a bundle that crossed the pipeline), a read-only share (libvirt 11.0 and later), and a writable build folder beside it; the host then runs `west`, a Python tool, on the sealed side |
| **D. Inside, guarded** | Rollback refused while a plan uses it | **4** | A check in the snapshot service; the workspace still goes at the next rollback |
| **E. One store for every source tree** | Test workspaces and the engineer's trees, out of every snapshot | **5** | B's disk holding both |

### Pick

**E, as `layers` F's kept disk**, with the filesystem note's rule that a test workspace is a fresh checkout per commit and is deleted when its work ends. A plan does not depend on the guest after the flash: the image a DUT is flashed with reaches the host at flash time, either as bytes `embarch-api` uploads to Core (what it does for a Core it classes as remote) or as a file in a host folder the guest writes at the same path, and the task runner keeps that artifact and its hash in its build record on the host. Which of the two applies to a guest is unchecked (Open item 6), and both are configuration, not suite changes. The commit and the dirty state stay claims, as the HIL notes record them today, because the agent is root of the disk they sit on; C is the later step that makes them observations.

### What the innovative option costs

**C, a host-side checkout**: a checkout service on the host that takes the commit from the bundle `network/crosses` carries, never from the guest; `west update` on the host with a rule that no project code runs there (west extensions, manifest imports); a read-only share per workspace and a writable build folder per build. Inference: 1 to 2 weeks, plus finding out whether `west update` alone ever runs project code.

### Depends on / unblocks

- **Depends on:** `permissions/root` (decided); `boot-image/layers`.
- **Unblocks:** `boot-image/snapshots/build-cache`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`. The same question: `notes/embarch-os/filesystem/01-workspace.md` Open item 5; related, not carded: `bench-box/role/source-edits`.

### Facts used

- `embarch-api` sends `firmware_path` as JSON to a same-machine or explicitly addressed Core, and uploads the artifact's bytes as multipart to a WSL2-host or remote Core: `embarch-api/spec/deployment.md`, `embarch-api/decisions/core-link.md` decision 15.
- Core's `firmware_path` is read from Core's own disk; `/flash` also takes multipart with a `firmware` part, kept under one file name in `staging/`: `embarch-core/interfaces.md`, `embarch-core/interfaces/hardware.md`.
- A workspace per commit, read-only to the agent, living as long as its work: `notes/embarch-os/filesystem/01-workspace.md` (recommended there).
- The commit and dirty state are the build's claims, apart from what Core observed: `notes/hil/12-prevention.md`.
- A libvirt disk marked `snapshot='no'` takes no part in snapshots: [libvirt domain XML](https://libvirt.org/formatdomain.html), as cited in the leaf. Read-only virtiofs from libvirt 11.0.0: [libvirt devel list](https://lists.libvirt.org/archives/list/devel@lists.libvirt.org/thread/GACWEU6BIL4YWGZBUIWXEZWKPHL465WP), read from a search summary.

## boot-image/snapshots/build-cache

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Inside** | Rolls back with the guest | **5** | Nothing to build; every rollback re-downloads toolchains and module trees |
| **B. Outside, writable by the agent** | Survives every rollback | **5** | The kept disk |
| **C. Outside, on the host, by content hash** | Written only by builds the host observes | **2** | Builds run in the guest, so the host observes none; C needs host-observed builds first (`placement/toolchains` A). ccache can read a cache read-only, but something trusted has to write it |
| **D. Split** | Downloads checked by hash, shared outside; compiler cache per workspace, inside | **4** | A cache layout on the kept disk and one setting each for west, the SDK and ccache |
| **E. No cache for evidence** | Evidence builds are clean; exploratory ones say they used a cache | **4** | A pristine build with ccache off is two build options; the task runner picks them by kind of build |

### Pick

**D, with E's rule.** Downloads (SDK versions, each in its version folder; module git objects) sit on the kept disk, shared across commits and projects; each is named by its version or its git object id, so a tampered download is a different name rather than a silent substitute (inference for git objects fetched by commit id). The compiler cache sits on the system disk, so a rollback drops it, which costs "a slow rebuild, not a wrong one" (the leaf's own inference). **Evidence builds are pristine and cacheless**: Zephyr skips ccache when `USE_CCACHE` is `0`, so nothing the agent wrote into a cache reaches a result. Exploratory builds use the cache and their result says so, as `apps/02-builds.md` recommends.

### What the innovative option costs

**C, a cache only observed builds write**: a host-driven throwaway build VM per evidence build, fed from the host's checkout, whose outputs the host hashes and whose ccache only those builds write, read-only to the agent's guest (ccache's `read_only` mode allows that side). Inference: 3 to 5 weeks, and each evidence build pays a VM boot; how much is unmeasured.

### Depends on / unblocks

- **Depends on:** `boot-image/placement/toolchains`, `boot-image/per-project`, `boot-image/snapshots/workspace`.
- **Unblocks:** `boot-image/snapshots/retention` (the kept disk's share of the drive). Related, not carded: `bench-box/hardware/storage`.

### Facts used

- ccache's key covers the input, the options and the compiler's identity, by default the compiler's size and modification time; a cache can be shared by setting one `cache_dir`; `read_only` uses existing results and adds none: [ccache manual](https://ccache.dev/manual/latest.html).
- Zephyr uses ccache whenever it is installed unless `USE_CCACHE` is `0`: [Zephyr USE_CCACHE](https://docs.zephyrproject.org/latest/build/cmake-ref/variable/USE_CCACHE.html), as cited in the leaf.
- Several SDK versions can sit under one folder that `ZEPHYR_SDK_INSTALL_DIR` names: [Zephyr SDK](https://docs.zephyrproject.org/latest/develop/toolchains/zephyr_sdk.html).
- The cache beside the workspaces, and pristine for evidence, incremental for speed: `notes/embarch-os/filesystem/01-workspace.md`, `notes/embarch-os/apps/02-builds.md` (recommended there).

## boot-image/snapshots/retention

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. The last N** | A fixed count | **5** | A count and a delete, on the snapshot service's timer |
| **B. For a set time** | Such as a week | **5** | The same, by age |
| **C. Thinned with age** | Hourly, daily, weekly | **4** | A short script; each external snapshot dropped from the middle is a merge libvirt runs, a copy rather than a delete |
| **D. Kept by meaning** | Named ones and those a result cites are kept | **4** | The task runner already knows which snapshot a task started from, so a result can cite it; new code in the runner |
| **E. Until space runs short** | The oldest snapshot nothing cites goes when free space falls under a threshold | **4** | A free-space check on the snapshot service's timer |
| **F. None past its task** | Dropped on success, kept on failure | **3** | Needs a settled task (`processes/unit` is kept open) |

### Pick

**E, with A's count as a ceiling and D's rule for what is never dropped.** Named snapshots and those a result cites are kept; when free space on the drive falls under a threshold, the oldest uncited snapshot goes first; and the uncited ones never pass N, to keep the qcow2 chain short (inference: a long chain slows every read that falls through it). A snapshot costs space only as the guest diverges from it, so the threshold is the real limit, and both numbers are set once the T480's drive is chosen (`bench-box/hardware/storage`). Dropping an external snapshot is a merge that libvirt runs, which copies blocks, so the service prunes from its timer when no build is running.

### What the innovative option costs

**D taken all the way**, every snapshot a result cites kept as long as the result, so its environment can be booted again: storage that grows with results on a box with one main drive (a second only in the WWAN slot); or cited snapshots moved off the box as large objects, which `network/crosses` leaves open (its Open item 4); or a rebuild from the definition plus the agent's diff, which `kernel/base` says is pinned, not bit-identical. Inference: the first two are weeks each; the third is not available.

### Depends on / unblocks

- **Depends on:** `boot-image/snapshots/when`, `boot-image/layers`.
- **Unblocks:** related, not carded: `bench-box/hardware/storage` (the drive's size).

### Facts used

- A btrfs snapshot first shares every block with its original: [btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html); QEMU overlays form a chain, and dropping one from the middle merges it into a neighbour: [QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html); both as cited in the leaf.
- `qemu-img snapshot` lists, applies, creates and deletes internal qcow2 snapshots, and qcow2 holds several: [qemu-img](https://www.qemu.org/docs/master/tools/qemu-img.html).
- libvirt deletes external snapshots from 9.0.0: [libvirt NEWS](https://libvirt.org/news.html).
- The T480's storage: one 2.5-inch drive or one M.2 2280 SSD as the main drive, a second only in the WWAN slot: [Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary.

## boot-image/snapshots/during-plan

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Never a consequence** | The plan runs on the host from artifacts outside the guest | **4** | Already true for the steps Core runs: a Test run's go is the person's, Core's executor runs it on the host, and its smoke check reads the images back from the chip. New: the task runner keeps every artifact a plan needs on the host |
| **B. Deferred** | The rollback waits for the running plan | **4** | The snapshot service asks the task runner whether a guest step is running |
| **C. A consequence** | Cancel, safe-off, ask the person | **3** | Core's cancel and safe-off exist; asking needs an approval request through the pipeline, which the first box has only as a task page |
| **D. Allowed and recorded** | The plan runs on; its result says so | **4** | A log line, but it breaks a step running in the guest, such as a build |
| **E. Refused while the bench lease is held** | Whoever asks | **4** | The lease is readable from Core; it also blocks rollbacks during long Core runs, where the guest does not matter |

### Pick

**A for every step Core runs, B for the steps that run in the guest.** A guest rollback touches no hardware and pushes, sends and publishes nothing, so under round 3 it is not a consequence and never asks. A step Core runs, a Test run or a host study, holds everything it needs on the host and cannot be reached by a guest rollback; a step that runs in the guest (a build, a flash call from the guest's `embarch-api`) finishes first, and the rollback entry says it waited and for what. Core gains no state and no rule; the task runner and the snapshot service each gain one check.

### What the innovative option costs

**C, a rollback during a plan as a consequence**: an approval request type over the pipeline, a cancel and a safe-off on every rollback during a run (bench time lost, the DUT's outputs switched off), and the agent unable to recover its own world until a person answers. Inference: 1 to 2 weeks for the request type once `network/crosses`' approval objects exist, and every unattended night with a stuck guest becomes a stuck night.

### Depends on / unblocks

- **Depends on:** `permissions/root` (decided); `boot-image/snapshots/workspace`, `boot-image/snapshots/when`. `processes/unit` is kept open; the runner's own task is enough here.
- **Unblocks:** `boot-image/snapshots/notice`.

### Facts used

- A Test run's go takes the person's token only; Core's executor runs it; a resumed run's smoke check reads the images back: `embarch-core/interfaces/test-runs.md`.
- While a run is live Core refuses every hardware call that is not the run's own; a graceful stop runs Core's safe-off: `notes/hil/12-prevention.md`.
- A rollback mid-plan that deletes the build a plan is about to flash would break the plan: `notes/embarch-os/filesystem/01-workspace.md`.
- The proposed definition of a consequence, an act whose effect survives a rollback: `notes/embarch-os/permissions/01-consequences.md` (not yet answered).

## boot-image/snapshots/notice

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Silent** | Recorded in the box's log only | **5** | An entry in the task log |
| **B. In the next report** | Named in the next digest or report | **4** | The digest tool lists rollbacks since the last report from the task log |
| **C. Told at once** | Every rollback reaches the engineer as it happens | **3** | An entry the person's devices draw is seen when they look; "at once" needs a push path the first box does not have |
| **D. By what it drops** | Told at once when it drops an unproposed change or the engineer's work | **3** | `virt-diff` lists what changed since the snapshot; telling "proposed" from "unproposed" needs the record of proposed diffs, which does not exist yet |
| **E. Asked while the engineer is in** | An agent's rollback waits for the engineer working in the guest | **3** | The host has to know the engineer is working in the guest, a signal that comes from inside the agent's root |

### Pick

**B, with `virt-diff`'s list in the entry.** Every rollback is an entry in the host's task log, out of every rollback's reach, naming the snapshot, who asked, why, and what it dropped as `virt-diff` lists it between the snapshot and the disk being discarded; the digest and the next report name it. With the engineer's trees on the kept disk, a rollback cannot drop the engineer's work, which is the case C and E exist for. A rollback the engineer starts is theirs and needs no notice. D grows out of the same list once proposed diffs are recorded.

### What the innovative option costs

**C or D**: a push path to the person's devices (the first box serves a read-only task page, and `network/crosses` E's copy is "append, then wait for the copy"), inference 1 week once a channel exists; D also needs every proposed diff recorded and compared against `virt-diff`'s output, inference 1 to 2 weeks after `kernel/base`'s diff proposals exist.

### Depends on / unblocks

- **Depends on:** `network/crosses`, `ui/surface`, `shell/view` (decided); `boot-image/placement/journal`, `boot-image/snapshots/workspace`.
- **Unblocks:** —.

### Facts used

- `virt-diff` compares two disk images, or a VM and an earlier snapshot of it: [virt-diff](https://libguestfs.org/virt-diff.1.html).
- The rollback itself is to be recorded where it cannot reach (recommended): `notes/embarch-os/boot-image/02-snapshots.md`.
- A named risk: a rollback that loses work the engineer wanted: `notes/embarch-os/12-idea-disposable-box.md`.
- The first box serves `embarch-ui` through the tunnel and a read-only task page: `notes/embarch-os/ui/surface/card.md`.

## boot-image/snapshots/dut-state

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Nothing** | Core's record says what was flashed; the next run reads it back | **5** | Core unchanged and already persists it |
| **B. Mark it** | The rollback names every DUT flashed since the snapshot | **4** | The snapshot records the head of Core's call log; the rollback reads the `/flash` entries after it from `GET /call-log`; no Core change |
| **C. Restore it** | The rollback reflashes each DUT's recorded image | **2** | Core keeps one staged file, not every image; a reflash is a hardware act that asks; a reflash does not restore settings the firmware keeps in flash (inference) |
| **D. A DUT rollback every task** | Each task ends by reflashing a known-good image | **3** | A known-good image per DUT, declared and kept; bench time and a flash per task, each asking or inside a grant |
| **E. Refuse** | Wait until the DUT is reflashed from a kept build | **3** | Puts a hardware act in front of a software rollback |

### Pick

**B, read-only.** Core already holds what matters: what it flashed (`flashed-images.jsonl`, kept across restarts), every flash call (the call log), and a readback that says whether the chip still holds it. The rollback entry lists the flashes since the snapshot, so the agent's next digest says "this DUT holds an image built in a world since rolled back, from this commit"; under the workspace pick that image and its hash are still on the host, so nothing about the DUT is lost with the guest. The next plan's readback decides whether to trust it. No hardware act, nothing asks, and A is what remains if the list is not wanted.

### What the innovative option costs

**C or D, a DUT rollback**: every flashed image kept on the host with its flash parameters; a reflash under a grant once the gate chip checks grants (`drivers/pins`, `permissions/root`); and a rule for what a reflash does not restore, such as settings partitions, unless it erases them (inference). Inference: 1 to 2 weeks after the grant format exists, and a flash per task on every bench board that takes part.

### Depends on / unblocks

- **Depends on:** `drivers/pins` (decided); `boot-image/snapshots/workspace`, `boot-image/snapshots/when`, `boot-image/placement/journal`.
- **Unblocks:** `notes/embarch-os/12-idea-disposable-box.md` Open item 6 (whether the DUT gets its own rollback).

### Facts used

- Core keeps a persisted record of what it flashed, not of what the chip holds, re-read at start: `embarch-core/spec.md`; the readback states `holds`, `differs` and `claim`: `embarch-core/interfaces/image-readback.md`.
- `GET /call-log?from=&to=` returns entries by position, each with its `seq` and arrival time; every lease-gated route, `/flash` among them, becomes an entry: `embarch-core/interfaces/call-log.md`, `embarch-core/interfaces.md`.
- `/flash` keeps an uploaded image under one file name in `staging/`: `embarch-core/interfaces/hardware.md`.
- On every service start Core sets each bench board's last flasher to "unknown": `notes/hil/12-prevention.md`.

## boot-image/updates/trigger

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Only when the person asks** | Nothing updates unasked | **5** | Nothing to build |
| **B. On a schedule** | Prepared in a quiet window; the person's signature applies it | **3** | Needs CI images (`build-site` B), two slots and a quiet-window check (no plan, no lease) |
| **C. Proposed by the agent** | It notices a release, tries it, presents the result | **3** | Needs a release feed, a second slot or a spare snapshot, a smoke plan and an approval card |
| **D. Pulled by work** | A task names the OS commit it needs | **2** | Several OS versions installed and chosen per task |
| **E. Split by part** | Guest on a schedule, host when asked | **3** | Two update paths to build |

### Pick

**A, with C's reading half.** Nothing on the host or in the suite updates itself: the person starts every host and suite update. The box's agent may read the release list and say in its digest that a newer suite release exists, since a read is no consequence, but it prepares nothing. This fits the suite's own rhythm: a release is cut when a deliverable needs an attested run, so updates are rare and deliberate. Inside the guest the agent updates its own packages as `03-updates.md` recommends, after a snapshot; Claude Code stays at the version the image pins (`placement/agent-runtime`).

### What the innovative option costs

**C, the agent proposes and tries**: two host slots with boot counting, CI-built images (`build-site` B), a smoke plan that runs on the new slot, and a card for the person's one approval. Inference: 3 to 5 weeks after the definition is written.

### Depends on / unblocks

- **Depends on:** `boot-image/build-site`, `boot-image/placement/agent-runtime`.
- **Unblocks:** `boot-image/updates/offline`, `boot-image/updates/version-skew`.

### Facts used

- An OS update is a commit the person signs, booted into the second slot and kept only if a smoke plan passes: `notes/embarch-os/kernel/base/card.md`.
- A suite release is cut when a deliverable needs an attested run; daily work stays on the development Core: `embarch-release-signing-proposal.md`.
- `systemd-sysupdate` keeps several versions in A/B style and deletes old ones past `InstancesMax`: [systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html).
- Claude Code's `DISABLE_UPDATES` blocks every update path: [Claude Code setup](https://code.claude.com/docs/en/setup).

## boot-image/updates/offline

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Not at all** | Updates only with the internet | **5** | Nothing to build; a LAN-only box never updates |
| **B. From the workstation, through the pipeline** | A signed object in the workstation's log, fetched by hash | **3** | A suite archive or an image is a large object, which `network/crosses` leaves open (its Open item 4); the first box's task route has no upload for one |
| **C. From a mirror on the LAN** | A mirror the box is set up to trust | **4** | `systemd-sysupdate` fetches URL sources with a `SHA256SUMS` manifest and checks it by default; any HTTP folder on the LAN serves; trust comes from the signature, not the mirror. It is one more service someone runs |
| **D. By hand at the box** | A signed archive on removable media, the person present | **4** | `embarch install-core` takes a folder or an archive and `verify-release` checks it offline; `systemd-sysupdate` takes a local folder as a source but checks nothing local, so the check runs first. New: one install step on the host that reads removable media |
| **E. As a definition commit** | The box builds the update from sources the workstation relays | **2** | `build-site` A's cost, plus every package relayed over the LAN |

### Pick

**D, with B as its later form.** The person carries the signed suite release, and later the signed image, to the box on a USB drive; the host's install step runs the offline signature check before anything installs, and the person's presence at the box is the approval that a host with no login otherwise has no way to take. The archive is the same file B would carry as an object, so when replication carries large files only the transport changes, not what is checked. **One catch, from the suite's own docs:** the offline check embeds Sigstore's trust root, which ages by a new log shard about every six months, so a box offline for long enough cannot verify a newer release without network (Open item 5).

### What the innovative option costs

**B, an update as an object through the pipeline**: large-object replication with resumable transfers over the LAN or a relay (`network/crosses` Open item 4), and an install on the host triggered by an object instead of a person at the box, which needs the person's signed approval mapped onto the install step. Inference: 2 to 3 weeks on top of the replication layer `network/crosses` already costs.

### Depends on / unblocks

- **Depends on:** `network/crosses` (decided); `boot-image/build-site`, `boot-image/updates/trigger`.
- **Unblocks:** —.

### Facts used

- `embarch verify-release` checks offline and fetches nothing; `--refresh-trust-root` alone fetches; `embarch install-core` takes a folder or an archive: `embarch-umbrella/spec/commands.md`.
- The embedded trust root ages by a new log shard about every six months, so an older `embarch` needs `--refresh-trust-root`, and network, for a release logged to a newer shard: `embarch-release-signing-proposal.md`.
- `sysupdate.d` sources may be `url-file`, `url-tar`, `tar`, `regular-file`, `directory` or `subvolume`; for the non-URL types `Path=` is a local path; `Verify=` applies only to the URL types, and "no integrity or authentication verification is done" for a `regular-file` source: [sysupdate.d](https://www.freedesktop.org/software/systemd/man/latest/sysupdate.d.html).
- `systemd-sysupdate` verifies downloads by default: [systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html), as cited in the leaf.

## boot-image/updates/rollback

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Only automatic** | The slot falls back on a failed boot or smoke plan; after that, fix forward | **3** | systemd-boot's boot counting is stock; slots, CI images and the smoke-plan check are not on the first box |
| **B. The person, any time** | The previous version stays installable; one act switches back | **4** | The suite: `install-core --allow-downgrade`, recorded; the host: the previous slot's boot entry once slots exist |
| **C. The agent proposes it** | It sees a regression and asks for the previous version | **3** | A regression rule, the digest and an approval card |
| **D. A trial window** | Automatic at first, the person's call after | **3** | A's parts plus a window rule |
| **E. Split by part** | The guest image like the agent's world; the host only by the person | **4** | A guest-image update is preceded by a snapshot (`snapshots/when` G), so undoing it is a revert; the host half is B |

### Pick

**E, with B as its host half.** A guest-image update is undone the way the agent's world always is, by reverting to the snapshot taken just before it: the agent's call, since it reaches no hardware. The hosted suite and the host image are the person's call, at any time: on the first box by reinstalling the previous signed suite release with `install-core --allow-downgrade`, which records the downgrade; once there are two slots, by booting the previous one, with systemd-boot's boot counting giving A's automatic fallback for a host that does not finish booting. Every result names the OS commit, so a change in behaviour after an update can be traced to it. The journal and Core's store sit on the data partition and are untouched by either (Open item 7 covers the one constraint this leaves).

### What the innovative option costs

**C or D, the box judging its own update**: a smoke plan that can call a regression, slots and CI images (`build-site` B), and the agent watching results across the update; its proposal still waits for the person. Inference: 3 to 5 weeks after `build-site` B exists.

### Depends on / unblocks

- **Depends on:** `kernel/base` (decided); `boot-image/placement/journal`, `boot-image/snapshots/when`, `boot-image/identity`.
- **Unblocks:** —.

### Facts used

- `install-core` refuses an older suite than `installed-release.json` unless `--allow-downgrade` is passed, and records it: `embarch-umbrella/spec/commands.md`.
- Boot counting lives in the boot entry's file name; an entry whose tries reach zero is sorted after the good ones and the loader boots the next newest, so the system reverts; `systemd-bless-boot.service` marks a boot good once `boot-complete.target` is reached; systemd-boot maintains the counters: [Automatic Boot Assessment](https://systemd.io/AUTOMATIC_BOOT_ASSESSMENT/).
- `systemd-sysupdate update [VERSION]` installs a named version: [systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html).
- Core's signing key, run log and confirmations sit in its protected store; a rolled-back hash chain is seen by the next reader: `notes/hil/12-prevention.md`.

## boot-image/updates/version-skew

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. Nothing, by design** | Typed objects; each side refuses a type it does not know | **4** | The task file carries a schema number; the runner refuses one it does not know |
| **B. Warn and go on** | The box tells the workstation's agent | **4** | The task route answers with the box's suite version and image identity; the workstation's client warns, as `embarch doctor` does |
| **C. Refuse the hand-off** | Until the versions match | **4** | Simple, but against the suite's own rule (umbrella decision 24) |
| **D. The task names its version** | Runs on a match, or answers with what it runs | **4** | Two fields in the task file and two in the result |
| **E. Converge** | The box proposes the matching update | **2** | Needs the update pipeline `updates/trigger` defers |

### Pick

**D, acting as B on a version mismatch and as A on a schema mismatch.** That is the suite's own rule carried over: version skew between Core and `embarch-api` is a warning, kept so on purpose while the suite iterates fast (decision 24), and a schema mismatch between them is a refusal (decision 33). A task names the suite and OS versions it was written against; the box runs it on whatever it runs, records both in the result and says so in its answer; a task file whose schema the box does not know is refused with the schema it does know. Nothing new crosses the pipeline beyond two fields each way.

### What the innovative option costs

**E, the two sides converge**: the box prepares the matching update for the person's signature, or names the release the workstation should install, which needs `updates/trigger` C's whole pipeline (slots, CI images, a smoke plan). Inference: that leaf's 3 to 5 weeks, plus a rule for which side moves.

### Depends on / unblocks

- **Depends on:** `network/crosses` (decided); `boot-image/identity`, `boot-image/updates/trigger`.
- **Unblocks:** —.

### Facts used

- Version skew between Core and the API stays a warning, not a refusal; a schema mismatch is a failure: `embarch-umbrella/decisions/schema-skew.md`, decisions 24 and 33, as the leaf cites them.
- Under `network/crosses` E the box runs only object types it knows, signed by keys it paired: `notes/embarch-os/network/crosses/card.md`.

## boot-image/workstation

### Options

| Option | What it is | Buildability | Why |
|---|---|---|---|
| **A. No image** | The suite's client side and a pipeline client on the engineer's OS | **5** | Today's suite, a WireGuard client and a browser |
| **B. The guest image only** | The agent's world as a VM or a WSL distro on the engineer's OS | **3** | `wsl --import` takes a tar file, so the guest image needs a tar form and WSL's own setup; interop must be off for the HIL boundary; Core's port has to be reachable from it |
| **C. Both images, nested** | The host image as a VM, the guest inside it | **3** | Windows 11 turns nested virtualization in WSL2 on by default, and on the machine this brief was written on `/dev/kvm` exists in WSL2 with QEMU and libvirt installed, so the host image can run there; the probes then reach the nested host through two USB hops, untried |
| **D. The full image as the machine's OS** | On a machine given over to it | **4** | Stock, as the box is; it is then a bench box, not a workstation |

### Pick

**A for the workstation role; C only as round 8's first test.** Round 8 put the first test on the owner's main PC, so there the box's images run as nested VMs: that is the bench-box role hosted on the workstation for a test, not the workstation's design, and it is the only place C is needed. Once the T480 is the box, the workstation needs only the client side: the task route and `embarch-ui` through the tunnel, as `ui/surface` and `network/crosses` already decided for the first box. Nothing replaces or seals the engineer's own OS, which holds work that is not disposable. One finding for that first test: the libvirt on the machine this brief was written on is 10.0, below the 11.0 that read-only virtiofs needs, so the test either takes a newer libvirt or shares the journal another way (inference).

### What the innovative option costs

**B or C as the workstation's design**: B needs a guest image that also boots as a WSL distro (a tar form, WSL's own init and networking), interop off, and a path to Core; C needs every probe passed through twice, Windows to WSL2 and WSL2 to the nested host, and nested KVM's speed for a Zephyr build measured. Inference: 1 to 2 weeks for B's WSL form; C's USB path is unproven.

### Depends on / unblocks

- **Depends on:** `kernel/base`, `network/crosses`, `ui/surface` (decided); `boot-image/layers`.
- **Unblocks:** `notes/embarch-os/workstation/01-role.md` Open item 1; `kernel/base` Open item 4 (whether the base is the same on both roles).

### Facts used

- `wsl --import <Distro> <InstallLocation> <FileName>` imports a tar file, with a `--vhd` option: [WSL custom distributions](https://learn.microsoft.com/en-us/windows/wsl/use-custom-distro).
- `.wslconfig`'s `nestedVirtualization` defaults to `true` and is available on Windows 11 only: [WSL configuration](https://learn.microsoft.com/en-us/windows/wsl/wsl-config).
- On the machine this brief was written on (Ubuntu 24.04 under WSL2, Intel Core Ultra 7 265U), `/dev/kvm` exists and QEMU 8.2.2 and libvirt 10.0.0 are installed: read on that machine, 2026-11-29. Whether it is the T14 is inference.
- libvirt accepts a read-only virtiofs share from 11.0.0: [libvirt devel list](https://lists.libvirt.org/archives/list/devel@lists.libvirt.org/thread/GACWEU6BIL4YWGZBUIWXEZWKPHL465WP), read from a search summary.
- The HIL boundary on a workstation is a dev container or a WSL distro with interop off: `notes/hil/12-prevention.md`.
- The first test on the main PC, the T480 as the first box, the engineer inside the agent's VM: `notes/embarch-os/01-interview.md`, round 8.

## Open

1. **The snapshot mechanism** (`questions.md` Open item 1b). This brief assumes libvirt external, disk-only snapshots of the system disk, reverted with a guest restart. Internal qcow2 snapshots would let any one snapshot be deleted without a merge, but `qemu-img` must never touch an image a running VM uses; which one prunes better on the T480 is unmeasured.
2. **Debian 13, or Debian 12 with backports, for the first host.** Debian 12's libvirt (9.0) neither reverts external snapshots nor exports a read-only virtiofs share; `kernel/base`'s buildable form named Debian 12.
3. **Whether a model gateway can front the account the box uses** (`notes/embarch-os/apps/03-agent-runtime.md` Open item 2). It fits an API-key account; whether it can stand in front of a subscription login was not checked.
4. **Toolchain pins outside Zephyr.** `placement/toolchains` D reads Zephyr's `SDK_VERSION`; whether each other toolchain the owner's projects use has a version to read from the commit is unchecked.
5. **An offline box and an aging trust root.** The offline signature check needs network once a release is logged to a newer Sigstore shard; carrying a newer `embarch` on the same USB drive only moves the question to who vouches for that binary.
6. **How the guest's `embarch-api` hands Core an image.** It uploads bytes to a Core it classes as remote, and sends a path to a same-machine or explicitly addressed one; a guest given Core's address explicitly would send a guest path Core cannot read, unless the build folder is a host folder mounted at the same path in the guest. Both are configuration; which one applies is unchecked.
7. **An older Core reading a store a newer Core wrote**, after a suite downgrade (`updates/rollback`); nothing in the suite's docs says whether Core's store formats are read backwards.
8. **Facts still to confirm**: the T480's storage and memory were read from search summaries, as were libvirt's read-only virtiofs version and `west sdk install`'s behaviour; build time, toolchain size and snapshot space on the T480 are unmeasured.
