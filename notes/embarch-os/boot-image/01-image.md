# boot-image: one image for the whole box

**Status:** draft, 2026-11-29.

What is on the bench box's disk, and how it is split. A conventional computer is installed once and then drifts: every package and config change accumulates, and nobody can say exactly what the machine is. **The bench box is meant to be the opposite: one image that names everything on it**, so a box can be rebuilt, compared and trusted.

## Decided

- **The agent is root on the box, and the box can be rolled back to a snapshot** (owner, [round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)). The image is where that rollback returns to.
- **The existing suite runs on it unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so the image carries Core, `embarch-api` and the rest as they ship today.
- **Builds run on the box, from a commit** ([round 4](../01-interview.md#round-4-the-fork)), so the image carries the firmware toolchains.
- **What it boots on is open** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds), [kernel/](../kernel/README.md)).
- **The agent's world is a tree of states**: a rollback starts a new branch on an older node and deletes nothing; the first box has a snapshotted system disk and a kept disk that no rollback touches (owner, 2026-11-29, [boot-image/layers](layers/card.md)).
- **The journal is the box's signed log**: task steps and lessons as signed, hash-named objects stamped with their writer; the first box appends them, hash-chained, to a host folder the guest reads only (owner, 2026-11-29, [boot-image/placement/journal](placement/journal/card.md)).
- **Toolchains are read-only volumes the host attaches, named by the project's commit**; the first box caches what the commit names on the guest's kept disk (owner, 2026-11-29, [boot-image/placement/toolchains](placement/toolchains/card.md)).
- **Images are built and signed in CI; the box tests each agent proposal as a candidate guest** before the person sees it; the first box builds no image (owner, 2026-11-29, [boot-image/build-site](build-site/card.md)).
- **A project defines its guest as a fragment over the shared image**; the first box runs one guest image for every project, a project's own container allowed inside (owner, 2026-11-29, [boot-image/per-project](per-project/card.md)).
- **The host's model gateway is the agent's only door to the model**, holding the credential, metering tokens and logging every exchange; the first proof pins Claude Code in the guest image (owner, 2026-11-29, [boot-image/placement/agent-runtime](placement/agent-runtime/card.md)).
- **An image is shown as words its TPM measurement vouches for**, beside the version name, OS commit and hash; the first box shows a version name with the commit and hash in every result (owner, 2026-11-29, [boot-image/identity](identity/card.md)).

## Bench box

**What the image would hold** (recommended, to be cut):

- The base the box boots on, whatever [kernel/](../kernel/README.md) settles.
- The hosted suite: Core, `embarch-api`, `embarch-ui`, and whichever other components [apps/01-hosted-suite.md](../apps/01-hosted-suite.md) puts on the box.
- The firmware toolchains and build tools ([apps/02-builds.md](../apps/02-builds.md)).
- The agent runtime ([apps/03-agent-runtime.md](../apps/03-agent-runtime.md)).
- The remote pipeline ([network/01-remote-pipeline.md](../network/01-remote-pipeline.md)).

**Two layers, recommended.** A **base** the agent cannot change: the boot files, Core and its protected store, the pipeline and its keys. Above it, a **layer the agent owns**, where it is root: packages it installs, tools it builds, configs it edits, workspaces. The base changes only by an update ([03-updates.md](03-updates.md)); the agent's layer changes freely and rolls back ([02-snapshots.md](02-snapshots.md)).

**Why two layers and not "root everywhere"** (inference): the HIL notes make Core, under an OS account of its own, the root of trust, precisely because an agent running as the engineer can write everything that engineer can ([hil/12](../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)). An agent that is root over the whole box could rewrite Core and its signing key, and every report from that box would rest on the agent's honesty. "Root" therefore has to mean root over the agent's layer, not over the base.

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the workstation is the engineer's normal computer and already has an OS they chose, so EmbArchOS there is more likely a layer installed on it than an image that replaces it.

## Ideas

- **The image is a manifest, not a disk dump** (recommended): a file listing every component and its hash, from which the box can be rebuilt. Two boxes with the same manifest are the same box.
- **The image hash goes into every result** (recommended), beside the commit and the bench ([filesystem/03-evidence.md](../filesystem/03-evidence.md)), so a reader knows which box produced it.
- **Two image slots** (inference about a common technique): the box boots one slot, writes an update into the other, and falls back if the new one fails to start.
- **The agent's layer is described by a file too** (recommended): what the agent installed is a list the agent can read back, so a rebuilt box can restore it on purpose instead of by accident.
- **A per-project image** (inference): a box dedicated to one firmware project carries only that project's toolchains, which keeps it small.

## Open

1. Carded → [boot-image/layers](layers/card.md): Whether the box has two layers (base and agent) or more, for example a third layer per task.
2. Carded → [boot-image/placement/agent-runtime](placement/agent-runtime/card.md), [boot-image/placement/journal](placement/journal/card.md), [boot-image/placement/toolchains](placement/toolchains/card.md): What sits in the base: the pipeline keys and Core for certain; the toolchains, the agent runtime and the journal are each a choice.
3. Carded → [boot-image/build-site](build-site/card.md): Whether the image is built locally from a manifest or downloaded whole.
4. Carded → [boot-image/per-project](per-project/card.md): Whether one image serves every project, or each project gets its own.
5. Carded → [boot-image/workstation](workstation/card.md): Whether the workstation runs an image at all, or only a layer on the engineer's OS.
6. Carded → [boot-image/identity](identity/card.md): How the image's identity is shown to a person: a hash, a name, a version.
