# EmbArchOS: the goal

**Status:** draft, 2026-11-29.

## The goal

**An operating system whose main user is an LLM agent, built to run EmbArch on a small box at the bench.**

Today EmbArch runs on the engineer's own computer, Windows with WSL2 or Linux ([goals](../goals/00-goals.md#built-for)), a machine designed for a person at a screen: the agent works through a terminal, a filesystem and permissions that assume a human, and reaches the bench through Core ([embarch.md](../../embarch.md) §4). EmbArchOS asks what that computer would look like if it were designed for the agent first, and for the bench rather than the desk.

## What is decided

All from the interview, 2026-11-29 ([01-interview.md](01-interview.md)):

1. **LLM-native.** The agent is the main user. Processes, files, permissions and the human surface are redesigned around a context window and tool calls, not adapted from a desktop.
2. **One OS, two roles, the bench box first.** The **bench box** is a small computer at the bench that owns the probes, builds firmware from a commit, runs tests and has its own agent. The **workstation** is the normal computer the engineer develops on. The box is designed first.
3. **The model is in the cloud.** The OS is the agent's hands and memory; the reasoning is remote. **When the network drops, planned work keeps running and reasoning waits.**
4. **The existing suite runs on it unchanged.** EmbArchOS is a better host for Core, the API and the rest, not a rewrite of them.
5. **The box is disposable; consequences ask.** The agent is root on the box and the box can be rolled back to a snapshot. Only acts with real consequences need the engineer: touching hardware, pushing, sending, publishing.
6. **The box is an instrument.** Its own pins are wired to the DUT, driving reset and boot lines and reading signals.
7. **The box has its own remote pipeline**, on the LAN first and over the internet after, so the engineer and their agent reach it without a screen.
8. **The owner's bench first**, inside EmbArch's boundary of one engineer, one Core, one machine ([goals](../goals/00-goals.md)).

## What would make it worth building

These are the tests an idea is held to. They are a recommendation, not yet answered by the owner:

- **The box does work no conventional computer at the bench does today**: an agent at the bench that keeps testing while the engineer is away, with every result traced to a commit.
- **The agent spends fewer tokens and less context per useful act** than on today's host, because the OS shapes what it sees.
- **A mistake by the agent costs a rollback, not a reinstall**, and never a damaged board.
- **The engineer can reach the box safely** from the LAN, then from anywhere, without it exposing a shell.

## Not the goal

- **Not a general-purpose OS.** It runs EmbArch and firmware work.
- **Not a local model.** The model stays in the cloud (round 1).
- **Not a rewrite of the suite.** The suite runs on it unchanged (round 2).
- **Not built on prior art.** Prior art in this area is neither researched nor trusted (round 1).

## Open

1. Whether the four tests under "What would make it worth building" are the right ones.
2. What the first proof is: a box that runs one test plan from a commit, unattended, and reports, is the smallest thing that exercises decisions 2, 3, 5 and 7 together (recommended).
3. Whether "EmbArchOS" names the whole OS or only the bench box's image.
