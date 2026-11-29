# apps: the agent runtime

**Status:** draft, 2026-11-29.

**The agent runtime is the program that is the box's agent**: it reads the box's state, calls the model, and acts through the suite and the OS. This note sets out the candidates, what any of them needs from the OS, and the two things the box's agent must not share with the workstation's: its credentials and its prompt library. Every candidate is an inference.

## Decided

- **The box has its own agent** ([round 4](../01-interview.md#round-4-the-fork)).
- **It reasons on a cloud model** ([round 1](../01-interview.md#round-1-method-scope-layout-model)), and waits when the model is unreachable ([round 5](../01-interview.md#round-5-the-box-on-its-own)).
- **It is root on a disposable box; consequences ask** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The suite runs unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so the agent reaches the hardware through `embarch-api`'s MCP tools or CLI, as today.
- **What the agent remembers is open** ([round 5](../01-interview.md#round-5-the-box-on-its-own)).

## Bench box: candidates

| Candidate | What it is | For | Against |
|---|---|---|---|
| **Claude Code, headless** | Claude Code run with no terminal, driven by the OS through its non-interactive mode or the stream wire `embarch-chat` already uses ([embarch-chat/spec.md](../../../embarch-chat/spec.md)) | The suite is tested and documented with Claude Code ([goals](../../goals/00-goals.md#built-for)); its tools and skills carry over | Built for a person at a terminal; the OS has to supply what the person would |
| **Any MCP agent** | Whatever agent speaks MCP, given the box's tools | `embarch-api` already serves any MCP agent ([embarch.md](../../../embarch.md) §3); the runtime is replaceable | The box's guarantees then depend on an agent it does not control |
| **An OS-native loop** | The OS calls the model directly with its own tool set and context shaping ([../shell/02-context-shaping.md](../shell/02-context-shaping.md)) | The most LLM-native: the OS decides what the model sees, every turn | The most work; a second agent to maintain beside Claude Code |

**What any runtime needs from the OS** (recommended): to be started and stopped by the unit of work ([../processes/01-unit-of-work.md](../processes/01-unit-of-work.md)); a budget ([../processes/03-resources.md](../processes/03-resources.md)); its view of the box ([../shell/01-agent-view.md](../shell/01-agent-view.md)); its memory ([../filesystem/02-memory.md](../filesystem/02-memory.md)); its own identity ([../permissions/02-identity.md](../permissions/02-identity.md)); and a way to ask the person and wait ([../permissions/03-approvals.md](../permissions/03-approvals.md)).

**Its own credentials** (recommended): the box's agent has its own model login, separate from the workstation's, so its spend and its identity are its own. Whose account that is stays open ([../network/04-model-link.md](../network/04-model-link.md)).

**Its own prompt library** (recommended): today's library is written for an interactive session at the workstation. The box agent's work is unattended: run a plan, sort the failures, write the report. That needs prompts written for nobody watching.

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). The workstation keeps today's runtime, Claude Code in `embarch-chat`.

## Ideas

- **A fresh runtime per task**, ended when the task ends, so no context leaks from one task into the next. Memory is then whatever the OS hands the next one (inference).
- **The runtime holds no credential but the model's**: every consequence goes through the OS and the suite, never through a key the agent holds (recommended).
- **Unattended by construction**: the runtime is never given a question it can only answer by waiting on a terminal. A question becomes an approval request through the pipeline ([../network/03-what-crosses.md](../network/03-what-crosses.md)) (inference).
- **The library ships with the project**, not the image, because sorting failures is project knowledge (inference).

## Open

1. Which candidate, or Claude Code first and an OS-native loop later.
2. Whose model account the box agent uses.
3. Where its prompt library lives: the image, the project repo, or the workstation, sent per task.
4. Whether the box agent keeps one long session or a fresh one per task.
5. What the box agent may do to the box itself, beyond its tasks, such as installing a tool it needs; the disposable box allows it, and a rollback undoes it.
6. How the box's agent and the workstation's agent tell each other apart ([../17-idea-agent-to-agent.md](../17-idea-agent-to-agent.md)).
