# boot-image: updates

**Status:** draft, 2026-11-29.

How the bench box changes on purpose: the OS base, the hosted suite, and the agent's own layer. On a conventional computer these all go through one package manager under one administrator. **On the bench box each has a different owner, because each touches a different part of the trust split** ([01-image.md](01-image.md)).

## Decided

- **The suite runs on EmbArchOS unchanged** (owner, [round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so it keeps its own release and install path.
- **Disposable box; consequences ask** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The model is in the cloud** ([round 1](../01-interview.md#round-1-method-scope-layout-model)): an update is never needed to change the model.
- **Toolchains are read-only volumes the host attaches, named by the project's commit**; the first box caches what the commit names on the guest's kept disk (owner, 2026-11-29, [boot-image/placement/toolchains](placement/toolchains/card.md)).
- **The host's model gateway is the agent's only door to the model**, holding the credential, metering tokens and logging every exchange; the first proof pins Claude Code in the guest image (owner, 2026-11-29, [boot-image/placement/agent-runtime](placement/agent-runtime/card.md)).
- **The guest is pulled by work and the host moves only on the agent's tried proposal and the person's signature**; the first box updates only when the person asks (owner, 2026-11-29, [boot-image/updates/trigger](updates/trigger/card.md)).
- **Kept open until the first proof has run**: How does an update reach a box that has the LAN but no internet (owner, 2026-11-29, [boot-image/updates/offline](updates/offline/card.md)).
- **Kept open until the first proof has run**: Can an update be rolled back the way the agent's world can, and who decides (owner, 2026-11-29, [boot-image/updates/rollback](updates/rollback/card.md)).
- **Kept open until the first proof has run**: What does the box do when its suite version differs from the workstation's (owner, 2026-11-29, [boot-image/updates/version-skew](updates/version-skew/card.md)).

## Bench box

**Three kinds of update** (recommended split):

| What changes | Who may start it | Why |
|---|---|---|
| **The agent's layer**: a package, a tool, a config | The agent, without asking | Inside the disposable box; a snapshot comes first ([02-snapshots.md](02-snapshots.md)) |
| **The hosted suite**: Core, `embarch-api`, the rest | The person | Core is the root of trust; the HIL notes already make updating it an elevated step, the person's act by construction ([hil/12](../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)) |
| **The OS base**: boot files, the pipeline, the agent runtime | The person | It changes what every later result rests on |

**The hosted suite's own path, today.** `embarch-umbrella` has `deploy-core`, `install-core` and `verify-release` commands ([umbrella commands](../../../embarch-umbrella/spec/commands.md)), and a proposal would sign each suite release and have the elevated install check it ([release-signing proposal](../../../embarch-release-signing-proposal.md), not accepted). **Inference**: on the box, those commands run as they do today, and the box adds only who may start them and when.

**When an update may run** (recommended): never during a plan; never while the bench lease is held; after a snapshot; with the network up, since it downloads.

**An update is evidence too** (recommended): which base and which suite version the box ran is recorded with every result ([filesystem/03-evidence.md](../filesystem/03-evidence.md)), so a change in behaviour after an update can be traced to it.

## Workstation

Not designed yet: the box comes first (owner, [round 4](../01-interview.md#round-4-the-fork)). **Inference**: the workstation's OS is updated however the engineer already updates it; the box might tell the workstation's agent when the two run different suite versions.

## Ideas

- **The agent proposes, the person approves** (recommended): the box's agent notices a new suite release, reads its changes, tests it on a spare snapshot against a known plan, and puts the result in front of the person with one approval.
- **A trial update** (inference): boot the new base in the second image slot, run a smoke plan, keep it only if the plan passes.
- **Pinned toolchains per project** (recommended): an update never moves the toolchain a project builds with, unless the project asks; a result must be reproducible from the same commit later.
- **The workstation and the box agree on a suite version** before work is handed over ([workstation/02-handing-work-to-the-box.md](../workstation/02-handing-work-to-the-box.md)).

## Open

1. Carded → [boot-image/placement/toolchains](placement/toolchains/card.md): Whether toolchains are base (updated by the person) or the agent's layer (updated freely).
2. Carded → [boot-image/placement/agent-runtime](placement/agent-runtime/card.md): Whether the agent runtime counts as the base; an agent that can update its own runtime can change its own limits.
3. Carded → [boot-image/updates/offline](updates/offline/card.md): How an update reaches a box with no internet, only the LAN: from the workstation over the pipeline, or not at all.
4. Carded → [boot-image/updates/rollback](updates/rollback/card.md): Whether an update can be rolled back the way the agent's layer can, and who decides.
5. Carded → [boot-image/updates/trigger](updates/trigger/card.md): Whether the box updates itself on a schedule, or only on request.
6. Carded → [boot-image/updates/version-skew](updates/version-skew/card.md): What the box does when the suite version on the workstation and on the box differ.
