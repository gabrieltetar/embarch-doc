# network/crosses: What does the remote pipeline carry between the box and the workstation?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `network/crosses` |
| State | decided |
| Depends on | `permissions/root`, `processes/unit`, `shell/view` |
| Unblocks | `ui/surface` |
| Recommended | E |

The pipeline is how the engineer and the engineer's agent reach a box with no screen. What crosses it decides whether the consequence model can see a request before it runs, whether the agent-to-agent hand-off has a channel, and whether the work stops when the laptop closes. The leaf: [README.md](README.md); the Open item it answers: [network/03-what-crosses.md](../03-what-crosses.md#open) item 1.

**This card frames [ui/surface](../../ui/surface/card.md).** The person's surface draws whatever crosses, so it depends on this card. One interaction runs the other way: that card's option D reaches `embarch-ui` through a **live window**, which is an exception to this card's option E. The exception is asked here, as part of E (Open item 1); the surface card offers its D only as far as the answer here allows.

## The options

The note's A and B keep their letters. **The buildable brief's D, the suite's HTTP plus the task runner's route, is the note's C with one route added, and is carried as D in C's place.** The innovative brief's D is carried as E.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Intents and evidence** | Typed requests ("run this test plan at this commit"), approvals, artifacts and signed results; no remote shell | Each request names its consequence, so the permission model classifies it before it runs. The smallest attack surface; a request is shaped like a tool call, which an agent produces anyway | A request vocabulary, a per-actor signer and a verifier in front of Core, and clients on the workstation: new code across several parts, about 6–10 weeks for the LAN half (inference). Anything not modelled needs a new type first; no shell when the box breaks | 3 | 3 |
| **B. A shell plus a tunnel** | An SSH-style shell for the engineer, and a tunnel for Core's HTTP | Anything can be done remotely; familiar; the box is easy to debug | **A shell is everything**: the consequence model cannot see what a command will do, and a hardware or publish act typed into it goes around the approvals unless Core or the OS catches it underneath (inference) | 1 | 5 |
| **D. The suite's HTTP, plus the task runner's route** | One encrypted tunnel (WireGuard), two services behind it on the box's loopback: Core's API, unchanged, and the task runner's small HTTP route (submit a task file, read its state, fetch its results and digest). No shell | Runs in the first week on stock parts. The cleartext token stops being a LAN problem; Core keeps its bind, lease, scopes and routes; the workstation's `embarch-api` and `embarch-ui` reach it by explicit config. The hand-off gets its channel; a task file is already an intent, so A's vocabulary grows by use | Work crosses as live calls: when the laptop is closed or the link is down, nothing moves. Per-actor signing is deferred to the runner | 2 | 4 |
| **E. Two signed logs, replicated** | **Nothing crosses as a request.** The workstation side (the person and the person's agent) appends signed objects to its log: tasks, approvals, commits as git bundles, messages. The box appends its own: task steps, results, evidence, state changes, questions. Each side copies the other's log whenever it can reach it, over the LAN or a relay, in either direction. Every object is named by its hash. The note's emergency shell that needs presence at the box is kept; B is dropped | The box and the engineer are never "connected" or "disconnected": the work is the same with the laptop closed or the internet down. Store and forward, a hand-off that survives the workstation going away, approvals signed off the box, and the evidence that leaves it become one mechanism. The box builds exactly the commit bytes it was sent. A report is data by construction: the box runs only object types it knows, signed by keys it paired. The relay sees only ciphertext | A replication protocol is new code next to cryptography; it must be built on git's object model and an established encrypted channel (which one is open). Steering becomes "append, then wait for the copy"; a stop needs a direct path (the box's face). The log grows, so large files cross by hash on request. **[ui/surface](../../ui/surface/card.md) D needs an exception to "nothing crosses as a request"**: a live window, a signed, expiring grant that opens `embarch-ui`'s HTTP to one paired device, its open and close recorded in the log | 4 | 2 |

**Where the ratings come from.** Each brief rates on its own scale only, so the note's A and B take innovation from the innovative brief and buildability from the buildable one. D: buildability is the buildable brief's; the innovative brief rates the note's C, its base, 1, and the judge gives D 2 for the one route that carries a hand-off to the box's agent. E: innovation is the innovative brief's; **the buildable brief did not rate it**, and the judge gives it 2: a new replication protocol beside cryptography, with its channel and its relay still open.

## The innovative case

Every option in the note is something a live session carries, yet "plans run, reasoning waits" and the note's own store-and-forward idea already describe a log, not a session. E makes four open questions one mechanism, and the suite already uses its shape at its own trust boundary: the HIL agent pushes to a bare `exchange.git` the person fetches from, because a fetch runs nothing the other side holds. Core's HTTP stays on the box's loopback, unchanged, and the host maps a signed task onto the agent's scope and a signed approval onto the person's. A's typed requests are exactly E's object types; the difference is whether a request is spent in a call or kept and copied, and keeping it is what makes it evidence.

## The buildable case

D runs in the first week on stock parts: WireGuard encrypts the hop, Core keeps every boundary it has, and the workstation's clients point at the box through config the token doc already describes for a LAN box. The decided agent-to-agent hand-off gets its channel, and the consequence gates stay where the suite puts them: hardware behind Core's lease and scopes, push, send and publish behind the agent container's egress firewall and its `exchange.git` door. Neither agent gets a shell. A designed protocol is 6–10 weeks for the LAN half alone (inference), and D keeps it open: every task type the runner learns is one intent, and per-actor signing can be added at the runner without touching Core.

## Recommendation

**E** (recommended), **reached through D**: the first box runs D's tunnel and task route, and writes every task, approval and result as a signed, hash-named object from the start, so replication can later take the route's place without changing what crosses. E is the most innovative option the buildable case cannot sink: that case argues for building soonest, not against keeping requests as objects, and its own D already carries a task file as an intent. **What choosing it costs:** a replication layer built on git's object model and an established channel, never a new one; per-device keys from pairing and a mapper from signed objects to Core's two scopes; who runs the relay, given that EmbArch runs with no cloud service of its own; a stop that needs a direct path; and the live-window exception below, which this card has to admit or refuse.

## Decision

Owner, 2026-11-29: **E, reached through D.** Two signed logs, each side appending its own objects and copying the other's whenever it can reach it; nothing crosses as a request. The first box runs D's tunnel and task route, writing every task, approval and result as a signed, hash-named object from the start.

Owner, 2026-11-29, on Open item 1: **the live window is admitted**, as the one exception to "nothing crosses as a request": `embarch-ui`'s HTTP opened to one paired device under a signed, expiring grant, its open and close recorded in the log.

## Open

1. **Answered by the owner above: the live window is admitted.** It was asked as whether E's "nothing crosses as a request" admits one exception, the live window that [ui/surface](../../ui/surface/card.md) D needs for `embarch-ui`'s hands-on work (watching a capture as it streams, confirming an enrolment, the study designer): one paired device, a signed and expiring grant, its open and close recorded in the log. If it does not, the surface card's D loses hands-on work on the box.
2. **The encrypted channel and the relay under E**, and who runs the relay ([network/01](../01-remote-pipeline.md#open) item 3).
3. **Whether the pipeline replaces Core's bearer token on the wire or carries it unchanged** inside the channel ([network/01](../01-remote-pipeline.md#open) item 6).
4. **Large artifacts**: carried, or pointed at by hash and fetched on request ([network/03](../03-what-crosses.md#open) item 5).
5. **Whether the engineer's agent copies the box's memory objects** ([filesystem/02](../../filesystem/02-memory.md#open) item 5); under E it is a question of which object types replicate.
