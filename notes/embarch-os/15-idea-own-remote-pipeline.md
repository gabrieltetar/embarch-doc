# Idea: the OS owns its remote pipeline

**Status:** draft, 2026-11-29.

The owner's idea in round 3 ([01-interview.md](01-interview.md#round-3-human-view-agent-view-trust-audience)): a box with no screen needs remote control, and EmbArchOS could own a safe pipeline for it, **on the LAN first and over the internet after** (owner). **What the pipeline carries is open** ([round 4](01-interview.md#round-4-the-fork)).

## The idea

The way the engineer and their agent reach the box is a part of the OS, designed with the rest of it, not an add-on such as SSH or a VPN installed afterwards.

## Why it is new

Today, remote reach into this suite is Claude Code's Remote Control or the fleet's Slack channel, and both are tied to a session on the engineer's own machine ([embarch-remote-surfaces.md](../../embarch-remote-surfaces.md)). Neither reaches a headless box on its own. A conventional remote path, a shell over SSH, gives whoever holds the key everything on the machine.

## How it could work

The shape below was recommended in the interview; the owner has not answered it point by point.

1. **Pair once, in person**: a button pressed on the box, or a code read from it. Keys only after that, never passwords ([network/02-pairing.md](network/02-pairing.md)).
2. **Sign every request with who sent it**: the person, the workstation's agent, or the box's own agent. Core already holds two tokens, the agent's and the person's ([embarch-token.md](../../embarch-token.md) §1); the pipeline would carry that distinction from one machine to another ([permissions/02-identity.md](permissions/02-identity.md)).
3. **On the LAN**: discovery on the local network and a direct encrypted link. Inference: a multicast DNS lookup, as printers use.
4. **Over the internet**: the box dials out and opens no inbound port. Three ways to get through:
   - a relay that only ever sees encrypted traffic;
   - a peer-to-peer overlay network;
   - a relay the engineer runs themselves.
5. **What crosses it is open**: intents and evidence, a shell plus a tunnel, or the suite's HTTP alone ([network/03-what-crosses.md](network/03-what-crosses.md)).

**A tension with local-first.** EmbArch runs with no EmbArch cloud service or account ([goals](../goals/00-goals.md#yours), goal 10). A relay that EmbArch hosts would be one. The peer-to-peer option and the engineer's own relay respect the goal.

## Where it lands

[network/01-remote-pipeline.md](network/01-remote-pipeline.md), [network/02-pairing.md](network/02-pairing.md), [network/03-what-crosses.md](network/03-what-crosses.md), [permissions/02-identity.md](permissions/02-identity.md), [permissions/03-approvals.md](permissions/03-approvals.md), [ui/01-human-surface.md](ui/01-human-surface.md).

## Risks

- **The pipeline is the box's whole attack surface** once it reaches the internet.
- **A lost workstation or phone holds working keys.**
- **The disposable box can lose its own keys** in a rollback. The keys must live outside the disposable part ([12](12-idea-disposable-box.md)).
- **Home-made cryptography fails.** Recommended: build on an established protocol, not a new one.

## Open

1. How the pipeline crosses the internet, and whether that breaks local-first.
2. What crosses it (round 4, open).
3. The pairing ceremony.
4. How keys survive a rollback or a reimage.
5. Whether a phone can pair as well as the workstation.
6. Whether the model link shares the pipeline. Recommended: no, it stays separate ([network/04-model-link.md](network/04-model-link.md)).
7. How a key is revoked, and how the person knows it has been.
