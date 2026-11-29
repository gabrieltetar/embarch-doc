# ui: the human surface

**Status:** draft, 2026-11-29.

How the engineer watches and steers a bench box that has no screen, from a laptop, a phone or the workstation. **In round 3 the owner answered this question with the two-role fork rather than a pick, so all three candidates stay open.** This note sets out what already exists, the three candidates, and what any surface must show.

## Decided

- **The surface is the log, drawn on the person's own devices** (owner, 2026-11-29, [ui/surface](surface/card.md)): the person steers by appending signed objects, the box's face hangs off the gate chip, and `embarch-ui` is reached through the live window. The first box serves `embarch-ui` through the tunnel plus a read-only task page. Round 3 had named no surface ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The box may host the engineer's development as well as run tests** ([round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines), revising [round 4](../01-interview.md#round-4-the-fork)); this note is about the times the engineer is not at it.
- **The suite runs unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so `embarch-ui` runs on EmbArchOS as it does today.
- **The person is reached through the OS's own remote pipeline** ([round 4](../01-interview.md#round-4-the-fork), [../network/01-remote-pipeline.md](../network/01-remote-pipeline.md)).

## What already exists

`embarch-ui` is one Rust binary that serves a browser surface, runs as a systemd user service and binds its own address ([embarch-ui/spec.md](../../../embarch-ui/spec.md)). It sits at `http://127.0.0.1:4890` in the suite sketch ([embarch.md](../../../embarch.md) §4). **It is the person's client of Core**, holding the person's token ([embarch-token.md](../../../embarch-token.md) §2). On the box it would run unchanged and be reached through the pipeline rather than on a loopback (inference).

## Bench box: three candidates

| Candidate | What it is | Fit |
|---|---|---|
| **Browser, chat-first** (recommended in round 3, not taken) | The box serves its own web surface: chat with the box's agent, the task list, a live bench view, approvals. A phone or a laptop, nothing installed | `embarch-ui` is already a browser surface. What is new is chat with the box's agent and the task list |
| **Remote dev host** | The engineer's VS Code or terminal connects to the box over SSH, as to a remote workstation | It pulls against "the box does not host development" (round 4). It also needs a shell through the pipeline ([../network/03-what-crosses.md](../network/03-what-crosses.md), option B) (inference) |
| **Controls on the box** | Lights, a display and a button on the box itself ([02-box-face.md](02-box-face.md)) | A complement to a remote surface, not a replacement for one: it cannot show a capture or a report (inference) |

A combination is the likely answer: a remote surface for watching and steering, plus a face for presence (inference).

**What any surface must show** (recommended):

1. **Is the box alive**, and is its model link up ([../network/04-model-link.md](../network/04-model-link.md)).
2. **What it is doing**: the task, the plan, the step.
3. **What it is waiting for**: an approval, the network, the model, a person at the bench.
4. **The latest results, each with its commit** ([../16-idea-builds-from-a-commit.md](../16-idea-builds-from-a-commit.md)).
5. **The bench**: which boards, probes and pins are wired, as `embarch-ui`'s Topology tab already draws ([embarch-ui/spec.md](../../../embarch-ui/spec.md)).

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). The workstation has a screen, and its surface is today's: VS Code, `embarch-chat` and `embarch-ui` ([embarch-chat/spec.md](../../../embarch-chat/spec.md)). In that surface the box would appear as a remote bench (inference).

## Ideas

- **The surface is a conversation first**: the person asks the box's agent "what happened overnight", and the bench view is the evidence beside the answer (recommended).
- **A morning report**: the box writes one page per night of unattended work and pushes it to the person's phone through the pipeline (inference).
- **One surface for both roles**: the workstation's `embarch-ui` shows the box's bench as one more bench, so the person learns one tool (inference).
- **Read-only by default**: a newly paired device can watch and must be promoted before it can steer (inference; see [../network/02-pairing.md](../network/02-pairing.md)).

## Open

1. Carded → [ui/surface](surface/card.md): Which candidate, or which combination.
2. Whether chat with the box's agent lives in `embarch-ui` (a new tab), in `embarch-chat`, or in a new surface.
3. Whether a phone gets the full surface or only approvals and status.
4. How the remote dev host is reconciled with "the box does not host development", if it is kept at all.
5. What the surface shows while the pipeline is down: the last known state, marked stale.
6. Whether the person may steer the box's agent mid-task, or only between tasks ([../processes/01-unit-of-work.md](../processes/01-unit-of-work.md)).
