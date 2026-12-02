# bench-box: its role

**Status:** draft, 2026-12-01.

What the bench box is for, what it does without being asked, and what it never does. The box is one of EmbArchOS's two roles; the other is the [workstation](../workstation/01-role.md). The two run the same OS ([11-idea-one-os-two-roles.md](../11-idea-one-os-two-roles.md)).

## Decided

- **The box runs tests and owns the bench, and it may also host the engineer's development**, worked alone through a desktop on its host ([round 10](../01-interview.md#round-10-working-at-the-box-alone)) (owner, [round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines), revising [round 4](../01-interview.md#round-4-the-fork)'s box that did not). **The engineer then works inside the agent's virtual machine**, as in WSL today, and the host stays sealed ([permissions/root](../permissions/root/card.md)).
- **It builds firmware itself, from a commit**, so every result traces back to source ([round 4](../01-interview.md#round-4-the-fork), [16-idea-builds-from-a-commit.md](../16-idea-builds-from-a-commit.md)).
- **It has its own LLM agent**, reasoning on a cloud model. The agent takes tasks, runs tests, sorts failures and reports; the engineer's agent hands it work agent-to-agent ([round 4](../01-interview.md#round-4-the-fork), [17-idea-agent-to-agent.md](../17-idea-agent-to-agent.md)).
- **When the internet drops, planned tests keep running and reasoning waits** ([round 5](../01-interview.md#round-5-the-box-on-its-own), [13-idea-plans-run-reasoning-waits.md](../13-idea-plans-run-reasoning-waits.md)).
- **The box is disposable**: its agent is root and the box rolls back to a snapshot; only acts with consequences ask ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **Its own pins are wired to the DUT** ([round 5](../01-interview.md#round-5-the-box-on-its-own), [03-instrument-pins.md](03-instrument-pins.md)).
- **The existing suite runs on it unchanged**: Core, the API and the rest install as they would on any host ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **It is the owner's bench first**, one engineer, one Core, one machine ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience), [goals](../../goals/00-goals.md#built-for)).
- **A twin as the control**: after the first proof, two units of one design per box, one live at a time, so a failure on both points at the firmware and on one at that unit (owner, 2026-11-29, [bench-box/role/duts-per-box](role/duts-per-box/card.md)).
- **Delegated capabilities**: the engineer's key is the only root, every other submitter holds a capability it signed; the first box accepts one signed task object from the engineer or the engineer's agent (owner, 2026-11-29, [bench-box/role/submitters](role/submitters/card.md)).
- **The box may start work on its own within a budget the person signs**, announcing each task before it runs; the first box builds each new commit and proposes every bench act (owner, 2026-11-29, [bench-box/role/self-start](role/self-start/card.md)).
- **A result is sorted on three axes**: Core's own outcome plus did not build and did not flash, novelty by lesson, and attribution confirmed only by a check (owner, 2026-11-29, [bench-box/role/sorting/classes](role/sorting/classes/card.md)).
- **A hand-off carries the project's `embarch/` folder as a tree by hash beside the commit**; the first box keeps its own config per project, passed with `--config` (owner, 2026-11-29, [bench-box/role/project-knowledge](role/project-knowledge/card.md)).
- **The model writes the rules that replace it**: each failure it sorts leaves a recogniser, and code sorts that failure from then on; the first box sorts the verdict and a bench fault with no model (owner, 2026-11-29, [bench-box/role/sorting/without-model](role/sorting/without-model/card.md)).
- **Kept open until the first proof has run**: Does the box's agent ever edit firmware source on a task it was handed (owner, 2026-11-29, [bench-box/role/source-edits](role/source-edits/card.md)).

## What the box does

**Recommended**, assembled from the decisions above:

1. **Receives work**: a commit and what to run against it, from the engineer or the engineer's agent.
2. **Builds** the firmware at that commit with toolchains it holds.
3. **Flashes and runs** through Core, which owns the probes and serial ports ([embarch-core/spec.md](../../../embarch-core/spec.md) §1).
4. **Drives and reads the DUT's lines** with its own pins.
5. **Sorts what happened**: a pass, a known failure, a new failure, a bench fault. This step needs the model; the rest does not.
6. **Reports** through the remote pipeline and keeps the record.

## What the box never does

**Recommended**:

- **Hosts the engineer's editing.** The source on the box is a checkout at a commit, not a working tree someone types into.
- **Pushes, sends or publishes without asking.** These are consequences ([permissions/01-consequences.md](../permissions/01-consequences.md)).
- **Serves a general shell to the network.** Reaching the box is the pipeline's job, and what crosses it is still open ([network/03-what-crosses.md](../network/03-what-crosses.md)).

## Ideas

- **The box keeps testing while the engineer is away**: nightly runs of the last commit on the main branch, with a short report waiting in the morning (recommended).
- **A failing test triggers a bisect on the box**: the agent builds earlier commits until it finds the first failing one, all without the engineer (recommended; it needs builds on the box, which are decided).
- **The box tells a bench fault from a firmware fault** before reporting: a probe that does not answer, a loose wire read through its own pins (inference: depends on what the pins can sense).
- **One box per bench**, with the box's name being the bench's name (recommended; matches the owner's bench first).

## Open

1. Carded → [bench-box/role/submitters](role/submitters/card.md): Whether the box takes work only from the engineer's agent, or also directly from the engineer.
2. Carded → [bench-box/role/self-start](role/self-start/card.md): Whether it may start work on its own (a nightly run, a bisect), or only on a request.
3. Carded → [bench-box/role/sorting/classes](role/sorting/classes/card.md), [bench-box/role/sorting/without-model](role/sorting/without-model/card.md): What "sorting a failure" means concretely, and what it may conclude without the model.
4. Carded → [bench-box/role/source-edits](role/source-edits/card.md): Whether the box ever edits source, for example to try a one-line fix during a bisect.
5. Carded → [bench-box/role/duts-per-box](role/duts-per-box/card.md): How many DUTs one box serves: one, or several on the same bench.
6. Carded → [bench-box/role/project-knowledge](role/project-knowledge/card.md): Whether the box needs to know the engineer's project layout (EmbArch's `embarch/embarch.toml`), or only a commit and a test plan.
