# boot-image/updates/trigger: what starts an update

**Does the box update itself on a schedule, only when the person asks, or when its agent proposes one?**

## What the owner's decisions already fix

- **An OS update is a commit the person signs**; it boots into the second slot and is kept only if a smoke plan passes ([kernel/base](../../../kernel/base/card.md)).
- **The host changes only by an image the person approves** ([permissions/root](../../../permissions/root/card.md)).
- **The suite runs unchanged and keeps its own release and install path** ([round 2](../../../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **The model is in the cloud**, so no update is needed to change it ([round 1](../../../01-interview.md#round-1-method-scope-layout-model)).

## The facts that bear on it

- Recommended split in [03-updates.md](../../03-updates.md#bench-box): the agent's layer is updated by the agent without asking; the hosted suite and the OS base by the person. Recommended timing: never during a plan, never while the bench lease is held, after a snapshot, with the network up.
- The note's idea: **the agent proposes, the person approves**: the box's agent notices a release, reads its changes, tries it on a spare snapshot against a known plan, and puts the result in front of the person with one approval ([03-updates.md](../../03-updates.md#ideas)).
- **A suite release is cut when a deliverable needs an attested run**; daily work stays on the development Core ([release-signing proposal](../../../../../embarch-release-signing-proposal.md), decided 2026-11-16). Inference: suite releases come seldom, not on a calendar.
- `systemd-sysupdate` prepares a new version beside the running one and swaps them, keeping a set number of versions ([systemd-sysupdate](https://www.freedesktop.org/software/systemd/man/latest/systemd-sysupdate.html)).
- Claude Code, a candidate runtime, updates itself in the background when installed natively; `DISABLE_UPDATES` blocks every update path, while `DISABLE_AUTOUPDATER` stops only the background check ([setup](https://code.claude.com/docs/en/setup), read on the page 2026-11-29). Inference: software inside the guest may move on its own schedule unless the image pins it ([boot-image/placement/agent-runtime](../../placement/agent-runtime/README.md)).

## The options

- **A. Only when the person asks.**
- **B. On a schedule.** The box prepares an update in a quiet window, a night with no plan, and the person's signature still applies it.
- **C. Proposed by the agent.** It notices a release, tries it in the second slot or on a spare snapshot, and puts the result in front of the person.
- **D. Pulled by work.** A task or project names the OS commit it needs, and the box prepares that update when the task arrives.
- **E. Split by part.** The guest image on a schedule, the host only when asked.

## Source

[03-updates.md](../../03-updates.md#open), Open item 5: whether the box updates itself on a schedule, or only on request.

The decision card: [card.md](card.md).
