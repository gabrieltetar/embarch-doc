# Idea: plans run, reasoning waits

**Status:** draft, 2026-11-29.

The owner's answer in round 5 ([01-interview.md](01-interview.md#round-5-the-box-on-its-own)) to the question of what the box does when the internet drops.

## The idea

The box runs two kinds of work. A **plan** is work the box can run without the model: a build at a commit, a test plan, a study. **Reasoning** is work that needs the model: deciding what to do next, or sorting a failure. When the internet drops, plans keep running, results queue, and the agent resumes when the network returns (owner).

## Why it is new

An agent on a conventional computer is the loop itself: every step is a turn of the model. With no network there is no work. And while the network is up, the model's tokens are spent on steps that need no judgement: waiting for a build, repeating a test, watching a serial log.

## How it could work

- **The agent writes the plan, and the OS runs it.** A plan is a file of steps, limits, and the conditions under which to stop and ask (recommended). Running it needs Core and the toolchains, not the model.
- **Existing pieces.** The HIL notes already design a Test as a sequence that Core runs on its own once the person gives the go ([hil/03-test.md](../hil/03-test.md)); a plan generalises that to builds and studies (inference).
- **Results queue.** When the network returns, the agent gets a digest, not the raw stream ([shell/02-context-shaping.md](shell/02-context-shaping.md)).
- **Plans save tokens while online too.** The agent sleeps while a plan runs and wakes only on the plan's exit conditions (recommended, and the more innovative half of the idea).
- **Branches decided by rules, never by the model.** "Retry once on a flash timeout" is a rule in the plan; "work out why it timed out" is reasoning, and waits (recommended).

## Where it lands

[processes/02-plans-and-reasoning.md](processes/02-plans-and-reasoning.md), [processes/03-resources.md](processes/03-resources.md), [network/04-model-link.md](network/04-model-link.md).

## Risks

- **The plan format grows into a programming language**, and then needs its own debugger.
- **A plan running unattended does something nobody would approve.** It is bounded by the consequence gates ([12](12-idea-disposable-box.md)), but an approval given before the network dropped may be stale by the time a step runs.
- **The offline queue fills the box's storage** during a long outage.

## Open

1. What a plan is written in: the HIL notes' test-plan format, a general script, or a new format.
2. Which plans may start while offline. Recommended: only plans approved before the network dropped.
3. How long a plan may run unattended, offline or online.
4. Whether the agent wakes on every failure, or only at the plan's end.
5. Whether plans are the default even with the network up, to save tokens (recommended).
6. Whether the box tells the person that it is offline, and through what, given that the pipeline is down too ([ui/02-box-face.md](ui/02-box-face.md)).
