# permissions: how a person's go reaches the box

**Status:** draft, 2026-11-29.

A consequence asks first. **On a box with no screen, sitting at the bench while the engineer is elsewhere, "asks" needs a channel to the person and a way to prove the answer came from them.** This note lays out the shapes that channel can take.

## Decided

- **Consequences ask first** (round 3, [01-interview](../01-interview.md#round-3-human-view-agent-view-trust-audience)): touching hardware, pushing, sending, publishing.
- **The agent is root on the box** (round 3).
- **The box is reached remotely, through a pipeline EmbArchOS owns, on the LAN first and over the internet after** (the owner's fork in round 3, confirmed in round 4). What it carries is open.
- **How the engineer reaches the box is open** (round 3). A browser surface was recommended; controls on the box (a display and a physical button) were offered. Neither was picked.
- **From the HIL notes** (owner, 2026-11-19, [notes/hil/12-prevention.md](../../hil/12-prevention.md)): **against an agent that can act as the engineer's OS user, anything a click or a CLI command can do, the agent can do too.** Only something outside the agent's reach separates the person from the agent: a key held in hardware (a passkey), another device, or another OS account. For HIL, the owner decided on the agent in its own boundary with a plain card in the UI, and one passkey touch per run as the alternative.

## Bench box

**The HIL rule applies to the box in its strongest form** (inference): the agent is root, so any approval produced on the box can be forged on the box. **A person's go has to come from off the box, or from something on the box that software cannot press.**

| Shape | How it works | Covers an agent that errs | Covers an agent that subverts | Cost to the person |
|---|---|---|---|---|
| **A paired device signs it** (recommended) | The box sends the pending act over the pipeline. The person's phone or laptop shows it and signs the answer with a key the box never holds ([02-identity.md](02-identity.md)) | Yes | Yes, if the key stays off the box | A tap per act or per batch |
| **A button on the box** | A physical button the person presses at the bench ([ui/02-box-face.md](../ui/02-box-face.md)) | Yes | **Only if the OS cannot fake the press** (inference): a button read by the OS can be faked by root; one read and signed by a separate small chip cannot | Being at the bench |
| **A passkey touch per run** | As in the HIL notes: the box lists every pending act of a run, and one touch signs the hash of the list | Yes | Yes | One touch per run |
| **A grant that covers a plan** | The person approves a plan once, and its listed acts run unattended ([01-consequences.md](01-consequences.md)) | Yes | Only as far as the approval itself is signed | One approval per plan |

**Batching** (recommended): the box agent queues the consequences it wants and the person approves the list at once, which is the HIL "one touch per run" applied to a box. An unattended night then needs a single approval at the start.

**When the network drops** (inference): a paired device on the same LAN can still approve, but one reaching the box over the internet cannot. Planned work keeps running (round 5). Work that needs a new approval waits with the reasoning.

## Workstation

Not designed yet: the box comes first (owner, round 4). **The workstation is where the engineer usually sits**, so it is the natural paired device for approvals. Whether the engineer's own computer counts as "off the box" when the workstation's agent runs on it too is the HIL question again: the agent in its own boundary, or a passkey (inference).

## Ideas

- **An approval shows what it approves, rendered by the box's trusted side** (recommended): the commit, the plan, the board, the image hash. The agent's own description is not enough.
- **Approvals expire** (recommended): an approval for tonight's plan does not cover next week's.
- **Every approval goes into the evidence**, with the key that signed it ([filesystem/03-evidence.md](../filesystem/03-evidence.md)).
- **A refusal is an answer too** (recommended): the box agent is told it was refused and why, and records it.

## Open

1. Which shapes to build first: a paired device, a button, a passkey, plan grants, or a combination.
2. Whether a button on the box is worth a small separate chip to make it unforgeable.
3. Per act, per batch or per plan, and whether that differs between hardware acts and push, send and publish.
4. How an approval reaches a phone over the internet without the relay seeing it ([network/01-remote-pipeline.md](../network/01-remote-pipeline.md)).
5. What happens to a pending act nobody answers: it expires, waits, or the plan skips it.
6. Whether the workstation counts as off the box when an agent runs on it.
7. How the HIL card-and-passkey decision and this note become one design rather than two.
