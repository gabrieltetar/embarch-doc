# bench-box/role/submitters: who hands the box work

**Does the box take work only from the engineer's agent, or also directly from the engineer?**

## What the owner's decisions already fix

- **The engineer's agent hands the box's agent work, agent to agent** ([round 4](../../../01-interview.md#round-4-the-fork)).
- **The box may also host development, and the engineer then works inside the agent's virtual machine** ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines), [permissions/root](../../../permissions/root/card.md)).
- **Tasks and approvals are signed objects appended to two replicated logs; nothing crosses as a request** ([network/crosses](../../../network/crosses/card.md)).
- **The person steers by appending signed objects from their own devices**, and the person's acts are signed by a key that never sits on the box ([ui/surface](../../../ui/surface/card.md), [permissions/root](../../../permissions/root/card.md)).

## The facts that bear on it

- **Core tells two callers apart, the agent's token and the person's**, and nothing finer ([embarch-core/spec.md](../../../../../embarch-core/spec.md) §2, [embarch-token.md](../../../../../embarch-token.md)). It cannot tell the engineer's agent from the box's agent (inference).
- **A hand-off names who asked**: the engineer, or the engineer's agent on the engineer's behalf (recommended, [workstation/02](../../../workstation/02-handing-work-to-the-box.md#what-a-hand-off-carries)).
- **When the engineer works at the box, inside the guest**, a task typed there comes from inside the agent's own boundary (inference): only a signature made off the box tells it apart from one the box's agent wrote.
- **The same question is open twice elsewhere**: [workstation/02](../../../workstation/02-handing-work-to-the-box.md#open) item 2 (how the engineer hands work directly) and [17-idea-agent-to-agent.md](../../../17-idea-agent-to-agent.md#open) item 4 (tasks from the person through `ui/`).

## The options

- **A. The engineer's agent only**; the engineer asks their agent.
- **B. Both, as one kind of signed task object**; the key that signed it says who asked.
- **C. Both, by two doors**: the engineer through `embarch-ui` or the task page, the engineer's agent through the task route.
- **D. Any holder of a paired key**: the engineer, the engineer's agent, or an automated source such as a CI job on a push.

## Links

- Source note: [bench-box/01-role.md](../../01-role.md#open), Open item 1.

The decision card: [card.md](card.md).
