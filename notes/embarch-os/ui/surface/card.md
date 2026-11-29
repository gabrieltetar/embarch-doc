# ui/surface: How does the engineer watch and steer a box that has no screen?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `ui/surface` |
| State | decided |
| Depends on | `permissions/root`, `processes/unit`, `shell/view`, `network/crosses`, `drivers/pins` |
| Unblocks | `kernel/base` |
| Recommended | E |

The bench box has no screen and does not host development, so the person watches it, approves its consequences and steers its agent from somewhere else. The surface decides where an approval is drawn and signed, what the person sees when the box is unreachable, and how `embarch-ui`, which runs unchanged, is reached. The leaf: [README.md](README.md); the Open item it answers: [ui/01-human-surface.md](../01-human-surface.md#open) item 1.

**This card is framed by [network/crosses](../../network/crosses/card.md)**: a surface draws what crosses. Option E below reaches `embarch-ui` only in a **live window**, a signed, expiring grant that opens its HTTP to one paired device; that is an exception to `network/crosses` E's rule that nothing crosses as a request. **Whether the rule admits the exception is asked on that card** (its Open item 1), and E is offered here only as far as that answer allows.

## The options

The note's A and B keep their letters. **Both briefs added an option and each lettered it D**: the buildable brief's is carried as D, the innovative brief's as E. The note's **C, controls on the box** (innovation 2, buildability 4 in the briefs), is a complement, not a surface: it cannot show a capture or a report. Both D and E carry it, D with lights and a button on the pin chip, E with the whole face on the gate chip; what the face holds is [ui/02-box-face.md](../02-box-face.md)'s question.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Browser, chat-first** | The box serves its own web surface: chat with the box's agent, the task list, a live bench view, approvals | A phone or a laptop, nothing installed; chat with an agent that owns the bench, beside the bench | A chat backend to a headless agent that persists across tasks, the person's identity on every message, a phone layout: about 4–8 weeks (inference). The surface goes blank when the box is unreachable, and its approval page is served by the box it is meant to check | 3 | 3 |
| **B. Remote dev host** | VS Code or a terminal on the box over SSH | Stock tools | Needs a shell through the pipeline (`network/crosses` B) and pulls against "the box does not host development" (round 4) | 1 | 4 |
| **D. `embarch-ui` as it is, through the tunnel, plus a read-only task page** | Today's `embarch-ui`, pointed at the box's Core through the tunnel, with its Confirm tab for the person's acts. The task runner serves one read-only page: tasks, their state, what each waits for, results with their commit. The person talks to the box's agent through their own agent in `embarch-chat`, which hands the box tasks | `embarch-ui` already shows the bench (Topology), the latest results (Live Study) and the person's acts rendered by Core (Confirm), including the go for a Test run, the approval that matters most on a box with no screen. One new page, and the person's token never touches it. The decided flow is agent to agent, and the person already has a chat with their own agent | Blank when the box is unreachable, as A. Chat with the box's agent waits for a later tab | 2 | 4 |
| **E. The surface is the log, drawn where the person is; the face is the chip's** | The box serves no surface to the network. Every device the person paired holds a copy of the two logs (`network/crosses` E) and draws them: tasks as step logs, results with their commits, open questions, pending approvals, the bench's state with each value's age. **The person steers by appending signed objects**: a message, a plan amendment, an approval, a cancel. The face is wired to the gate chip ([drivers/pins](../../drivers/pins/card.md) F): lights, a display showing what the chip will open if the button is pressed now, the button and the stop. `embarch-ui` runs unchanged on the host for hands-on work, reached in a **live window** | The surface reads the same whether the box is up, down or unreachable. An approval is drawn on the person's own device from the host's records and signed there with a key the box never holds. Beside each reasoning step the person can open the exact digest the agent was given. A message is read at the next step boundary; a cancel is acted on by the host at once, with no model | A view to write per kind of device; a phone holds only a subset of the log (inference). Steering waits for the next copy and the next step boundary. Hands-on work needs the live window, an exception to `network/crosses` E. **The person's key type**: a phone's secure hardware holds only P-256 keys, while the chip was timed on Ed25519 | 4 | 2 |

**Where the ratings come from.** Each brief rates on its own scale only, so the note's A and B take innovation from the innovative brief and buildability from the buildable one. D: buildability is the buildable brief's; the innovative brief did not rate it, and the judge gives it 2, a known surface newly pointed at the box. E: innovation is the innovative brief's; **the buildable brief did not rate it**, and the judge gives it 2: per-device views over a log that does not exist yet, a live-window mechanism, and a gate chip still to build.

## The innovative case

All three of the note's candidates are something the box serves or something on the box, yet the note's own morning-report idea already reads the box's work on the person's device. E makes the surface stop depending on reaching the box: with the laptop off the LAN or the box offline, the person reads last night's work from the copy they hold, each value stamped with its age. Approvals get what the HIL rule asks for: the pending act is drawn on the person's own device, not on a page the box serves, and signed with a key the box never holds. The face makes presence physical, because the chip drives the display, so what it shows is exactly the grant the chip will enforce if the button is pressed, and the stop works with the host hung. `embarch-ui` stays for everything it already does.

## The buildable case

`embarch-ui` already covers most of what the note says any surface must show: its Topology tab is the bench, its Live Study tab the latest results, and its Confirm tab draws Core's own confirmation and go cards and posts them with the person's token. The one gap, tasks and what each waits for, is one read-only page in the box layer. Reached over the tunnel, nothing in `embarch-ui` changes, and the go card, already built, is the approval that matters most on a box with no screen. A second chat surface can wait until the first box shows what the person actually asks it; the decided flow is agent to agent, through the person's own agent.

## Recommendation

**E** (recommended), **reached through D**, and only if [network/crosses](../../network/crosses/card.md) is E: E draws the logs that option replicates, and without them it has nothing to draw. The first box serves D, `embarch-ui` through the tunnel plus the task page; E's per-device views replace the task page once the logs replicate, and `embarch-ui` moves behind the live window. It is the most innovative option the buildable case cannot sink: that case argues for reusing `embarch-ui`, which E keeps, and against a second chat surface, which E does not build. **What choosing it costs:** a view per kind of device; slower steering than a click; the live window, which `network/crosses` must admit; and the key the person signs with, which follows [permissions/root](../../permissions/root/card.md)'s answer on P-256 against Ed25519. If `network/crosses` is not E, D is the recommendation here.

## Decision

Owner, 2026-11-29: **E, reached through D.** The person's own devices hold copies of the two logs and draw them, and the person steers by appending signed objects; the box's lights, button and stop hang off the gate chip; `embarch-ui` runs unchanged on the host and is reached through the live window ([network/crosses](../../network/crosses/card.md), where the owner admitted it). The first box serves D: `embarch-ui` through the tunnel, plus a read-only task page. Asked for the times the engineer is not at the box, since the first box has a screen and may host development ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## Open

1. **The person's key type for signing on their own devices**: a phone's secure hardware holds only P-256 keys (Apple's, at least), while the gate chip was timed verifying Ed25519. Asked on [permissions/root](../../permissions/root/card.md), Open item 2; this card follows it.
2. **Where `embarch-ui` runs**: on the workstation against the box's Core, which keeps the person's token off the box except in Core's own file, or on the box behind the tunnel or the live window. Whether `embarch-ui` reads a remote Core address from its client crate's config was not checked.
3. **Whether chat with the box's agent lives in `embarch-ui`, in `embarch-chat`, or in a new surface** ([ui/01](../01-human-surface.md#open) item 2).
4. **The first box has a screen.** It is a spare ThinkPad T480 that may also host development ([round 8](../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)), written after this card; the card's options are for the times the engineer is not at it, and whether that changes the recommendation is for the owner when the card is asked.
4. **Whether a phone gets the full surface or only approvals and status** ([ui/01](../01-human-surface.md#open) item 3).
5. **Whether the person may steer mid-task or only between tasks** ([ui/01](../01-human-surface.md#open) item 6); E's answer is "at the next step boundary, and a cancel at once".
