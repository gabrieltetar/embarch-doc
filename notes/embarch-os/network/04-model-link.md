# network: the link to the model

**Status:** draft, 2026-11-29.

The box's agent reasons on a cloud model, so the box keeps a link to the model provider beside the [remote pipeline](01-remote-pipeline.md). **This note treats that link as something the OS can see and plan around**: what states it has, what the box does when it is down, whose credentials it uses, and what leaves the box through it.

## Decided

- **The model is in the cloud only** ([round 1](../01-interview.md#round-1-method-scope-layout-model)). There is no local model to fall back on.
- **The box has its own agent** ([round 4](../01-interview.md#round-4-the-fork)).
- **When the internet drops, plans run and reasoning waits**: planned tests need no model and keep running, results queue, and the agent resumes when the network returns ([round 5](../01-interview.md#round-5-the-box-on-its-own)).

## Bench box

**The link has states, not just up and down** (recommended):

| State | What the box does |
|---|---|
| Up | The agent reasons; plans run |
| Slow | The agent reasons; plans run; the box's face says so |
| Down | **Plans keep running; reasoning waits** ([../13-idea-plans-run-reasoning-waits.md](../13-idea-plans-run-reasoning-waits.md)); results queue ([../filesystem/03-evidence.md](../filesystem/03-evidence.md)) |
| Out of budget | The same as down, until the person raises the budget ([../processes/03-resources.md](../processes/03-resources.md)) |

**On return**, the agent is told what happened while it was away rather than rediscovering it. The format is open ([../shell/01-agent-view.md](../shell/01-agent-view.md)).

**Credentials** (inference): the box holds a credential for the model provider, such as an API key or a login. Whose account it is, where it lives, and whether it survives a rollback are all open. It should survive a rollback, or every rollback cuts the box off from its own reasoning (inference).

**What leaves the box**: everything the agent reads goes to the provider. That includes source at a commit, build logs, serial output, the bench's state and its memory ([../filesystem/02-memory.md](../filesystem/02-memory.md)). On the owner's own bench this is the same as today's Claude Code session. On a bench holding someone else's firmware it is a consequence like a publish (inference).

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). The workstation keeps its own model link, which is today's Claude Code session.

## Ideas

- **The box measures its own model link**: latency, failures and tokens per task, recorded beside the bench's results (recommended).
- **Borrowed reasoning**: with no credential of its own, the box asks the workstation's agent to reason for it through the pipeline. There is no model credential on the box, and no reasoning when the workstation is off (inference).
- **A send filter**: the OS strips known secrets (tokens, keys) from what the agent sends to the model, because the OS can see the link and the agent cannot be trusted to remember (inference).
- **Queued questions**: while the link is down, the plan writes down the questions it would have asked the agent, and the agent answers them in order on return (inference).
- **A plan written for the outage**: before a long unattended run, the agent writes the plan so that it needs no reasoning until morning (recommended; this is [13](../13-idea-plans-run-reasoning-waits.md) taken further).

## Open

1. Whose account the box's credential belongs to: the owner's, a dedicated one for the box, or one borrowed from the workstation.
2. Where the credential lives, and whether a rollback keeps it.
3. Whether "out of budget" is a link state or a scheduler state ([../processes/03-resources.md](../processes/03-resources.md)).
4. How long reasoning may wait before the box tells the person.
5. Whether sending a client's firmware to the model is a consequence the box asks about, and how the box would know.
6. Whether the model link goes through the pipeline's relay or straight to the provider.
