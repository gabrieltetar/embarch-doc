# apps: the hosted suite

**Status:** draft, 2026-11-29.

The EmbArch suite runs on EmbArchOS unchanged, so the OS hosts the suite rather than absorbing it. This note proposes **which component runs on which role**, and lists **what in today's suite assumes a host the box is not**. The placement table is an inference throughout, to be confirmed in a round.

## Decided

- **The suite runs on EmbArchOS unchanged** and keeps its own boundaries ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)). The recommendation that it become the OS's own services was not taken.
- **One OS in two roles, the bench box first** ([round 4](../01-interview.md#round-4-the-fork)).
- **The box builds from a commit and has its own agent** ([round 4](../01-interview.md#round-4-the-fork)).

## Bench box: where each component runs

Components as listed in [embarch.md](../../../embarch.md) §3. **Every row is an inference.**

| Component | Box | Workstation | Why |
|---|---|---|---|
| `embarch-core` | ✓ | | It owns the probes and serial ports, and the bench is at the box |
| `embarch-api` | ✓ | ✓ | On the box for the box's agent and its builds; on the workstation only if the workstation's agent calls Core directly ([../network/03-what-crosses.md](../network/03-what-crosses.md)) |
| `embarch-ui` | ✓ | ✓ | The person's client of Core: on the box, reached through the pipeline; on the workstation for its own bench, if it has one |
| `embarch-topology`, `embarch-study-designer`, `embarch-smp` | with Core and the API | with the API | Libraries compiled into their callers |
| `embarch-dev-bench` | plugged into the box | | Firmware on a bench board |
| `embarch-outpost` | | | Compiled into the DUT's firmware; reaches Core over a UART on the box |
| `embarch-atlas` | ✓ | ✓ | The atlas lives in the firmware repo, and the box has that repo at a commit |
| `embarch-umbrella` | at image build | ✓ | Setting up becomes building the image ([../boot-image/01-image.md](../boot-image/01-image.md)); `doctor` still diagnoses a running box |
| `embarch-desk`, `embarch-chat` | | ✓ | The engineer's work items and editor live on the workstation |
| `embarch-fleet`, `embarch-promptu` | | ✓ | The owner's own tooling, not the bench's |

## What "unchanged" runs into

Today's suite was validated on one host shape, and the box is a different one. Each row below is a fact from the docs; what it means for the box is marked.

- **Core binds `127.0.0.1` by default**, and widening that is `embarch-umbrella setup`'s job ([embarch-core/spec.md](../../../embarch-core/spec.md)). With the pipeline ending on the box, Core could keep its loopback bind (inference; [../network/02-pairing.md](../network/02-pairing.md)).
- **The token file bridges same-machine deployments only.** "A Core on a real LAN box has no local file for the API to discover" ([embarch-token.md](../../../embarch-token.md) §2). On the box, Core and the box's API share a machine, so this holds; a workstation API calling the box's Core does not (inference).
- **The validated path is Windows with WSL2.** The native Linux service path "ships as code and is not service-validated" ([embarch-token.md](../../../embarch-token.md) §5). A Linux-based box would make that path the primary one (inference; the base is open, [../kernel/01-base-options.md](../kernel/01-base-options.md)).
- **Topology already names "Core on a headless LAN box"** as a software topology, and defers "Pi-as-first-class" until it is real ([embarch-topology/spec.md](../../../embarch-topology/spec.md)). The bench box would be what makes it real (inference).

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). The workstation keeps today's suite for development, minus the hardware the box now owns (inference).

## Ideas

- **The image pins one suite release**, so every box with the same image runs the same suite, and a result names both (recommended; see [../boot-image/03-updates.md](../boot-image/03-updates.md)).
- **The suite updates with the image, not on its own**, so a rollback rolls the suite back too (inference).
- **A box with no Core**: a box that only builds and reports, with no bench attached, as a build server (inference).

## Open

1. Whether each placement in the table is right, row by row.
2. Whether the workstation's agent calls the box's Core directly, or only hands the box's agent tasks ([../17-idea-agent-to-agent.md](../17-idea-agent-to-agent.md)).
3. What `embarch-umbrella` becomes on an image: an image-build step, a first-boot step, or unchanged.
4. Whether the box needs `embarch-desk` for work items, or the workstation passes them through.
5. Whether "unchanged" tolerates small suite changes the box needs, such as a remote-topology fix, or forbids them.
6. Whether the native Linux service path must be validated before the first box.
