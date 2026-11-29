# Idea: one OS, two roles

**Status:** draft, 2026-11-29.

The owner's answer in round 4 ([01-interview.md](01-interview.md#round-4-the-fork)) to the fork the owner raised in round 3: a simple box that runs tests, or a normal computer.

## The idea

One operating system in two roles. The **bench box** is a small computer at the bench: it owns the probes, builds from a commit, runs tests and has its own agent. The **workstation** is the normal computer the engineer develops on. The remote pipeline joins them, and **the bench box is designed first** (owner).

## Why it is new

Today one machine does both jobs. The bench is tied to the desk, the agent works where the engineer edits, and when the laptop sleeps the bench stops. Splitting the roles lets the bench keep working while the workstation is closed or elsewhere, and makes the bench a thing with its own identity rather than a set of USB cables on someone's computer.

The suite already has the split in it. Core and the API talk over HTTP with a bearer token ([embarch.md](../../embarch.md) §4), and `embarch-topology` describes where processes run relative to each other ([embarch-topology/spec.md](../../embarch-topology/spec.md)). Inference: the bench box is Core's home; `embarch-api` runs on both, because the box builds (it runs the build, [embarch.md](../../embarch.md) §3) and the workstation drives the box.

## How it could work

Three ways to ship one OS in two roles:

1. **One image, the role is a setting** chosen when the machine is paired (recommended). One thing to build and test.
2. **Two images from one source**, sharing every layer but the role's own.
3. **The workstation role as software on the engineer's existing OS** (inference: likely the first step, because nobody reinstalls their development machine lightly). EmbArchOS proper is then the bench box alone, and the workstation is a client of it.

**Box first** (owner) means that the first workstation is today's computer plus a pipeline client, until the box's design settles.

## Where it lands

[bench-box/](bench-box/README.md), [workstation/](workstation/README.md), [network/01-remote-pipeline.md](network/01-remote-pipeline.md), [apps/01-hosted-suite.md](apps/01-hosted-suite.md), and [17](17-idea-agent-to-agent.md) for how work crosses between them.

## Risks

- **The boundary moves.** EmbArch's design relies on one engineer, one Core, one machine ([goals](../goals/00-goals.md#built-for)). Two machines is a change to that boundary, and the owner's call.
- **State in two places.** Source, results and memory now live on two machines, and must be kept in step.
- **A headless box is hard to debug when the pipeline itself is down.**

## Open

1. Whether the workstation runs EmbArchOS at all, or a client package on its existing OS.
2. Whether "one machine" in the boundary becomes "one bench box plus one workstation".
3. Whether one workstation may reach several boxes. The owner's bench comes first ([round 3](01-interview.md#round-3-human-view-agent-view-trust-audience)), so one is enough for now.
4. Where `embarch-api` runs: both roles, as inferred above, or the box alone.
5. Which other components move to the box: `embarch-ui`, the desk, the atlas.
6. What the box does when no workstation has been paired yet.
