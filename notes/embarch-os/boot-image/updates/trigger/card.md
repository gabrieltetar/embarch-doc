# boot-image/updates/trigger: Does the box update on a schedule, only when the person asks, or when its agent proposes one?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `boot-image/updates/trigger` |
| State | decided |
| Depends on | `kernel/base`, `boot-image/layers`, `boot-image/build-site`, `boot-image/placement/agent-runtime`, `boot-image/placement/toolchains` |
| Unblocks | `boot-image/updates/offline`, `boot-image/updates/version-skew` |
| Recommended | F |

What starts an update of the box's images and its hosted suite. An OS update is a commit the person signs, booted into the second slot and kept only if a smoke plan passes ([kernel/base](../../../kernel/base/card.md)), and the host changes only by an image the person approves ([permissions/root](../../../permissions/root/card.md)); this card decides who or what puts an update in front of the person, and when. The agent's own packages inside its guest, and its runtime, are not this card's: they are the agent's, after a snapshot ([agent-runtime](../../placement/agent-runtime/card.md)). The leaf: [README.md](README.md); the Open item it answers: [03-updates.md](../../03-updates.md#open) item 5.

## The options

The leaf's A, B and C keep their letters. **F is the innovative brief's pick**, the leaf's D for the guest and its C for the host, carried as one option. The leaf's **D alone** (innovation 4, buildability 2) is left off as F's guest half: pulling a host version per task would mean several host images and a reboot per task (inference). **E, split by part** (2, 3), is left off: the guest on a schedule moves the agent's world whether or not any work needs it.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Only when the person asks** | Nothing on the host or in the suite updates itself; the box's agent may read the release list and say in its digest that a newer release exists, and prepares nothing | Nothing to build; fits the suite's rhythm, where a release is cut when a deliverable needs an attested run ([release-signing proposal](../../../../../embarch-release-signing-proposal.md)), so updates are rare and deliberate | What a careful administrator does; the person does the trying | 1 | 5 |
| **B. On a schedule** | The box prepares an update in a quiet window, a night with no plan, and the person's signature still applies it | The person signs a prepared update | What every OS updater does; needs CI images, two slots and a quiet-window check; prepares updates nobody's work needs | 1 | 3 |
| **C. Proposed by the agent** | The agent notices a release, tries it in the second slot or on a spare snapshot against a known plan, and puts the result in front of the person with one approval | The person signs a tried update; an agent that tests its own OS update before asking is new at a bench | Two host slots with boot counting, CI-built images, a smoke plan on the new slot and an approval card: 3 to 5 weeks after the definition is written (inference) | 3 | 3 |
| **F. Pulled by work for the guest, proposed by the agent for the host** | A hand-off names the guest OS commit it was written against, and the box composes the task's world from that guest image as a branch ([layers](../../layers/card.md) F), preparing it when the task arrives ([build-site](../../build-site/card.md)). The host moves only when the agent proposes it after a second-slot trial, and the person signs | A task runs on the OS it was written for, and an old firmware result can be re-run on the OS it first ran on; the guest is cheap to switch because it is a branch; the host keeps the person's signature | Several guest images on the drive; a guest at an older OS commit carries an older `embarch-api`, and a schema mismatch with the host's Core is a failure (umbrella decision 33), so a pulled guest must be schema-compatible or is refused (inference); a task's world beside the engineer's is a second VM | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **F's ratings are the judge's**: innovation 4, the innovative brief's rating of its guest half, D; buildability 2, the buildable brief's rating of D, since the host half is C's 3 and the guest half sets the floor. The briefs agree that the host never updates itself and that the person signs every host update; they differ on whether the agent or the work may prepare one.

## The innovative case

`kernel/base` made the OS a repository and has every result name the OS commit; F lets the work name it too, so a task runs on the OS it was written for. The guest is cheap to switch because it is a branch, not a reboot of the box; the host is the trust anchor and keeps the person's signature. Suite releases are cut seldom, so a host proposal is rare and worth the person's attention. The runtime's own updates are the agent's, inside its world. No bench computer chooses its OS version per task.

## The buildable case

Nothing on the host or in the suite updates itself: the person starts every host and suite update. The box's agent may read the release list and say that a newer suite release exists, since a read is no consequence, but it prepares nothing. That fits the suite's own rhythm. Inside the guest the agent updates its own packages after a snapshot; Claude Code stays at the version the image pins. A proposal pipeline needs slots, CI images, a smoke plan and an approval card first.

## Recommendation

**F** (recommended), **reached through A with C's reading half**: the first box updates only when the person asks, and its agent may report a new release; C's trial and proposal for the host arrive with two slots and CI images; the guest pulled by work arrives with guest branches and a schema check against the host's Core. It is the most innovative option the buildable case cannot sink: A remains F's rule for the host until a trial exists, and the buildable case's costs are the order of the parts, not a reason they cannot be built. **What choosing it costs:** several guest images held at once, under retention; a check that a pulled guest's `embarch-api` matches the host Core's schema; two host slots with boot counting, CI images, a smoke plan and an approval card; and, while the engineer works in the guest, a second VM for a task's world.

## Decision

Owner, 2026-11-29: **F, reached through A with C's reading half.** The guest is pulled by work: a hand-off names the guest OS commit it was written against and the box composes that world as a branch. The host moves only when the agent proposes it after a second-slot trial and the person signs. The first box updates only when the person asks, and its agent may report a new release.

## Open

1. **How a pulled guest coexists with the engineer's world**: a second VM beside it or a task that waits. RAM does not decide it on the T480: 16 idle guests beside a build left 18.8 GB free ([bench-box/t480-measured.md](../../../bench-box/t480-measured.md#guests-beside-a-build)).
2. **Where the release list is read from** on an offline box ([offline](../offline/card.md)).
