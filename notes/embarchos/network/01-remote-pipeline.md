# network: the remote pipeline

**Status:** draft, 2026-11-29.

The bench box has no screen and does not host the engineer's development, so the engineer, their phone and their workstation's agent all reach it from somewhere else. This note is about **the one channel the OS owns for that**: what it replaces, the order it is built in, and the shape recommended for it. What travels inside it is [03-what-crosses.md](03-what-crosses.md); how a device is let in is [02-pairing.md](02-pairing.md).

## Decided

- **EmbArchOS owns its remote pipeline, on the LAN first and over the internet after.** This was the owner's own proposal, made in answer to the round 3 question about the human view ([01-interview](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The pipeline joins the two roles**, and the bench box is designed first ([round 4](../01-interview.md#round-4-the-fork)).
- **What it carries is open** ([round 4](../01-interview.md#round-4-the-fork)).

## How this differs from today

Today four things reach the suite from outside the terminal: Remote Control, the fleet's Slack channel, `@Claude` in Slack, and Channels ([embarch-remote-surfaces.md](../../../embarch-remote-surfaces.md)). **None of them is part of an OS.** Three are Claude Code features on the owner's machine and die when VS Code closes; the fourth runs in a cloud sandbox and never reaches hardware. Core itself listens on `127.0.0.1` by default, and widening that is `embarch-umbrella setup`'s job ([embarch-core/spec.md](../../../embarch-core/spec.md)). Its bearer token crosses the wire in cleartext, which is acceptable on a loopback, and cross-machine token distribution is unsolved ([embarch-token.md](../../../embarch-token.md) §3, §5).

**The pipeline keeps one rule from today**: no cloud model is put between the owner and real hardware without the owner's identity on the request ([embarch-remote-surfaces.md](../../../embarch-remote-surfaces.md), on `@Claude`). How that rule reads when the box's own agent reasons in the cloud is item 5 under Open.

## Bench box

**The recommended shape** (recommended, not answered by the owner):

1. **Pair once, in person**, then use keys only, never passwords ([02-pairing.md](02-pairing.md)).
2. **Sign every request with who sent it**: the person, the workstation's agent, the box's own agent. Core today tells the agent's token from the person's, but never one caller from another ([embarch-token.md](../../../embarch-token.md) §3).
3. **Encrypt on the LAN too.** Today's posture trusts the network segment ([embarch-token.md](../../../embarch-token.md) §3); a box on a shared lab LAN would not have that.
4. **No inbound port on the internet.** The box dials out to a relay that forwards only ciphertext, so the relay learns nothing and the box opens nothing.
5. **Carry intents and evidence rather than keystrokes**: still open ([03](03-what-crosses.md)).

**Why LAN first** (recommended): on a LAN, reaching the box is already solved, so the identity and signing design can be proven before the internet adds reachability, relays and a larger attack surface.

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). The workstation is the pipeline's other end. It would hold one key for the person and one for its agent, so the box can tell them apart (recommended).

## Ideas

- **The pipeline is the only way in**: no SSH daemon on the box at all. Repairs happen by rolling back or reimaging ([../boot-image/02-snapshots.md](../boot-image/02-snapshots.md)) (recommended; this is the strongest form, and it depends on [03](03-what-crosses.md)).
- **Store and forward**: when the workstation is off, the box queues its reports and hands them over on the next contact. This matches "plans run, reasoning waits" ([round 5](../01-interview.md#round-5-the-box-on-its-own)) (inference).
- **A heartbeat in the pipeline**, so the engineer's surface knows the box is alive without polling Core (inference).
- **A phone as a paired endpoint** that only approves and watches ([../permissions/03-approvals.md](../permissions/03-approvals.md)) (recommended).
- **A self-hosted relay** against a hosted one, for labs that allow no third party (inference).

## Open

1. Whether the five-point shape above is the shape.
2. Which transport the pipeline uses on the LAN, and whether discovery is automatic or the box's address is typed.
3. Who runs the internet relay: the owner, a service, or each engineer.
4. Whether the box keeps any shell access at all, and if so, gated by what.
5. How the rule "no cloud model between the owner and real hardware" applies to the box's own agent, which reasons in the cloud but acts under the consequence rule ([12-idea-disposable-box.md](../12-idea-disposable-box.md)).
6. Whether the pipeline replaces Core's bearer token on the wire, or carries it unchanged inside an encrypted channel (the suite runs unchanged, [round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)).
7. What the pipeline does when two engineers' boxes share a LAN, given the owner's bench comes first.
