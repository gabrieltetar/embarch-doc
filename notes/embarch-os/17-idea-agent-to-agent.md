# Idea: agent to agent

**Status:** draft, 2026-11-29.

This rests on the owner's round-4 answer that **the box has its own agent** ([01-interview.md](01-interview.md#round-4-the-fork)). **How the two agents talk is open**, because what the pipeline carries is open (round 4).

## The idea

The engineer's agent on the workstation hands the box's agent a task, for example "test commit X against plan Y and tell me what failed". The box's agent runs it, sorts the failures and reports back. Two agents with two contexts serve one engineer.

## Why it is new

Today a single agent does both jobs. Its context fills with build logs and serial output while it is also holding the design work. The fleet already splits work across agents ([embarch-fleet/spec.md](../../embarch-fleet/spec.md)), but all on one machine, and it never touches hardware ([CLAUDE.md](../../CLAUDE.md)). Here the split follows the hardware: one agent at the desk, one at the bench.

## How it could work

- **The handoff is a task**: the commit, the plan, a budget, what to report, and when to stop and ask (recommended; [workstation/02-handing-work-to-the-box.md](workstation/02-handing-work-to-the-box.md)).
- **The report is evidence, not prose**: result records, plus a summary written by the box's agent (recommended).
- **Only the box's agent touches the bench.** The workstation's agent asks for work and does not drive Core itself (recommended). The alternative is to let it drive Core over the pipeline too, as `embarch-api` does today. That is the "box is hands only" option the owner did not take; it could still coexist.
- **Questions about consequences go to the person, not the other agent**: approvals stay the person's ([permissions/03-approvals.md](permissions/03-approvals.md)).
- **Each agent has its own identity on every request** ([permissions/02-identity.md](permissions/02-identity.md)).
- **The two agents may be the same product with different settings**, or the box may run a headless agent runtime ([apps/03-agent-runtime.md](apps/03-agent-runtime.md)).

## Where it lands

[workstation/02-handing-work-to-the-box.md](workstation/02-handing-work-to-the-box.md), [network/03-what-crosses.md](network/03-what-crosses.md), [processes/01-unit-of-work.md](processes/01-unit-of-work.md), [apps/03-agent-runtime.md](apps/03-agent-runtime.md).

## Risks

- **Each agent believes the other checked.** Two agents can each assume the other verified a result.
- **A report read as instructions.** One model can follow directions found in another's output; the suite already warns about this for Slack ([embarch-remote-surfaces.md](../../embarch-remote-surfaces.md)). A report is data, and is handled as data.
- **Double the token cost** for a task that one agent could have done.

## Open

1. The task format.
2. Whether the workstation's agent may also drive Core directly.
3. Whom the box's agent asks when stuck: the person, or the workstation's agent.
4. Whether the box's agent takes tasks from the person directly, through [ui/](ui/README.md).
5. How a report is kept as data and never followed as an instruction.
6. One model account for both agents, or one each.
7. Whether the box's agent may start work on its own, such as testing every new commit it sees.
