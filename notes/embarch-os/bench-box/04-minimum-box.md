# bench-box: the smallest box that proves the idea

**Status:** draft, 2026-11-29.

The first bench box worth building: the fewest parts that exercise the decided ideas together and show whether EmbArchOS is worth more work. **This whole note is a recommendation**; the owner has not picked a first proof ([00-goal.md](../00-goal.md#open), item 2).

## Decided

The decisions the smallest box has to exercise, all the owner's:

- **Builds from a commit** ([round 4](../01-interview.md#round-4-the-fork)).
- **Its own agent, on the cloud model** ([round 1](../01-interview.md#round-1-method-scope-layout-model), [round 4](../01-interview.md#round-4-the-fork)).
- **Plans run, reasoning waits** ([round 5](../01-interview.md#round-5-the-box-on-its-own)).
- **Disposable: root, snapshots, consequences ask** ([round 3](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **Its own remote pipeline, LAN first** ([round 3's fork](../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The box is an instrument** ([round 5](../01-interview.md#round-5-the-box-on-its-own)).
- **The first proof is the overnight hunt, laddered**: build and flash on the main PC first, then a bisect of a planted regression on the T480 with no model, a cut link and a rollback mid-hunt (owner, 2026-11-29, [bench-box/first-proof/scope](first-proof/scope/card.md)). Since superseded in part: the main-PC rung is dropped and the regression is a real one, not planted ([embarch-os decisions 53 and 57](../../../embarch-os/decisions.md)).
- **The first proof runs an nRF54L15 DK with a public proof firmware and a planted regression**, its first commit the Zephyr shell sample run as a host study (owner, 2026-11-29, [bench-box/first-proof/dut-and-plan](first-proof/dut-and-plan/card.md)). Since superseded but for the DK: the hunt targets a real regression in real firmware ([embarch-os decision 57](../../../embarch-os/decisions.md)).
- **A plan is a signed task object of a closed kind** (`run`, `bisect`, `repeat`, `check`) with a declared rule table; `run` first, `bisect` next (owner, 2026-11-29, [bench-box/first-proof/plan-format](first-proof/plan-format/card.md)).
- **The first proof breaks the guest mid-hunt and the box recovers on its own**; the first run of it is a cued disk snapshot and restart after the report (owner, 2026-11-29, [bench-box/first-proof/rollback-step](first-proof/rollback-step/card.md)).
- **The first proof's report is a result that can be re-run**: a signed object naming every input, drawn on the task page, with the agent's summary kept apart (owner, 2026-11-29, [bench-box/first-proof/report](first-proof/report/card.md)).

## The proof

**One box runs one test plan against one commit, unattended, and reports.** In order:

1. The engineer, on the LAN, hands the box a commit and a test plan.
2. The box builds the firmware at that commit.
3. It flashes the DUT through Core and runs the plan.
4. It resets the DUT once through its own reset pin.
5. The network to the model is cut mid-run; the plan finishes anyway.
6. The network returns; the agent sorts the result and reports through the pipeline.
7. The agent breaks the box's software on purpose; the box rolls back to its snapshot.

**What it shows**: each step maps to one decision, so a step that fails names the decision to revisit.

## What it leaves out

| Left out | Why it can wait |
|---|---|
| The workstation as an EmbArchOS machine | Any computer on the LAN can hand the box work |
| The internet half of the pipeline | LAN first is decided |
| Agent-to-agent hand-off | The engineer hands work directly in the proof |
| Boot select, input pins, power switching | Reset alone proves the box is an instrument |
| A new kernel | The base is open; the proof uses whatever boots fastest to a test |
| Updates of the OS itself | One image, flashed by hand |
| The dev-bench board | A test plan with no BLE counterpart |

## Ideas

- **Use a DUT the owner already tests today**, so the result can be compared with the same plan run from the current host (recommended).
- **Time each step**: build, flash, run, report. Today's host is the baseline the box must not fall far behind (recommended).
- **Count tokens per useful act** against the same task on today's host, the second test in [00-goal.md](../00-goal.md#what-would-make-it-worth-building) (recommended).

## Open

1. Carded → [bench-box/first-proof/scope](first-proof/scope/card.md): Whether this is the first proof, or a smaller one comes first (the box builds and flashes, nothing else).
2. Carded → [bench-box/first-proof/dut-and-plan](first-proof/dut-and-plan/card.md): Which DUT and which test plan.
3. Carded → [bench-box/first-proof/rollback-step](first-proof/rollback-step/card.md): Whether step 7 (a deliberate break and rollback) belongs in the first proof or a second.
4. Carded → [bench-box/first-proof/plan-format](first-proof/plan-format/card.md): What a test plan is on the box before `processes/` decides the unit of work ([processes/01-unit-of-work.md](../processes/01-unit-of-work.md)).
5. Carded → [bench-box/first-proof/report](first-proof/report/card.md): Whether the proof's report is a file, a message on the pipeline, or both.
