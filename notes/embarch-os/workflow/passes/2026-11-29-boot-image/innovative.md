# passes/2026-11-29-boot-image: the innovative brief

**Status:** draft, 2026-11-29.

The innovative advocate's case on the nineteen questions in [questions.md](questions.md), in its order. Every rating and every pick is the advocate's, **recommended**, not the owner's. Innovation is rated on [the card template's scale](../../card-template.md#the-rating-scales). The owner's decisions in [01-interview.md](../../../01-interview.md) and the decided keystone cards are taken as fixed. **Web facts were read through a fetch tool's summary of the page cited, or from a search summary where marked**; each is to be confirmed against its page before a card rests on it. Anything else not read in a doc is marked inference.

**The picks hang together.** [kernel/base](../../../kernel/base/card.md) made EmbArchOS a repository: the images are outputs of a definition at a commit. These picks carry the same idea from the definition to the running box: **the agent's world has a history, like a repository.** Every state of the guest is a node named by hash; a rollback moves to an older node and deletes nothing; every act that leaves the world (a build for evidence, a flash, a proposal, a result) names the node it came from; retention keeps what something cites. What the world needs from outside (source, toolchains, the cache for evidence builds, the journal) is held by the host, read-only to the guest, and named by hash, so a rollback never reaches it. Images, toolchains and updates are objects in the signed logs of [network/crosses](../../../network/crosses/card.md), so they move the way a task does.

## boot-image/layers

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. One guest disk** | The sealed host and one writable guest; the agent's changes are its diff against the guest image | 2 | A VM with one disk is ordinary; what is new, the diff it can propose, is already decided at [kernel/base](../../../kernel/base/card.md) |
| **B. A task layer** | A throwaway overlay per task, dropped at its end, kept on failure | 2 | A fresh layer per job is a known pattern from build servers, newly applied to the agent |
| **C. A guest per task** | Each task boots its own clone of the guest, several side by side | 3 | Clones are known; parallel worlds for one agent at a bench are an arrangement no bench computer has |
| **D. A layer per change** | Each install or config change is its own overlay, droppable or proposable alone | 3 | Known overlays in a new arrangement; but in a stack, dropping a middle layer is a merge, not a delete |
| **E. A layer per project** | A layer between the guest image and the work, holding the project's toolchains | 2 | A known image-layer split, newly applied to the guest |
| **F. The world as a tree of states** (new) | The guest's disk is a tree of copy-on-write nodes. The agent always writes to a leaf. A snapshot freezes the leaf into a node, named by hash, and starts a new leaf on it. A rollback starts a new leaf on an older node and leaves the branch it left in place. A fork starts two leaves on one node, each its own VM. Every result, flash and proposal names the node it came from. When the person accepts the agent's diff into the definition, the next guest image is a new root. The source trees sit outside the tree ([snapshots/workspace](#boot-imagesnapshotsworkspace)) | 4 | The agent can try two fixes from one state and return to any cited state without losing the one it left; the engineer can boot the exact world behind any result |

**Why the leaf missed F**: it asks how many layers stack, but forking ([kernel/family](../../../kernel/family/card.md) E) and a rollback that loses nothing make the world's history a tree, not a stack.

### Pick: F

The question counts layers on the assumption that the world only goes forward or back; once it can fork, the stack becomes a tree. A tree answers B, C and D at once: a task is a branch, a second hypothesis is a sibling branch, and a single change is a node the agent can step back over. It needs no new storage mechanism: libvirt already records snapshots as a tree with parents and branches, and an external snapshot makes the old file read-only and writes to a new one, which is exactly "freeze the node, write the leaf". For the agent, a rollback stops being destructive, so it never loses a fix it made in passing, the first risk [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#risks) names. For the engineer, the node a result names is a machine they can boot and look at. **No computer at a bench keeps the history of the agent's machine as a tree its results point into.**

### What it costs

- **Chains have a cost.** Merging an overlay down invalidates every image between the base and the top, and a safe rebase needs the old backing file to exist, so pruning a middle node is a copy, not a delete; that falls on [retention](#boot-imagesnapshotsretention). Inference: a long qcow2 chain also reads slower; unmeasured.
- **A fork is a second VM**: on a T480, up to 32 GB of RAM split between the host and two guests (search summary).
- **Consistency**: a disk snapshot of a running guest is only crash-consistent unless the QEMU guest agent freezes the guest's filesystems first.
- **An index of nodes** that the guest cannot rewrite: it lives on the host, in the journal ([placement/journal](#boot-imageplacementjournal)).
- **What the buildable advocate will say**: A, one disk plus a host-side snapshot before each task, is enough for the first proof and needs no tree. The honest reply is that F's first build *is* A with one rule changed: a rollback keeps the branch it leaves instead of discarding it. The tree is what A becomes once nothing is thrown away on rollback.

### Depends on / unblocks

- **Depends on**: `kernel/family`, `kernel/base`, `permissions/root` (all decided); [snapshots/workspace](#boot-imagesnapshotsworkspace), which keeps the source trees out of the tree. `processes/unit` is kept open and F does not need it: a task is one way to open a branch, not the only one.
- **Unblocks**: `boot-image/snapshots/when`, `boot-image/snapshots/retention`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`, `boot-image/per-project`, `boot-image/updates/rollback`, `boot-image/workstation`.

### Facts used

- libvirt disk snapshots are internal or external; for an external snapshot "the original file becomes read-only" and the new file holds "the read-write delta of all disk changes since the snapshot". Snapshots form a tree through their parent relation, and a branch forms when one reverts to a snapshot that has a child and takes another. On a running guest a disk-only snapshot is "likely to be only crash-consistent rather than clean". Source: [libvirt snapshot XML format](https://libvirt.org/formatsnapshot.html).
- `virsh snapshot-create-as --quiesce --disk-only` has the QEMU guest agent freeze the guest's filesystems for the snapshot, and needs the agent installed in the guest. Source: [Red Hat, using the QEMU guest agent with libvirt](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/7/html/virtualization_deployment_and_administration_guide/sect-using_the_qemu_guest_virtual_machine_agent_protocol_cli-libvirt_commands) (search summary).
- `qemu-img commit`: "all images between BASE and the top image will be invalid"; a safe `rebase` "only works if the old backing file still exists". Source: [qemu-img](https://www.qemu.org/docs/master/tools/qemu-img.html).
- QEMU overlays form a chain, merged with `block-commit` or `block-stream`. Source: [QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html), as cited by the leaf.
- The T480 takes up to 32 GB of RAM. Source: [Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), search summary, as the leaf says.

## boot-image/placement/agent-runtime

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. In the agent's layer** | The agent updates its runtime like any tool; a rollback undoes a bad update | 2 | What any root user does, newly applied to the agent; it leaves every limit the runtime enforces within the agent's reach |
| **B. Pinned in the guest image** | The definition fixes the version; root still controls the running copy | 1 | A pinned package in an image |
| **C. Runtime in the guest, limits on the host** | A host gateway holds the credential, meters tokens, enforces the budget; the task runner and the digest are host services | 3 | A model gateway is a known part; putting it below a guest the agent is root of is an arrangement no bench computer has |
| **D. Runtime on the host** | The loop runs sealed on the host and acts into the guest through one channel | 3 | Strong separation, but every runtime release becomes a host image the person signs |
| **E. Two runtimes** | An OS-native loop on the host for unattended work, Claude Code in the guest beside the engineer | 3 | Known parts, arranged by who is watching |
| **F. The host is the model's only door** (new) | The runtime lives in the guest, where the agent may change, update or rewrite it. The host runs a gateway that is the guest's only route to the model. It holds the credential, opens and closes each reasoning step with a budget, adds the OS's digest ([shell/view](../../../shell/view/card.md) E) to the start of each step, and writes every request and reply to the task's log. Unattended work and the sessions the engineer runs in the guest pass through it alike | 4 | Whatever runtime the agent runs, the OS sees, bounds and keeps every reasoning step; the engineer can replay exactly what the model was asked and answered behind any result |

**Why the leaf missed F**: it treats the gateway as a limit (a credential and a budget), not as the place the OS meets every reasoning step.

### Pick: F

The worry behind the leaf is that an agent that can update its own runtime can change its own limits. F answers it by putting every limit where the runtime is not: the credential, the budget, the step boundaries, the digest and the record of what was asked all sit on the host, and the guest's network reaches the model only through it ([permissions/root](../../../permissions/root/card.md)'s filtered network). The agent may then improve its own runtime, a newer Claude Code, a skill or an OS-native loop it writes itself, and nothing it changes raises a limit; a change it wants kept is a diff it proposes ([kernel/base](../../../kernel/base/card.md)). The OS composes the opening context at the wire, so the decided view holds for any runtime, including one built for a person at a terminal, without its cooperation (inference: it needs the gateway to add to the request). "The model is a device the OS calls", the innovative case of [processes/unit](../../../processes/unit/card.md), becomes literal: the model is a device on the host, and the guest holds a driver for it. **No bench computer keeps a replayable record of every model exchange behind a result.**

### What it costs

- **The main risk: the gateway has to keep pace with the runtime.** Claude Code's own docs say a gateway that does not forward new capabilities breaks the matching features and must be updated as Claude Code evolves. On a sealed host, each such fix is a host image the person signs (inference: unless the gateway ships as its own signed extension of the host).
- **Adding the digest to a request** may disturb the runtime's prompt caching or its expectations (inference, unmeasured). The fallback is the decided first build: the digest as a tool the agent calls first.
- **Every exchange is stored**: prompts carry code and logs, so the log grows; it follows the journal's retention.
- **The engineer's own sessions in the guest**: if they use the box's credential through the gateway, their usage is the box's; if they use their own, root in the guest can read it (inference).
- **What the buildable advocate will say**: C with a stock gateway, or B, pinned. The honest reply is that F is C plus two features, logging every exchange and adding the digest, and C is its first build; the managed-settings lock that forces a gateway sits in the guest, where root can edit it, so only the host's network filter makes the gateway the only door.

### Depends on / unblocks

- **Depends on**: `permissions/root`, `kernel/base`, `shell/view`, `network/crosses` (all decided); `processes/unit` is kept open, and F works whether its answer is D or E; [placement/journal](#boot-imageplacementjournal), where the exchanges land.
- **Unblocks**: `boot-image/updates/trigger` (runtime updates are the agent's own), `boot-image/updates/rollback`, `boot-image/placement/journal`.

### Facts used

- A gateway keeps "the provider key ... server-side", tracks usage, enforces "budgets and rate limits", and logs "every model request"; Claude Code is pointed at one by `ANTHROPIC_BASE_URL`; "a gateway that doesn't forward them breaks the corresponding features, so the gateway product needs to be kept updated as Claude Code evolves". Managed settings can force the gateway with `allowedProviders`. Source: [Claude Code, other LLM gateways](https://code.claude.com/docs/en/llm-gateway).
- An administrator of the machine can edit the managed settings source. Source: [managed settings](https://code.claude.com/docs/en/managed-settings.md), as cited by the leaf.
- `AF_VSOCK` carries communication between virtual machines and their host, "independent of virtual machine network configuration", addressed by a context identifier and a port. Source: [vsock(7)](https://man7.org/linux/man-pages/man7/vsock.7.html).
- Claude Code updates itself unless `DISABLE_AUTOUPDATER` is set. Source: [setup](https://code.claude.com/docs/en/setup), search summary, as the leaf says.

## boot-image/placement/journal

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. A host store, append-only through a host service** | The guest reads it and adds to it only by asking the service | 2 | An append-only store behind a service, newly applied to the agent's memory |
| **B. A guest disk of its own**, out of every snapshot | The agent writes it freely | 1 | A separate disk; the agent can rewrite its own history |
| **C. Split by writer** | The task log on the host; the lessons on a guest disk out of snapshots | 2 | Right about who writes what, but the lessons stay rewritable by the agent and die with the guest's disk |
| **D. The box's signed log is the journal** | The task log and the lessons are signed objects in the box's log from `network/crosses`, held by the host and copied off the box | 4 | One record for the task log, the lessons and the evidence, held on the person's devices too; nothing on the box, a reimage included, can undo it once copied |
| **E. In the guest, copied out** | Both inside the rollback scope, every entry copied to the host | 2 | A mirror: the copy is the record, so it is A with a lag |

No option is added: D already holds the most innovative design, and the pick below says what it carries.

### Pick: D

[network/crosses](../../../network/crosses/card.md) decided that the box appends its task steps, results, evidence, state changes and questions to its own signed log, and [filesystem/memory](../../../filesystem/memory/card.md) decided that Core's logs plus a task log are the journal. D makes them one record: the task log **is** the box's log, and a lesson is an object in it. The host appends; the guest asks it to over one socket; every entry is named by its hash, so no rollback of the guest reaches it, and once it has been copied to the workstation side, not even a reimage of the box does. What keeps the agent's lessons apart from the OS's facts is not where they sit but who signed them: the host signs every entry and stamps its writer (the OS, Core, the agent, the person), so a reader never mistakes a lesson for an observation. A lesson is never edited, only superseded, and a retirement is an entry, as the memory card decided. With each entry naming the world node it was written in ([layers](#boot-imagelayers) F), "what did the agent's machine look like when it learned this" is one read. **The engineer holds the box's memory on their own devices, with the box switched off.**

### What it costs

- **The replication layer is not built**: `network/crosses` is reached through its D. The first build is A, an append-only, hash-named file on the host, written through one service; replication later copies it without changing what is written.
- **Append-only memory** means a corrected lesson is a new object; the digest has to fold each lesson to its current form, which is compositor work.
- **Growth**: the log holds every model exchange too, if [agent-runtime](#boot-imageplacementagent-runtime) F is chosen; large objects cross by hash on request ([network/crosses](../../../network/crosses/card.md), Open item 4).
- **What the buildable advocate will say**: A, or C, a host folder mounted read-only plus an append service, is all the memory card asked for. The honest reply is that A is D's first build, and D adds only the signature and the copy, which `network/crosses` already decided the box's log carries.

### Depends on / unblocks

- **Depends on**: `filesystem/memory`, `network/crosses`, `permissions/root` (all decided); [layers](#boot-imagelayers) for the node each entry names (optional: without F, an entry names the snapshot instead).
- **Unblocks**: `boot-image/snapshots/notice`, `boot-image/snapshots/retention` (the citations it keeps by), `boot-image/snapshots/dut-state`, `boot-image/updates/rollback`.

### Facts used

- Core's run log and call log are hash-chained, with their heads in Core's protected store, which only Core's account may write. Source: [hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), items 2 and 3.
- The task log in the buildable form the memory card took is a plain append-only file, unsigned. Source: [filesystem/memory](../../../filesystem/memory/card.md), Open item 2.
- Each side of the pipeline appends its own signed objects, named by hash, and copies the other's log. Source: [network/crosses](../../../network/crosses/card.md).
- `AF_VSOCK` sockets between a VM and its host. Source: [vsock(7)](https://man7.org/linux/man-pages/man7/vsock.7.html).

## boot-image/placement/toolchains

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. In the host image** | Toolchains sealed with Core; builds as a host service | 2 | A sealed toolchain; but it brings the compiler into the host's trust base, and every SDK change becomes a host image |
| **B. In the guest image** | Pinned by the definition, moved by a signed guest image | 2 | A pinned image, newly applied; a toolchain the agent adds is a diff it proposes |
| **C. In the agent's layer** | Installed and updated freely; each result records the one it used | 1 | What every developer machine does |
| **D. Pinned by the project** | The firmware repo names its toolchain; the box fetches that exact set into a cache outside both images | 3 | Known pins (`west.yml`, an SDK version) in an arrangement where the box honours them exactly |
| **E. A build container per project inside the guest** | From the vendor's or Zephyr's published image | 2 | The container-per-project pattern, newly applied to the guest |
| **F. Toolchains as read-only volumes the host attaches, named by the project's commit** (new) | The project's commit names its toolchain: Zephyr's `SDK_VERSION`, `west.yml`, or a lock file the project adds. The host fetches that set once, checks its hash, keeps it as a read-only image outside both OS images and outside every snapshot, and attaches it to the guest, or to a sealed build guest ([build-cache](#boot-imagesnapshotsbuild-cache) F). The build's record carries the toolchain's hash **as something the host observed**. The agent may install any toolchain in its own world to explore; only an attached volume can stand behind evidence | 4 | The compiler joins the commit in what a result traces to, as an observation rather than a claim; an OS update never moves a project's toolchain |

**Why the leaf missed F**: it asks which image holds the toolchain; F holds it in no image, keyed by the project and attached by the side the agent cannot change.

### Pick: F

Today the toolchain is a claim: `run_study` sends Core the commit, the dirty state and the `west` version as claims, and Core's signed record carries them as such. F makes it an observation: the host attached exactly one read-only volume with a known hash, and the guest could not write to it. "Pinned toolchains per project", recommended in [03-updates.md](../../../boot-image/03-updates.md#ideas), becomes a mechanism rather than a policy: the OS image and the toolchain move independently, so an OS update never changes a firmware result, and reproducing an old result needs the firmware commit, the OS commit and a volume the box still holds by hash. For Zephyr projects the pin already exists in the project: each Zephyr commit names its SDK in `SDK_VERSION`, which `west sdk install` reads by default. systemd-sysext shows the shape of a volume: a read-only extension image merged over `/usr` or `/opt`, optionally verity-protected (inference that a toolchain fits it, since the SDK installs under a home directory by default). **The box would be the first bench computer where the compiler behind a result is observed, not reported.**

### What it costs

- **Toolchains with no pin in the repo** (vendor SDKs, a manufacturer's toolchain) need a lock file the project adds, a convention to define (inference).
- **Disk**: one volume per pinned version in use; on a T480 with one main drive (search summary), volumes need retention like nodes.
- **Fetching** needs the internet or a LAN source; volumes cross as objects ([updates/offline](#boot-imageupdatesoffline) F).
- **Installers that expect to write their install folder** may not run from a read-only volume (inference).
- **What the buildable advocate will say**: B, one guest image carrying the SDK, moved by a signed guest image, is stock. The honest reply is that B is F's first build, and F begins the day a second project pins a different SDK.

### Depends on / unblocks

- **Depends on**: `kernel/base` (decided); [layers](#boot-imagelayers), whose tree the volumes sit outside.
- **Unblocks**: `boot-image/per-project` (its pick uses this mechanism), `boot-image/snapshots/build-cache`, `boot-image/updates/trigger`, `boot-image/updates/offline`, `boot-image/build-site` (smaller images). Overlaps [apps/02-builds.md](../../../apps/02-builds.md#open) item 4, to be taken as one decision.

### Facts used

- `embarch-api` sends Core the commit, the dirty state and the `west` version as claims. Source: [apps/02-builds.md](../../../apps/02-builds.md#todays-build-path).
- Core's signed record carries the build's commit, dirty state and toolchain as claims. Source: [hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 1.
- The Zephyr repository records the SDK version tied to each commit in `SDK_VERSION`; `west sdk install` takes the version from it when `--version` is not given, and installs into `${HOME}/zephyr-sdk-<version>` by default. Sources: [Zephyr's `sdk.py` west command](https://pigweed.googlesource.com/third_party/github/zephyrproject-rtos/zephyr/+/02d0e96bf18cb7572019e48bdbee06e7da4d49c6/scripts/west_commands/sdk.py), [a copy of `SDK_VERSION`](https://pigweed.googlesource.com/third_party/github/zephyrproject-rtos/zephyr/+/cf45ab85d2d60b65f4a05fca509be09eabd28ade/SDK_VERSION) (search summary; confirm on the Zephyr docs).
- systemd-sysext merges extension images into `/usr` and `/opt` through overlayfs; images are "strictly read-only by default" and "may optionally carry Verity authentication information"; an extension may be a directory, a btrfs subvolume or a disk image. Source: [systemd-sysext](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysext.html).
- The Zephyr SDK ships `linux-x86_64` and `linux-aarch64` bundles. Source: [sdk-ng releases](https://github.com/zephyrproject-rtos/sdk-ng/releases), as cited by the leaf.

## boot-image/per-project

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. One image for every project** | Every toolchain the owner's projects need | 1 | One machine with everything installed |
| **B. One image per project** | Only that project's toolchains; the box boots the guest for the project at hand | 2 | Per-project machines are known; heavy to build and to switch |
| **C. A shared guest plus a layer per project** | The project's toolchains and module tree on top | 2 | A known layering, newly applied |
| **D. The project defines its guest** | The firmware repo carries its guest definition, or names a container image | 4 | The firmware commit and the OS commit together name the whole build environment |
| **E. One guest, a container per project inside it** | | 2 | Development containers, newly applied |

### Pick: D, composed rather than built whole

The project's commit carries a small fragment over the EmbArchOS guest definition: its toolchain pins, met by [placement/toolchains](#boot-imageplacementtoolchains) F's volumes, and any extra packages it needs. The box composes the project's world as a branch ([layers](#boot-imagelayers) F) of the one shared guest image plus that fragment, not as a separate image. "Builds from a commit" is decided for the firmware, and [kernel/base](../../../kernel/base/card.md) made it true of the OS; D closes the gap between the two, which is what the project needs from the machine. A firmware repo already carries half of that today (`west.yml`, `SDK_VERSION`), and development tools already accept an environment defined in the repo (`devcontainer.json`). With D, a project moved to a new box, or a second box, gets the same world from two commits; a box serves many projects without one project's SDK leaking into another's builds; and an environment change is reviewed in the same commit as the code that needs it. Under [round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines) the engineer works in the guest, so they get a world per project, opened like a branch.

### What it costs

- **A new file in firmware repos.** Projects the owner does not control may not take it; the fallback is a fragment kept beside the project on the box, keyed by its remote (inference). Whether `devcontainer.json` can serve as the fragment is unchecked.
- **Composition time** the first time a project's world is opened, unmeasured.
- **Disk**: a branch and its volumes per project.
- **The engineer switches worlds when switching projects**; the editor and tools in the guest have to follow (inference).
- **What the buildable advocate will say**: A, one image with every toolchain, is enough for one engineer's handful of projects. The honest reply is that A is D with one fragment, and it breaks the day two projects pin different SDK versions.

### Depends on / unblocks

- **Depends on**: [layers](#boot-imagelayers) (F), [placement/toolchains](#boot-imageplacementtoolchains) (F), `kernel/base` (decided).
- **Unblocks**: `boot-image/snapshots/build-cache`, `boot-image/workstation` (the same fragment opens the same world on both roles).

### Facts used

- A repository's `devcontainer.json` sits in `.devcontainer/` and defines a repeatable development environment: an image, a Dockerfile or a Compose setup, plus features, mounts and lifecycle commands. Source: [Development Container specification](https://containers.dev/implementors/spec/).
- Zephyr records each commit's SDK version in `SDK_VERSION`. Source: as in [placement/toolchains](#boot-imageplacementtoolchains).
- Zephyr's published container images carry the toolchains for every supported architecture in one image. Source: [zephyrproject-rtos/docker-image](https://github.com/zephyrproject-rtos/docker-image), as cited by the leaf.
- The T480 holds one drive in its main bay, and a second M.2 drive only in its WWAN slot. Source: [Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), search summary, as the leaf says.

## boot-image/build-site

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. On the box** | The box builds its own next images from the definition at a signed commit | 3 | A machine that rebuilds itself from a signed commit is an arrangement no bench computer has; it needs package sources and hours on a laptop processor (unmeasured) |
| **B. In CI** | Built and signed as suite releases are; the box downloads and checks them | 2 | How the suite's releases already work, newly applied to images |
| **C. On the workstation** | The engineer's machine builds them and sends them as objects | 2 | A known build host, newly applied |
| **D. Both, compared** | Built in CI and rebuilt on the box; installed only when the hashes agree | 4 | Two independent builds agreeing would let the box trust no single builder; **but it fails today**: the images are pinned, not bit-identical ([kernel/base](../../../kernel/base/card.md)), so the hashes would not agree |
| **E. Split by image** | The host downloaded whole and signed; the guest built on the box | 3 | Each image built where its owner is: the trust anchor in CI, the agent's world beside the agent |
| **F. E, and the box builds the agent's proposals before the person sees them** (new) | As E, and the box also builds a candidate guest from every diff the agent proposes, boots it as a branch ([layers](#boot-imagelayers) F), runs the smoke plan and the plans whose results the diff should touch, and attaches the comparison to the proposal | 4 | The agent's environment fixes reach the person already tested, so the person signs a measured change, not a guess |

**Why the leaf missed F**: it treats the build as delivery of the next image; on the box, the build is also how a proposal gets tested.

### Pick: F

[kernel/base](../../../kernel/base/card.md) decided that the agent's guest changes are a diff it can propose, and named the cost: review work for the person. F makes that review cheaper by having the box do the work first. The host is the trust anchor and stays where the suite's releases are already built: CI, signed, and checked offline by the box as `verify-release` checks a suite release. The guest is the agent's world, so building it on the box keeps the package set and the agent's diff in one place, and the box may build and try a candidate without asking anyone, because a candidate guest is one more branch of the agent's world and has no consequence outside it. The person then sees "this diff adds a newer CMake; the smoke plan and last night's plans pass on it, results unchanged" and signs once. **No bench computer tests a change to its own environment before asking for it.**

### What it costs

- **Package sources.** The box needs a reachable source of the pinned packages; offline it builds only from what it holds (inference). They can be carried as objects ([updates/offline](#boot-imageupdatesoffline) F).
- **Build time on a T480** is unmeasured; builds run in quiet windows, never during a plan.
- **Two build paths**, CI for the host and the box for the guest, each to keep working.
- **A candidate's results are never evidence about the main world**; each names its own node.
- **What the buildable advocate will say**: B for both images, one pipeline, stock tools, signed like the suite. The honest reply is that F's host half *is* B, and its guest half can start as B and move onto the box the first time the agent proposes a diff.

### Depends on / unblocks

- **Depends on**: `kernel/base`, `network/crosses` (decided); [layers](#boot-imagelayers) (F); [updates/offline](#boot-imageupdatesoffline), for package sources on an offline box.
- **Unblocks**: `boot-image/identity` (where the expected boot measurement is computed and signed), `boot-image/updates/trigger`, `boot-image/updates/offline`, `boot-image/updates/rollback`.

### Facts used

- The suite's releases are built and signed in CI with Sigstore keyless signing from GitHub Actions, one signed manifest per release, decided 2026-11-16; `embarch verify-release` checks a release offline. Sources: [release-signing proposal](../../../../../embarch-release-signing-proposal.md), [umbrella commands](../../../../../embarch-umbrella/spec/commands.md).
- The images are pinned, not bit-identical, so each result records the image hash beside the commit. Source: [kernel/base](../../../kernel/base/card.md).
- mkosi "generates customized disk images" and unified kernel images from distribution packages installed through `apt`, `dnf`, `pacman` or `zypper`; its README mentions no reproducible builds. Source: [mkosi](https://github.com/systemd/mkosi).
- `systemd-sysupdate` updates by A/B slots and verifies downloads by default. Source: [systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html), as cited by the leaf.

## boot-image/identity

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The image hash** | | 1 | What every image tool shows |
| **B. The OS commit**, short, the hash in the record | | 2 | A commit as a machine's name, newly applied to the box |
| **C. A version name** (`IMAGE_VERSION`) | | 1 | How distributions already name their images |
| **D. Words from the hash** | A few words a person can read aloud and compare | 3 | Voice comparison of a fingerprint is known; applied to the machine behind a result, no bench computer does it |
| **E. One per reader** | A name for the person, the commit and hash in every result | 2 | Two known forms side by side |
| **F. Words the box's hardware vouches for** (new) | The words come from what the host's TPM measured at boot, not from what the image says about itself. The expected boot measurement of each signed host image is computed when it is built; the box's TPM quotes the measurement it took; the person's paired device checks the quote and shows the words. The same words appear on the box's face, in the report and in the record, beside the OS commit and the hash. The guest's identity is the node it ran in ([layers](#boot-imagelayers) F), shown the same way | 4 | A person at the bench, or on the phone, confirms by reading a few words aloud that the box behind a result booted the image those words name, on the hardware's word rather than the box's |

**Why the leaf missed F**: it asks how an identity is shown, not who vouches for it; a sealed host with a TPM makes the second question answerable.

### Pick: F, staged

D first: words from the image hash, in the style of the PGP word list, beside the OS commit. F when pairing records the TPM's attestation key. On a sealed host with no login, everything a person knows about what the box runs is what the box tells them; F replaces the box's word with the TPM's. The T480 has a discrete TPM 2.0. systemd-stub measures the unified kernel image into PCR 11, a register otherwise unused, so the expected value can be precomputed and signed when the image is built (systemd-measure), which is where [build-site](#boot-imagebuild-site) F's CI already signs the host. The words do the human part and the quote's signature does the security part (inference): a few words are enough to catch a mismatch by eye, not to resist a forger. **"Which box ran this" becomes a sentence a person can say, and the hardware stands behind it.**

### What it costs

- **New code across pairing, the person's devices and the host**: an attestation key recorded at pairing, a quote route, and a verifier on the person's device (inference: weeks).
- **Few bits per word**: each PGP word carries 8 bits, so four to six words, beside the commit, not alone (inference).
- **Not every later box has a TPM**: an ARM single-board computer may not (inference); there the box stays at D.
- **What the buildable advocate will say**: C, a version name, which the suite already uses (`suite-v0.1.0`) and `os-release` supports. The honest reply is that F keeps C's name beside the words: the name is what a person types, the words are what a person compares.

### Depends on / unblocks

- **Depends on**: `kernel/base`, `network/crosses`, `ui/surface`, `permissions/root` (decided; the person's devices and pairing); [build-site](#boot-imagebuild-site), where the expected measurement is computed.
- **Unblocks**: `boot-image/updates/version-skew`, `boot-image/updates/rollback` (results name what they ran on in a form a person can check).

### Facts used

- `os-release` has `IMAGE_ID` and `IMAGE_VERSION` for systems shipped as whole images. Source: [os-release](https://www.freedesktop.org/software/systemd/man/latest/os-release.html), as cited by the leaf.
- The suite names releases by version and the release-signing proposal reports "Core: suite-v0.2.0, release verified"; Core serves its `binary_sha256` on `/status`. Sources: [release-signing proposal](../../../../../embarch-release-signing-proposal.md), [umbrella decision 56](../../../../../embarch-umbrella/decisions/schema-skew.md).
- Core shows a person its key's fingerprint at install, for comparing by eye. Source: [hil/12](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account).
- The PGP word list has 512 words, 256 of two syllables and 256 of three, alternated by byte position so that dropped, repeated or swapped words show; it was made for comparing key fingerprints by voice, and each word carries 8 bits. Source: [PGP word list](https://en.wikipedia.org/wiki/PGP_word_list) (search summary).
- systemd-stub measures 11 of the 12 sections of a unified kernel image into PCR 11, which "is otherwise not used and thus the result can be pre-calculated". Source: [systemd-stub](https://www.freedesktop.org/software/systemd/man/latest/systemd-stub.html).
- systemd-measure can "pre-calculate and sign the expected TPM2 PCR 11 values" for a unified kernel image. Source: [systemd-measure](https://www.freedesktop.org/software/systemd/man/latest/systemd-measure.html).
- The T480's security chip is a discrete TPM 2.0, TCG certified ("may be disabled in some region"). Source: [Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF) (search summary).

## boot-image/snapshots/when

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Per task**, at its start | | 2 | A snapshot before each job, newly applied to the agent |
| **B. Before each change to the guest** | Taken by the OS when it sees an install, a removal or a config edit | 3 | Known hooks in a new arrangement; but the OS sees a change in a guest the agent is root of only if the guest reports it (inference) |
| **C. On a timer** | | 1 | What backup tools do |
| **D. Only on request**, named | | 2 | A named restore point, newly applied |
| **E. At every reasoning step boundary** | Any step can be replayed or forked from its own state | 4 | Changes what the agent can do, but needs `processes/unit` E, which is kept open |
| **F. Continuously** | Every write kept | 3 | Return to any moment; no mechanism checked |
| **G. Whenever the world is about to be cited** (new) | The OS freezes the agent's current leaf into a node ([layers](#boot-imagelayers) F) at every act whose record will name it: a build whose artifact goes to Core, a flash, a proposed diff, a push or a message, a result; at each reasoning step boundary, when the unit of work has one (E); and on a named request (D). The node's hash goes into the act's record | 4 | Every consequence names the exact world it came from, and the OS takes these snapshots at gates the agent cannot skip |

**Why the leaf missed G**: it looks for a schedule; the trigger that pays is a citation, an exit through one of the few consequence gates.

### Pick: G

[permissions/01-consequences.md](../../../permissions/01-consequences.md#how-the-os-tells-them-apart) found that every consequence is an exit through one of a few gates: Core's API, the network egress, the stores outside the snapshot. Those gates are where the world starts to matter outside itself, so they are where a snapshot pays: the node taken there is the one a result, a flash or a proposal will cite, and only cited nodes need keeping ([retention](#boot-imagesnapshotsretention) G). The gates are on the host, so the OS takes these snapshots without the agent's help and the agent cannot skip one. Between citations, named snapshots on request cover the agent's own risky steps, and step boundaries come free if `processes/unit` lands on E. A disk snapshot costs a new overlay file in QEMU or a new tree root in btrfs, so dozens a day are cheap (inference, unmeasured). **"What was the agent's machine when it flashed this board" stops being a reconstruction.**

### What it costs

- **Consistency**: a disk snapshot of a running guest is crash-consistent unless the guest agent freezes the filesystems; a guest agent inside a guest the agent is root of can refuse, and the snapshot then still happens, crash-consistent only (inference).
- **Latency at each gate**: a flash waits for freeze, snapshot and thaw; unmeasured.
- **Many nodes**, which [retention](#boot-imagesnapshotsretention) G has to collect.
- **What the buildable advocate will say**: A, per task, is simple to explain and needs no gate hooks. The honest reply is that A is G with one gate, the task's start, and G adds the gates the host already passes through.

### Depends on / unblocks

- **Depends on**: [layers](#boot-imagelayers) (F), [placement/journal](#boot-imageplacementjournal) (D, where the records carry the node), `kernel/family` (decided). `processes/unit` is kept open; only the step-boundary trigger waits on it.
- **Unblocks**: `boot-image/snapshots/retention`, `boot-image/snapshots/dut-state`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/notice`. Overlaps `bench-box/first-proof/rollback-step` (not carded yet).

### Facts used

- An external QEMU snapshot adds an overlay and can be taken live; a btrfs snapshot copies a tree root in the metadata. Sources: [QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html), [btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html), as cited by the leaf.
- A running guest's disk-only snapshot is likely crash-consistent only. Source: [libvirt snapshot XML format](https://libvirt.org/formatsnapshot.html). `--quiesce` needs the guest agent, which freezes the guest's filesystems. Source: [Red Hat, using the QEMU guest agent with libvirt](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/7/html/virtualization_deployment_and_administration_guide/sect-using_the_qemu_guest_virtual_machine_agent_protocol_cli-libvirt_commands) (search summary).
- Every consequence leaves through Core's API, the network egress or a store outside the snapshot, and Core refuses hardware routes without the live lease's token. Source: [permissions/01-consequences.md](../../../permissions/01-consequences.md#how-the-os-tells-them-apart).

## boot-image/snapshots/workspace

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Inside** | The workspace rolls back with the guest | 1 | A working tree in a VM, as on any computer |
| **B. Outside, in the guest** | A guest disk left out of snapshots | 2 | A separate disk; the agent can still change the tree between checkout and flash |
| **C. Outside, on the host** | The host checks the commit out, read-only to the guest; builds write a scratch area | 4 | The commit and a clean tree become what the box observed, not a claim the build makes |
| **D. Inside, guarded** | Rollback refused while a plan uses it | 2 | A lock, newly applied |
| **E. One store for every source tree** | Test workspaces and the engineer's tree, out of every snapshot | 3 | One place for source; but the engineer's tree is writable, so it cannot be the tree evidence is built from |
| **F. Two owners, one path into evidence** (new) | Test workspaces are C: the host turns a commit it holds, received as a git bundle over the log, into a read-only tree for the guest, and builds write to a scratch disk. The engineer's working tree is B: a guest disk outside every snapshot, theirs to edit. The only path from the engineer's tree to a result is a commit: "test what I have" makes a throwaway commit the host takes in and checks out like any other | 4 | A rollback never touches source, and every result's commit is one the host checked out itself |

**Why the leaf missed F**: it asks one question for two trees that have different owners.

### Pick: F

The HIL notes record the commit and the dirty state as the build's claim, apart from what Core observed, and [filesystem/03-evidence.md](../../../filesystem/03-evidence.md#bench-box) says the box's own checkout becomes an observation only if the agent cannot change the tree between checkout and flash. C does that by construction: the tree is the host's and read-only to the guest. [Round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines) put the engineer's own work in the guest, and that work is not disposable, so it sits on a disk no snapshot covers. Joining the two by "a commit, always" ([16-idea-builds-from-a-commit.md](../../../16-idea-builds-from-a-commit.md#how-it-could-work)) keeps one rule: evidence comes only from trees the host made. A rollback of the agent's world then reaches neither kind of source, which removes most of [during-plan](#boot-imagesnapshotsduring-plan) and [notice](#boot-imagesnapshotsnotice). The mechanism is stock: a read-only disk defaults to no part in snapshots, and a virtio-fs share can be read-only to the guest. **The box observes the source of every result it produces.**

### What it costs

- **A host service that checks out commits**, part of the sealed host image, and a scratch disk per build.
- **Builds that write into the source tree** fail on a read-only one (inference: a Zephyr build writes to a separate build folder, but some generators and scripts write beside the source).
- **The engineer's disk is outside every rollback**, so a mistake the agent makes there is not undone by one; its protection is git and a backup of its own, not the agent's snapshots (inference).
- **What the buildable advocate will say**: B, the filesystem note's recommendation, a guest disk out of snapshots. The honest reply is that B is in F, for the engineer's tree; for test workspaces, C costs one host service and turns a claim into an observation.

### Depends on / unblocks

- **Depends on**: `permissions/root`, `kernel/base`, `network/crosses` (decided; the bundles); [layers](#boot-imagelayers) (F).
- **Unblocks**: `boot-image/snapshots/build-cache`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`. Overlaps [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#open) item 5 and `bench-box/role/source-edits` (not carded yet): under F the agent's source edits happen in its own tree and reach a test only as a commit.

### Facts used

- The build's commit, dirty state and toolchain are carried as claims, apart from what Core observed. Source: [hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 1.
- `embarch-api` never knowingly runs a git command that changes the tree. Source: [apps/02-builds.md](../../../apps/02-builds.md#todays-build-path).
- A libvirt disk marked `snapshot='no'` takes no part in snapshots, and a read-only disk defaults to that. Source: [libvirt domain XML](https://libvirt.org/formatdomain.html), as cited by the leaf.
- virtiofsd's `--readonly` blocks writes from the guest without making the host folder read-only, and its docs suggest exporting a read-only bind mount for that; libvirt supports read-only virtio-fs with QEMU/KVM since 11.0.0. Sources: [virtiofsd](https://docs.rs/crate/virtiofsd/latest), [libvirt patch](https://patchew.org/Libvirt/ee41071aa7aae48357ec2dafee4739d67e285e94.1735910388.git.ajulis@redhat.com) (search summary).
- A commit can reach the box as a git bundle over the pipeline, and uncommitted work becomes a throwaway commit. Source: [16-idea-builds-from-a-commit.md](../../../16-idea-builds-from-a-commit.md#how-it-could-work).

## boot-image/snapshots/build-cache

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Inside** | Rolls back with the guest | 1 | A cache on the build machine, as anywhere |
| **B. Outside, writable by the agent** | Survives every rollback, keyed by commit and toolchain | 2 | Survives, but the agent can poison it |
| **C. Outside, on the host, by content hash** | Written only by builds the host observes; read-only to the agent | 3 | Read-only to the agent; but if the build runs in the agent's guest, the host sees that a build happened, not that its outputs are honest |
| **D. Split** | Checked downloads shared outside; compiler cache inside | 2 | A known split |
| **E. No cache for evidence** | Evidence builds always clean; exploratory builds say they used a cache | 2 | "Pristine for evidence" is a known build-server rule |
| **F. Two caches, and evidence builds run sealed** (new) | An evidence build runs in a throwaway build guest booted from the signed guest image, never the agent's world, given only the host's read-only workspace ([snapshots/workspace](#boot-imagesnapshotsworkspace) F) and the project's toolchain volume ([placement/toolchains](#boot-imageplacementtoolchains) F). It reads and writes a cache the host keeps by content hash, which only such builds write. The agent's own builds use a cache inside its world that rolls back with it | 4 | Evidence builds become incremental without trusting the agent, so "pristine for evidence" stops costing a full rebuild |

**Why the leaf missed F**: it asks where the cache sits; what decides whether it can be trusted is who writes it, and that depends on where the build runs.

### Pick: F

The leaf's own inference is right: a cache the agent can write is a cache it can poison, and a poisoned object reaches a later build that names a clean commit. C alone does not cure that while the build runs in the agent's guest. F moves the evidence build to a machine the agent never touched: a fresh guest from the signed image, given only inputs the host chose, run as a plan step with no model, as round 5 lets plans run. Its cache is written only by such builds, so a hit is an object a sealed build produced from the same inputs. ccache already has the shape: a shared storage that several builders read and write, a read-only mode, and a key over the compiler, its options and the source. The agent keeps a fast private cache for exploring, and a rollback costs it only a slow rebuild, never a wrong one. **Speed and evidence stop pulling against each other on a small box.**

### What it costs

- **A build guest per evidence build**: RAM and boot time on a T480, unmeasured.
- **ccache's own limits**: direct mode can miss a new header in rare cases, and the "sloppiness" options trade correctness for hits, so the sealed cache keeps the defaults; a hit still trusts ccache's hashing (inference).
- **Module trees** (the `west` workspace) want the same treatment: held by the host per manifest, read-only (inference).
- **What the buildable advocate will say**: E, a clean build for evidence and no cache to trust at all. The honest reply is that E is F with the sealed cache empty; F fills it once a clean build on the T480 proves slow.

### Depends on / unblocks

- **Depends on**: [snapshots/workspace](#boot-imagesnapshotsworkspace) (F), [placement/toolchains](#boot-imageplacementtoolchains) (F), [per-project](#boot-imageper-project), `kernel/base` (decided).
- **Unblocks**: `boot-image/snapshots/during-plan` (the plan's artifacts sit outside the guest), `boot-image/snapshots/dut-state` (the artifact a flash cites is kept), `boot-image/snapshots/retention`. Overlaps [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#open) item 3 (one cache or one per project): under F the sealed cache is keyed by content, so sharing across projects is safe by construction (inference).

### Facts used

- Zephyr uses ccache whenever it finds it, unless `USE_CCACHE` is `0`. Source: [Zephyr USE_CCACHE](https://docs.zephyrproject.org/latest/build/cmake-ref/variable/USE_CCACHE.html), as cited by the leaf.
- ccache's `read_only` uses existing results without adding new ones; `remote_storage` queries backends after the local cache, and the file backend suits "sharing a cache on an NFS directory"; the key covers the compiler, its options and the source (in direct mode, include files are checked through a manifest); "The direct mode fails to pick up new header files in some rare scenarios", and sloppiness options can produce false hits. Source: [ccache manual](https://ccache.dev/manual/latest.html).
- "Pristine for evidence, incremental for speed". Source: [apps/02-builds.md](../../../apps/02-builds.md#ideas).
- Plans run with no model. Source: [round 5](../../../01-interview.md#round-5-the-box-on-its-own).

## boot-image/snapshots/retention

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. The last N** | | 1 | What backup tools do |
| **B. For a set time** | | 1 | What backup tools do |
| **C. Thinned with age** | Hourly, then daily, then weekly | 2 | Backup thinning, newly applied to the agent's world |
| **D. Kept by meaning** | Named snapshots and those a result cites are kept; the rest go first | 3 | Retention by citation; no bench computer keeps a machine state because a result points at it |
| **E. Until space runs short** | The oldest uncited snapshot goes under a threshold | 2 | A known space policy |
| **F. None past its task** | Dropped on success, kept on failure | 2 | A known build-server habit |
| **G. Kept while cited, then reduced to a recipe** (new) | A node is kept while anything in the log cites it: a result, a flash, a lesson, a proposal, an open task, a name (D). Uncited nodes are collected oldest first when free space falls under a threshold (E). A cited node that costs too much is reduced to its recipe, the guest image it grew from and the list of what was installed, edited and removed since, so it can be rebuilt rather than restored. What each node holds alone is measured, not guessed | 4 | The engineer can ask for the machine behind any result, months later, and get the machine or the recipe for it, on one laptop drive |

**Why the leaf missed G**: it counts snapshots; once snapshots exist to be cited, the question is reachability, as in a repository's collection of unreachable objects.

### Pick: G

Under [layers](#boot-imagelayers) F and [when](#boot-imagesnapshotswhen) G, a node exists because something will cite it, so retention follows the citations: keep what the log reaches, collect what it does not. A btrfs snapshot shares its blocks with its neighbours, so a node costs only what it alone holds, and btrfs qgroups report exactly that, "exclusive" space being the data freed if the subvolume were deleted; the collector can then drop by bytes freed, not by count. The recipe step keeps old citations honest on limited storage: the [01-image.md](../../../boot-image/01-image.md#ideas) idea that the agent's layer is described by a file becomes the fallback form of a node, and a result older than its machine still names a world that can be rebuilt. **A bench keeps the machine states its results rest on, for as long as the results matter.**

### What it costs

- **A node rebuilt from its recipe is pinned, not identical** ([kernel/base](../../../kernel/base/card.md)); a result reproduced on it is a new run on a similar machine and says so (inference).
- **The node store leans to btrfs**: qgroups and cheap deletes exist there, while dropping a middle qcow2 node is a copy. That ties this card to `bench-box/hardware/storage` (not carded yet).
- **An index of citations** in the journal ([placement/journal](#boot-imageplacementjournal) D) that the collector reads.
- **What the buildable advocate will say**: A or F, simple counts anyone can predict. The honest reply is that a count drops the node a result cites; G's first build is D plus E, with the recipe step added once the drive first fills.

### Depends on / unblocks

- **Depends on**: [layers](#boot-imagelayers) (F), [snapshots/when](#boot-imagesnapshotswhen) (G), [placement/journal](#boot-imageplacementjournal) (D).
- **Unblocks**: `boot-image/updates/rollback` (older guest images stay reachable), `boot-image/snapshots/dut-state`, `boot-image/snapshots/notice` (what is about to become unreachable). Overlaps `bench-box/hardware/storage` (not carded yet).

### Facts used

- A btrfs snapshot first shares every data block with its original. Source: [btrfs subvolumes](https://btrfs.readthedocs.io/en/latest/Subvolumes.html), as cited by the leaf.
- Every subvolume and snapshot has a qgroup; "referenced" is the data reachable from it, "exclusive" the data "where all references to this data can be reached from within this qgroup", which is what deleting it frees. Source: [btrfs qgroups](https://btrfs.readthedocs.io/en/latest/Qgroups.html).
- Dropping a qcow2 overlay from the middle of a chain is a merge into a neighbour. Sources: [QEMU live block operations](https://qemu-project.gitlab.io/qemu/interop/live-block-operations.html), [qemu-img](https://www.qemu.org/docs/master/tools/qemu-img.html).
- The T480 holds one drive in its main bay. Source: [Lenovo PSREF, T480](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), search summary, as the leaf says.

## boot-image/snapshots/during-plan

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Never a consequence** | The plan runs on the host from artifacts outside the guest | 3 | The plan and the agent's world made independent; known parts, a new arrangement |
| **B. Deferred** | The rollback waits for the plan to end | 1 | A lock |
| **C. A consequence** | The plan is cancelled, safe-off runs, the person is asked | 1 | Treats an act inside the disposable world as one outside it |
| **D. Allowed and recorded** | The plan runs on; its result says a rollback happened | 2 | A note in the record |
| **E. Refused while the bench lease is held** | | 1 | A lock |
| **F. A rollback is a branch switch, so it reaches nothing a plan holds** (new) | Under [layers](#boot-imagelayers) F a rollback starts a new leaf on an older node and leaves the current branch in place. The plan's inputs are host-held: the sealed build's artifact ([build-cache](#boot-imagesnapshotsbuild-cache) F) and the read-only workspace ([workspace](#boot-imagesnapshotsworkspace) F). The node the plan's build came from stays cited, so kept. The agent may roll back at any time, mid-plan included, without asking, and the plan's result names the node its build came from | 4 | The agent can undo its own world while the night's plans keep driving the bench |

**Why the leaf missed F**: it assumes a rollback destroys the state it leaves.

### Pick: F

The question exists because a rollback might delete what a plan needs. With the plan's artifacts outside the guest and a rollback that deletes nothing, there is nothing left to protect, so a rollback is never a consequence. That matches the proposed test in [permissions/01-consequences.md](../../../permissions/01-consequences.md#what-a-consequence-is), "an act whose effect survives a rollback of the box": the plan's effect is outside the snapshot boundary, the rollback's is inside it. Core already refuses every hardware call that is not the run's own while a run is live, so an agent that has just rolled back cannot interfere with the run either. The guarded options cost the agent its own recovery for the length of a plan, which on a night of plans is the night. **The disposable world stays disposable even while the bench is busy.**

### What it costs

- **It holds only if every plan input is host-held**; a plan that reads anything from the guest breaks it, so the plan runner refuses guest paths (inference).
- **The digest has to tell the agent** that a plan is running from a node it has left ([shell/view](../../../shell/view/card.md)).
- **What the buildable advocate will say**: B or E, a lock, simplest to explain and to test. The honest reply is that A is the fallback if [layers](#boot-imagelayers) is A, and a lock is needed only while plan inputs sit in the guest, which [workspace](#boot-imagesnapshotsworkspace) F and [build-cache](#boot-imagesnapshotsbuild-cache) F remove.

### Depends on / unblocks

- **Depends on**: [layers](#boot-imagelayers) (F), [snapshots/workspace](#boot-imagesnapshotsworkspace) (F), [snapshots/build-cache](#boot-imagesnapshotsbuild-cache) (F), `permissions/root` (decided). `processes/unit` is kept open; F holds under its D or E.
- **Unblocks**: `boot-image/snapshots/notice`, `boot-image/snapshots/dut-state`. It narrows [03-updates.md](../../../boot-image/03-updates.md#bench-box)'s "never during a plan" to updates of the host.

### Facts used

- Proposed: a consequence is an act whose effect survives a rollback of the box. Source: [permissions/01-consequences.md](../../../permissions/01-consequences.md#what-a-consequence-is).
- While a run is live, Core refuses every hardware call that is not the run's own, and a graceful stop runs Core's safe-off. Source: [hil/12](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account).
- A rollback mid-plan that deletes the build a plan is about to flash would break the plan. Source: [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#bench-box).
- Reverting to a snapshot that has a child and taking another makes a branch. Source: [libvirt snapshot XML format](https://libvirt.org/formatsnapshot.html).

## boot-image/snapshots/notice

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Silent** | Recorded in the box's log only | 1 | A log line |
| **B. In the next report** | Named in the next digest or report | 2 | A summary entry, newly applied |
| **C. Told at once** | Every rollback reaches the engineer as it happens | 1 | An alert per event, which teaches the person to ignore alerts |
| **D. By what it drops** | Silent when nothing unproposed is lost; told at once when it drops an unproposed change or the engineer's work | 3 | Notice in proportion to loss is an arrangement no bench computer has |
| **E. Asked while the engineer is in** | A rollback waits while the engineer works in the guest | 2 | A presence check, newly applied |
| **F. The rollback is an entry with its diff, and only an orphan interrupts** (new) | Every rollback appends an entry to the box's log ([placement/journal](#boot-imageplacementjournal) D): the node left, the node returned to, why, and a short diff of the two (what was installed, edited, removed). The person's devices draw it with the next digest, with one action that returns to the branch left. The person hears at once only when the branch left holds an **orphan**: a change no proposal, result, name or lesson cites, such as a fix the agent made in passing; and before that, the agent is asked to propose it or say why not | 4 | The engineer never silently loses work the agent did, and never reads a rollback that lost nothing |

**Why the leaf missed F**: it asks whom to tell; once the diff is carried, the question becomes what is about to become unreachable.

### Pick: F

Under [network/crosses](../../../network/crosses/card.md) a rollback is already an entry in a log that reaches the person's devices, so "silent or told" is a question of priority, not delivery. Under [layers](#boot-imagelayers) F nothing is deleted at the rollback; what can be lost is what [retention](#boot-imagesnapshotsretention) later collects, an uncited branch. The moment that matters is therefore not the rollback but the orphan, and F raises it then, while it can still be saved. The diff is the [02-snapshots.md](../../../boot-image/02-snapshots.md#ideas) idea, "diff two snapshots, in few tokens", carried in the record, so the person sees what was undone in the terms they care about. The named risk in [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#risks), a rollback that loses work the engineer wanted, gets a mechanism instead of a warning.

### What it costs

- **A short diff of two disk states**: package lists and changed config files are easy; arbitrary file changes need a filesystem diff and a summary of it, which is new code (inference: btrfs send already describes the changes between two snapshots).
- **"Orphan" needs the citation index** that [retention](#boot-imagesnapshotsretention) G keeps.
- **The engineer's tree is outside every snapshot** ([workspace](#boot-imagesnapshotsworkspace) F), so a rollback seldom touches the engineer's work; what remains is settings they made in the guest (inference).
- **What the buildable advocate will say**: B, a line in the next report, is enough for one engineer. The honest reply is that B is F without the orphan rule, and the orphan rule is the one case where a line in tomorrow's report comes too late.

### Depends on / unblocks

- **Depends on**: [placement/journal](#boot-imageplacementjournal) (D), [layers](#boot-imagelayers) (F), [snapshots/retention](#boot-imagesnapshotsretention) (G), [snapshots/workspace](#boot-imagesnapshotsworkspace) (F), `network/crosses`, `ui/surface` (decided).
- **Unblocks**: `boot-image/updates/rollback` (an update's rollback is reported the same way).

### Facts used

- `btrfs send` "generates a stream of instructions that describe the changes between two subvolume snapshots", and `-p` produces an incremental stream from a parent present on both sides; every snapshot involved must be read-only. Source: [btrfs send](https://btrfs.readthedocs.io/en/latest/btrfs-send.html).
- On every service start, Core logs when it was stopped, so the gap is in its record: a precedent for recording a discontinuity where it cannot be undone. Source: [hil/12](../../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account).
- The person's devices hold copies of the two logs and draw them. Source: [ui/surface](../../../ui/surface/card.md).

## boot-image/snapshots/dut-state

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Nothing** | Core's record says what was flashed; the next run reads it back | 1 | What a bench computer does today |
| **B. Mark it** | DUTs flashed since the snapshot are marked as holding an image from a discarded world | 3 | A known flag, but tied to the world's history, which no bench computer tracks |
| **C. Restore it** | The rollback reflashes each DUT, asking | 3 | Ties the board to the snapshot; heavy, and a flash every rollback |
| **D. A DUT rollback every task** | Each task ends with a known-good reflash | 2 | A known build-server habit |
| **E. Refuse** | A rollback waits until the DUT holds a kept image | 2 | A lock |
| **F. The DUT is a pointer into the world's history** (new) | Every flash records the image hash with the commit and the node its build came from ([when](#boot-imagesnapshotswhen) G); Core's readback says what the chip holds. A rollback does nothing to the DUT. The digest shows the DUT as "holding the image built at node N", whether or not N is on the agent's current branch, and the build behind it stays kept because the flash cites it ([retention](#boot-imagesnapshotsretention) G, [build-cache](#boot-imagesnapshotsbuild-cache) F). Reflashing to match the agent's current world is offered, never automatic, and asks as any flash does | 4 | After any number of rollbacks, the engineer knows which world, and which machine state, produced what is on the board |

**Why the leaf missed F**: it treats the DUT as outside the history; the DUT is a record in it, as a remote branch is in a repository.

### Pick: F

The DUT is not disposable, and a rollback cannot change it, so the honest design makes its state traceable instead of pretending to undo it. Core already keeps `flashed-images.jsonl`, what it flashed, and reads back what the chip holds; F adds the node and keeps the build's artifact, so the leaf's inference, "after a rollback nothing on the box may still hold that image", stops being true: the flash cites the artifact, and retention keeps what is cited. The agent's next step starts from a digest that says what each board holds and from which world, so it never assumes the board matches the world it now stands in. Reflashing stays the person-gated act it is.

### What it costs

- **The node reference sits beside Core's record, not in it**: Core records what it flashed, and the box layer's task log adds the node (inference: Core unchanged).
- **Kept artifacts**: every flashed image a record cites stays on the box; firmware images are small (inference).
- **What the buildable advocate will say**: A; Core's record and readback already answer what the board holds. The honest reply is that A is right about the board and F only adds the link from the flash to the world and the artifact that produced it.

### Depends on / unblocks

- **Depends on**: [snapshots/when](#boot-imagesnapshotswhen) (G), [snapshots/retention](#boot-imagesnapshotsretention) (G), [snapshots/build-cache](#boot-imagesnapshotsbuild-cache) (F), [placement/journal](#boot-imageplacementjournal) (D), `drivers/pins` (decided).
- **Unblocks**: [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#open) item 6, whether the DUT gets its own rollback: under F, an offered reflash to the image matching a node.

### Facts used

- Core keeps a persisted record of what it flashed, not of what the chip holds (`flashed-images.jsonl`), and a readback answers what the chip holds. Sources: [Core spec](../../../../../embarch-core/spec.md), [Core image readback](../../../../../embarch-core/decisions/image-readback.md).
- On every service start Core sets each bench board's last flasher to "unknown"; Core's signed record carries the image readback. Source: [hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 1.
- The DUT is not disposable. Source: [12-idea-disposable-box.md](../../../12-idea-disposable-box.md#risks).

## boot-image/updates/trigger

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Only when the person asks** | | 1 | What a careful administrator does |
| **B. On a schedule** | Prepared in a quiet window, applied on the person's signature | 1 | What every OS updater does |
| **C. Proposed by the agent** | It notices a release, tries it, and puts the result in front of the person | 3 | Known parts; an agent that tests its own OS update before asking is new at a bench |
| **D. Pulled by work** | A task names the OS commit it needs, and the box prepares that update | 4 | The OS version follows the work, as a project's toolchain pin does |
| **E. Split by part** | The guest on a schedule, the host only when asked | 2 | A known split |

### Pick: D for the guest, C for the host

A hand-off names the guest OS commit it was written against, and the box composes the task's world from that guest image as a branch ([layers](#boot-imagelayers) F), building it when the task arrives ([build-site](#boot-imagebuild-site) F). The host moves only when the agent proposes it, after trying the candidate in the second slot against a known plan, and the person signs. [kernel/base](../../../kernel/base/card.md) made the OS a repository and has every result name the OS commit; D lets the work name it too, so a task runs on the OS it was written for, and an old firmware result can be re-run on the OS it first ran on. The guest is cheap to switch because it is a branch, not a reboot of the box; the host is the trust anchor and keeps the person's signature. Suite releases are cut seldom, when a deliverable needs an attested run, so a host proposal is rare and worth the person's attention. The runtime's own updates are the agent's, inside its world ([agent-runtime](#boot-imageplacementagent-runtime) F). **No bench computer chooses its OS version per task.**

### What it costs

- **Several guest images at once** on the drive; [retention](#boot-imagesnapshotsretention) keeps those cited.
- **A guest at an older OS commit carries an older `embarch-api`**, and a schema mismatch with the host's Core is a failure (umbrella decision 33), so a pulled guest must be schema-compatible with the host's Core, and the box refuses it otherwise (inference).
- **What the buildable advocate will say**: A, the person asks, for host and guest alike. The honest reply is that A stays for the host; D applies only to the guest, which is the agent's world and the person's signature already covers its definition.

### Depends on / unblocks

- **Depends on**: [build-site](#boot-imagebuild-site) (F), [placement/agent-runtime](#boot-imageplacementagent-runtime) (F), [layers](#boot-imagelayers) (F), `kernel/base` (decided).
- **Unblocks**: `boot-image/updates/version-skew`, `boot-image/updates/offline`, `boot-image/updates/rollback`.

### Facts used

- An OS update is a commit the person signs, booted into the second slot and kept only if a smoke plan passes. Source: [kernel/base](../../../kernel/base/card.md).
- A suite release is cut when a deliverable needs an attested run; daily work stays on the development Core. Source: [release-signing proposal](../../../../../embarch-release-signing-proposal.md).
- `systemd-sysupdate` prepares a new version beside the running one and keeps a set number of versions. Source: [systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html), as cited by the leaf.
- A schema mismatch between Core and `embarch-api` is a failure; `embarch-api` refuses to submit a Study across it. Source: [umbrella schema-skew decisions](../../../../../embarch-umbrella/decisions/schema-skew.md), decision 33, as the leaf cites it.

## boot-image/updates/offline

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Not at all** | Updates only with the internet | 1 | What an unmanaged machine does |
| **B. From the workstation, through the pipeline** | A signed object in the workstation's log, fetched by hash | 3 | An update as an object in a replicated log is an arrangement no bench computer has |
| **C. From a mirror on the LAN** | | 1 | How offline networks have always updated |
| **D. By hand at the box** | Signed media, the person present | 1 | A USB stick |
| **E. As a definition commit** | The box builds the update from sources the workstation relays | 3 | A self-building machine fed over the LAN |
| **F. Any paired carrier** (new) | An update (a host image, a guest definition commit, a toolchain volume, a suite release, the packages a guest build needs) is an object named by hash in the workstation side's log. Any device that holds a copy of that log and reaches the box may deliver it: the workstation, the person's laptop or phone walking into the lab, a USB stick carrying a log segment. The box checks the signature and the hash, never the carrier; a large object crosses as the parts the box lacks | 4 | The box needs no update server and no internet; an update moves the way a message does |

**Why the leaf missed F**: it names carriers one at a time; under `network/crosses` E the carrier stops mattering once the object is named by hash and signed.

### Pick: F

[network/crosses](../../../network/crosses/card.md) decided that each side copies the other's log whenever it can reach it, over the LAN or a relay, and [ui/surface](../../../ui/surface/card.md) decided that the person's devices hold copies of the logs. An update that is an object in that log reaches an offline box by the same path a task does, and the box applies it only after the person's signature ([kernel/base](../../../kernel/base/card.md)). The stock updater already reads local sources: `systemd-sysupdate` takes a directory, a subvolume or a regular file as well as a URL, so the delivered object lands where it looks. The trust-root refresh that `verify-release` needs about every six months could travel the same way, so an offline box does not age out of checking releases (inference: whether the refreshed root can be carried as a file is unchecked). **A bench with no internet stays current with nothing installed for it but the pipeline it already has.**

### What it costs

- **Large objects on a phone**: a phone holds only part of the log ([ui/surface](../../../ui/surface/card.md)), and large files cross by hash on request ([network/crosses](../../../network/crosses/card.md), Open item 4); sending only the parts the box lacks is new code (inference).
- **The trust root's age**: a release logged to a newer shard needs `--refresh-trust-root`, and network, today.
- **Package sources** for a guest built on the box ([build-site](#boot-imagebuild-site) F) make the carried objects bigger.
- **What the buildable advocate will say**: B from the workstation only, or D by hand, each one path to test. The honest reply is that B is F's first carrier, and F adds carriers without adding a path: each is a copy of the same log.

### Depends on / unblocks

- **Depends on**: `network/crosses`, `ui/surface`, `kernel/base` (decided); [build-site](#boot-imagebuild-site) (F).
- **Unblocks**: `boot-image/updates/trigger`, `boot-image/updates/version-skew`.

### Facts used

- `embarch verify-release` checks a release offline and fetches nothing; its embedded trust root ages by a new log shard about every six months, so an older `embarch` needs `--refresh-trust-root`, and network, for a release logged to a newer shard. Sources: [release-signing proposal](../../../../../embarch-release-signing-proposal.md), [umbrella commands](../../../../../embarch-umbrella/spec/commands.md), as cited by the leaf.
- `embarch install-core` takes a folder or an archive, not a URL. Source: [umbrella commands](../../../../../embarch-umbrella/spec/commands.md).
- A `sysupdate.d` source takes one of `url-file`, `url-tar`, `tar`, `regular-file`, `directory` or `subvolume`, and for the non-URL types the path "must be a local path in the file system". Source: [sysupdate.d](https://www.freedesktop.org/software/systemd/man/latest/sysupdate.d.html).

## boot-image/updates/rollback

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Only automatic** | The slot falls back on a failed boot or smoke plan; after that, fix forward | 2 | A/B fallback, newly applied; already part of [kernel/base](../../../kernel/base/card.md) |
| **B. The person, any time** | The previous slot stays bootable; one signed act switches back | 1 | A boot menu |
| **C. The agent proposes it** | It sees a regression after an update and asks for the previous slot | 3 | An agent that notices its own OS regressed is new at a bench |
| **D. A trial window** | Automatic fallback for the first plans, the person's call after | 2 | A known canary rule |
| **E. Split by part** | The guest rolls back as the agent's world does, the agent's call; the host only by the person | 3 | The guest's update becomes as cheap to undo as the agent's own change |
| **F. The agent bisects the OS** (new) | When a result changes after an update, the agent re-runs the plan that changed on guest images at the OS commits between the old and the new, each a branch ([layers](#boot-imagelayers) F), holding the firmware commit fixed. It finds the OS commit that changed the result and puts the finding before the person with the rollback it implies: for the guest, its own call, already done; for the host, the previous slot, which the person signs | 4 | A bench can tell whether a regression came from the firmware or from the machine that tested it |

**Why the leaf missed F**: it asks who may undo an update; once every result names the OS commit, an update can be searched like a firmware regression.

### Pick: F, built on E

Every result names the OS commit beside the firmware commit ([kernel/base](../../../kernel/base/card.md)), so the box can hold the firmware fixed and vary the OS: the [03-updates.md](../../../boot-image/03-updates.md#bench-box) recommendation "an update is evidence too" turned into a procedure. The guest half is cheap: each candidate is a branch from a kept or rebuilt image, run as a plan with no model. The host half is coarse, since there are two slots, so bisecting it narrows only to the old slot or the new one, which is all the person's call needs. E settles who decides: the agent for its own world, the person for the host. **No bench computer bisects its own operating system against a firmware test.**

### What it costs

- **Older guest images** must be kept or rebuildable ([retention](#boot-imagesnapshotsretention) G, [build-site](#boot-imagebuild-site) F).
- **A host rollback leaves Core's store as it is**, so an older Core must read a store a newer one wrote (inference, from the leaf); a store-format change pins the host forward.
- **Bisect runs use the bench**, inside a grant, and bench time.
- **The suite's own downgrade** goes through `install-core --allow-downgrade`, which records it.
- **What the buildable advocate will say**: A, the decided fallback, then a fix forward. The honest reply is that A stays as the safety net at boot; F is for the regression a smoke plan does not see.

### Depends on / unblocks

- **Depends on**: `kernel/base` (decided); [snapshots/retention](#boot-imagesnapshotsretention) (G), [build-site](#boot-imagebuild-site) (F), [placement/journal](#boot-imageplacementjournal) (D), [layers](#boot-imagelayers) (F), [identity](#boot-imageidentity).
- **Unblocks**: `boot-image/updates/version-skew`.

### Facts used

- `embarch install-core` refuses a suite older than the installed one unless `--allow-downgrade` is passed, and records it. Source: [umbrella commands](../../../../../embarch-umbrella/spec/commands.md), as cited by the leaf.
- `systemd-sysupdate` keeps several versions installed and deletes old ones past a set count. Source: [systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html), as cited by the leaf.
- A rolled-back hash chain is seen by the next reader. Source: [hil/12](../../../../hil/12-prevention.md#what-core-then-guarantees-in-code), item 3.

## boot-image/updates/version-skew

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. Nothing, by design** | Typed objects; each side refuses a type it does not know | 3 | Skew becomes a per-type question, an arrangement no bench computer has |
| **B. Warn and go on** | As `embarch doctor` warns today | 1 | What the suite does today |
| **C. Refuse the hand-off** until the versions match | | 1 | A lock |
| **D. The task names its version** | The box runs it on a match, or answers with what it runs | 3 | Hand-offs carry their assumptions, known from dependency pins |
| **E. Converge** | The box proposes the matching update | 2 | An updater's prompt, newly applied |
| **F. Each hand-off runs in the world it was written for** (new) | A hand-off names the guest OS commit and suite version it was written against (D). The box runs it in a guest branch at that version, if it has one or can build it, and if the host's Core accepts that guest's `embarch-api`; otherwise it answers with the versions it can offer and, when the difference matters, proposes converging (E). Every result says which versions ran on each side | 4 | The engineer's agent never has to know what the box runs; the box meets each task where it was written, within what its Core accepts |

**Why the leaf missed F**: it treats the box's version as one value; with guests as branches, the box can hold several.

### Pick: F

Under [network/crosses](../../../network/crosses/card.md) E nothing crosses as a request, so the skew that matters is not the wire but what the work assumed: the `embarch-api` tools, the plan format, the toolchain. A typed object already refuses what it does not know (A); F goes further and makes the assumption satisfiable, with the same branch mechanism as [updates/trigger](#boot-imageupdatestrigger) D. The one hard limit is real and already in the suite: a version difference between Core and `embarch-api` is a warning (umbrella decision 24), and a schema difference is a failure, since `embarch-api` refuses to submit a Study across it (decision 33). F keeps both rules: a version difference is met by choosing the guest, a schema difference is refused and said. **No bench computer runs each job on the software version it was written against.**

### What it costs

- **Several guest versions on the drive**, as for [updates/trigger](#boot-imageupdatestrigger).
- **The workstation side has to stamp its versions into each hand-off** (inference: `embarch-api` knows its own version).
- **What the buildable advocate will say**: B, warn and go on, as the suite does on purpose while it iterates fast. The honest reply is that B is what F does when no branch fits; F only adds the case where one does.

### Depends on / unblocks

- **Depends on**: `network/crosses` (decided); [updates/trigger](#boot-imageupdatestrigger) (D), [identity](#boot-imageidentity), [layers](#boot-imagelayers) (F), [build-site](#boot-imagebuild-site) (F).
- **Unblocks**: `boot-image/workstation`.

### Facts used

- Skew between Core and `embarch-api` is a warning, not a refusal (decision 24); a host type schema difference between them is a failure, the hop "`embarch-api` itself refuses to submit a `Study` across" (decision 33). Source: [umbrella schema-skew decisions](../../../../../embarch-umbrella/decisions/schema-skew.md).
- Under `network/crosses` E the box runs only object types it knows, signed by keys it paired. Source: [network/crosses](../../../network/crosses/card.md).

## boot-image/workstation

### Options

| Option | What it is | Innovation | Why that rating |
|---|---|---|---|
| **A. No image** | The suite's client side and a pipeline client on the engineer's OS | 1 | Installing a client |
| **B. The guest image only** | The agent's world as a VM or a WSL distro on the engineer's OS, without the seal | 3 | The same agent world on both roles is an arrangement no bench computer has |
| **C. Both images, nested** | The host image as a VM on the engineer's machine, the guest inside it | 3 | A whole box as a VM; probes would have to reach the inner host |
| **D. The full image as the machine's OS** | On a machine given over to it | 2 | An appliance OS on a laptop |
| **E. One guest on both roles, and its worlds travel** (new) | The workstation runs the guest image (B), from the same definition as the box. Since both start from the same image, a world node on the workstation can be sent to the box as a delta over that image, and back, as an object named by hash. The engineer's agent can hand the box "this commit, and the world I built it in" for an exploratory run, while evidence builds still run sealed on the box ([build-cache](#boot-imagesnapshotsbuild-cache) F) | 4 | The box can reproduce the engineer's environment exactly, and the engineer can pull the world behind a failing result onto their laptop to look at it |

**Why the leaf missed E**: it asks whether the workstation runs an image; what pays is whether the two roles share one, so worlds can move between them.

### Pick: E

[Round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines) put the engineer inside the agent's VM, as in WSL today, so the workstation already lives in a guest-shaped world; giving it the same guest image costs little and makes "one OS, two roles" literal at the layer the engineer touches. The sealed host stays a property of the bench box: the workstation has no bench to protect behind it, and its OS is the engineer's ([01-image.md](../../../boot-image/01-image.md#workstation), inference there). Worlds that move as deltas are [network/crosses](../../../network/crosses/card.md) applied to machine state: an object named by hash, carried by the log, and `btrfs send` already produces such a delta between two snapshots when the parent exists on both sides. A failing result on the box becomes "open this world on my laptop", which no bench computer offers. The T14 first test is this arrangement with a bench added.

### What it costs

- **Formats differ by platform**: a WSL distro lives in a virtual hard disk, so a node's delta has to be file-level, and `btrfs send` needs btrfs on both ends (inference).
- **Nested virtualization** is on by default in WSL 2 on Windows 11, so the guest can run as a VM inside WSL, more slowly than natively (inference).
- **A world from the workstation may hold the engineer's secrets**, such as credentials in the guest; sending it to the box moves them, so a strip rule is needed (inference).
- **What the buildable advocate will say**: A, the client side and a pipeline client, recommended for the first proof in [workstation/01-role.md](../../../workstation/01-role.md#ideas). The honest reply is that A stays the minimum client, and E is what the workstation becomes once the box's guest image exists.

### Depends on / unblocks

- **Depends on**: `kernel/base` (decided; its Open item 4), `network/crosses` (decided); [layers](#boot-imagelayers) (F), [per-project](#boot-imageper-project) (D), [build-site](#boot-imagebuild-site) (F), [updates/version-skew](#boot-imageupdatesversion-skew).
- **Unblocks**: [workstation/01-role.md](../../../workstation/01-role.md#open) item 1 and [kernel/base](../../../kernel/base/card.md) Open item 4, to be taken as one decision with this leaf.

### Facts used

- EmbArch is built for Windows with WSL2, and Linux. Source: [goals](../../../../goals/00-goals.md).
- `.wslconfig`'s `nestedVirtualization` defaults to `true` and enables "other nested VMs to run inside WSL 2", on Windows 11 only; a distribution's file system is stored in a virtual hard disk (`defaultVhdSize`); `wsl.conf`'s `[interop] enabled` can block the launch of Windows processes. Source: [WSL advanced settings](https://learn.microsoft.com/en-us/windows/wsl/wsl-config).
- `btrfs send -p` produces an incremental stream from a parent that exists on both the sending and the receiving side. Source: [btrfs send](https://btrfs.readthedocs.io/en/latest/btrfs-send.html).
- The HIL notes' agent boundary on a workstation is a dev container, or a WSL distro of its own with interop off. Source: [hil/12](../../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot), as cited by the leaf.

## Open

1. **The node store's mechanism**: btrfs (cheap snapshots, `qgroups` for what each node holds alone, `send` for deltas and diffs) or qcow2 chains under libvirt (a snapshot tree with branches, but middle nodes pruned by copying). Several picks lean on btrfs for space accounting and deltas and on libvirt for the tree; neither has been tried on the T480, and the choice overlaps `bench-box/hardware/storage` and [questions.md](questions.md#open) item 1(b).
2. **Whether a host gateway can add the OS's digest to Claude Code's requests** without breaking its features or its prompt caching ([agent-runtime](#boot-imageplacementagent-runtime) F); the gateway compatibility guide was not read.
3. **What it costs to take a snapshot at every consequence gate** ([snapshots/when](#boot-imagesnapshotswhen) G): latency, and consistency when the guest agent will not freeze its filesystems. Unmeasured.
4. **A sealed build guest per evidence build** ([build-cache](#boot-imagesnapshotsbuild-cache) F): RAM, boot time and whether the `west` module tree can be held by the host per manifest. Unmeasured.
5. **How a toolchain with no pin in its repo is pinned** ([placement/toolchains](#boot-imageplacementtoolchains) F): a lock-file convention for vendor SDKs, and whether `devcontainer.json` can carry a project's fragment ([per-project](#boot-imageper-project) D).
6. **The TPM half of identity** ([identity](#boot-imageidentity) F): how the attestation key is recorded at pairing, and whether the person's phone can check a TPM quote.
7. **Whether an older Core can read a store a newer Core wrote**, which a host rollback needs ([updates/rollback](#boot-imageupdatesrollback)); and whether `verify-release`'s trust-root refresh can be carried to an offline box as an object ([updates/offline](#boot-imageupdatesoffline)).
8. **Facts read from search summaries**, to be confirmed on their pages: the T480's TPM, RAM and drive bays; the PGP word list; `west sdk install`'s default version; virtiofsd's `--readonly` and libvirt's read-only virtio-fs; the `--quiesce` guest-agent behaviour.
9. **The two questions the explorer raised and no leaf holds** ([questions.md](questions.md#open) item 1): how the suite is installed on a sealed host, and the snapshot mechanism itself. Item 1 above is this brief's view of the second.
