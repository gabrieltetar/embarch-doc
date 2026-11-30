# boot-image/updates/rollback: Can an update be rolled back the way the agent's world can, and who decides?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/updates/rollback` |
| State | kept-open |
| Depends on | `kernel/base`, `boot-image/layers`, `boot-image/placement/journal`, `boot-image/placement/agent-runtime`, `boot-image/snapshots/when`, `boot-image/snapshots/retention`, `boot-image/build-site`, `boot-image/identity` |
| Unblocks | — |
| Recommended | F |
| Needed by | after the first proof |

How an update is undone, and whose call it is. An OS update boots into the second slot and is kept only if a smoke plan passes, and a sealed host is repaired by slot or reimage, never by login ([kernel/base](../../../kernel/base/card.md)); this card decides what happens after that first boot, when a regression shows up later. The leaf: [README.md](README.md); the Open item it answers: [03-updates.md](../../03-updates.md#open) item 4.

## In plain words

Can an update be undone, and who decides?

- **A, only automatically:** the box goes back if the new version fails to start or fails its checks; after that, problems are fixed by a newer update.
- **B, you, any time:** the previous version stays installable and you switch back with one act.
- **E, split:** the agent's machine can be undone by the agent like any rollback; the box's base system and the EmbArch tools only by you.
- **F, the agent finds the guilty update:** when a result changes after an update, the agent re-runs the test on each version in between and tells you which one changed it, with the rollback that implies.

## The options

The leaf's A, B and E keep their letters; F is the innovative brief's. Left off: the leaf's **C, the agent proposes it** (innovation 3, buildability 3), which F contains, and **D, a trial window** (2, 3): automatic fallback for the first plans, the person's call after, a canary rule that A's boot counting and B cover.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Only automatic** | The slot falls back when the new image fails to boot or its smoke plan fails; after that, a fault is fixed forward by a new signed commit | Already part of `kernel/base`; systemd-boot's boot counting is stock ([Automatic Boot Assessment](https://systemd.io/AUTOMATIC_BOOT_ASSESSMENT/)) | A regression the smoke plan does not see is stuck until a fix lands; slots and CI images are not on the first box | 2 | 3 |
| **B. The person, any time** | The previous version stays installable, and one act of the person's switches back: `install-core --allow-downgrade` for the suite, which records it ([umbrella commands](../../../../../embarch-umbrella/spec/commands.md)), the previous slot for the host | Stock on the first box for the suite; the person's act by construction | A boot menu; the person has to notice the regression and find its cause | 1 | 4 |
| **E. Split by part** | A guest-image update is undone the way the agent's world always is, by reverting to the snapshot taken just before it ([when](../../snapshots/when/card.md)), the agent's call; the host and the suite only by the person (B) | The guest's update becomes as cheap to undo as the agent's own change; the journal and Core's store sit on the host's data partition and are untouched by either | A host rollback leaves Core's store as it is, so an older Core must read a store a newer one wrote, which nothing in the suite's docs says it can (inference) | 3 | 4 |
| **F. The agent bisects the OS, built on E** | When a result changes after an update, the agent re-runs the plan that changed on guest images at the OS commits between the old and the new, each a branch ([layers](../../layers/card.md) F), holding the firmware commit fixed. It finds the OS commit that changed the result and puts the finding before the person with the rollback it implies: for the guest, its own call, already done; for the host, the previous slot, which the person signs | A bench can tell whether a regression came from the firmware or from the machine that tested it; "an update is evidence too" ([03-updates.md](../../03-updates.md#bench-box)) becomes a procedure | Older guest images must be kept or rebuildable; bisect runs use the bench, inside a grant; the host half is coarse, two slots, so it narrows only to old or new | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 2**: E (4) plus a guest image for every OS commit in the range, from CI or a rebuild, plus bench runs per step; whether the intermediate images exist when a regression appears is unproven. The briefs agree on E's split: the agent for its own world, the person for the host and the suite.

## The innovative case

Every result names the OS commit beside the firmware commit, so the box can hold the firmware fixed and vary the OS. The guest half is cheap: each candidate is a branch from a kept or rebuilt image, run as a plan with no model. The host half is coarse, but old or new is all the person's call needs. A stays the safety net at boot; F is for the regression a smoke plan does not see. No bench computer bisects its own operating system against a firmware test.

## The buildable case

A guest-image update is undone the way the agent's world always is, by reverting to the snapshot taken just before it, which reaches no hardware and is the agent's call. The hosted suite and the host image are the person's call at any time: on the first box by reinstalling the previous signed suite release with `--allow-downgrade`, which records the downgrade; once there are two slots, by booting the previous one, with boot counting giving A's automatic fallback. Every result names the OS commit, so a change after an update can be traced to it. A box that judges its own update needs a smoke plan that can call a regression, slots and CI images: 3 to 5 weeks (inference).

## Recommendation

**F** (recommended), **built on E, reached through E with B as its host half**: the first box reverts a guest update by snapshot and leaves the suite and host to the person's `--allow-downgrade` or slot switch; the bisect arrives when CI builds a guest image per OS commit and retention keeps the ones results cite. It is the most innovative option the buildable case cannot sink: E is F's decision rule, and the buildable case's costs are the images and the plans F runs, not a reason it cannot. **What choosing it costs:** older guest images kept or rebuildable; bench time inside a grant for each bisect step; an older Core that can read a store a newer one wrote, or a host pinned forward after any store-format change; and a finding the person reads before signing a host rollback.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **Whether an older Core can read a store a newer Core wrote**, which a host or suite rollback needs; nothing in the suite's docs says Core's store formats are read backwards.
2. **Which OS commits get a guest image** in CI, so that a bisect has steps to run.
