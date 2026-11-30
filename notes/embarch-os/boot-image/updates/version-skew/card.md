# boot-image/updates/version-skew: What does the box do when its suite version differs from the workstation's?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/updates/version-skew` |
| State | kept-open |
| Depends on | `network/crosses`, `boot-image/layers`, `boot-image/identity`, `boot-image/updates/trigger` |
| Unblocks | — |
| Recommended | F |
| Needed by | after the first proof |

What a hand-off from the engineer's agent does when the two roles run different suite or OS versions. Nothing crosses the pipeline as a request: two signed logs, each side appending its own typed objects ([network/crosses](../../../network/crosses/card.md)). So the skew that matters is not the wire but what the work assumed: the `embarch-api` tools, the plan format, the toolchain. The leaf: [README.md](README.md); the Open item it answers: [03-updates.md](../../03-updates.md#open) item 6.

## In plain words

What happens when the box runs a different EmbArch version from your main PC?

- **A, nothing:** each side refuses a message it does not understand.
- **B, a warning:** the box says its version, your PC warns, and work goes on.
- **D, recorded:** each task says which versions it was written for; the box records both in the result and refuses only what it cannot read.
- **F, run it in the matching version:** the box runs the task in an agent machine at the version it was written for, when it has one.

## The options

The leaf's A, B and D keep their letters; F is the innovative brief's. Left off: the leaf's **C, refuse the hand-off until the versions match** (innovation 1, buildability 4): against the suite's own rule that version skew is a warning (umbrella decision 24); **E, converge** (2, 2): the box proposes the matching update, which needs [trigger](../trigger/card.md)'s whole proposal pipeline, and which F keeps as its fallback.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Nothing, by design** | The two sides exchange typed objects, and each refuses a type it does not know; the task file carries a schema number | Under `network/crosses` E the box runs only object types it knows, signed by keys it paired; skew becomes a per-type question | Says nothing when the types match and the behaviour behind them differs | 3 | 4 |
| **B. Warn and go on** | The task route answers with the box's suite version and image identity; the workstation's client warns, as `embarch doctor` does | What the suite does today, on purpose while it iterates fast | A warning nobody acts on; the result may rest on a version the work was not written for | 1 | 4 |
| **D. The task names its version** | A hand-off names the suite and OS versions it was written against; the box runs it on whatever it runs, records both in the result and says so; a version mismatch acts as B, a schema mismatch as A, refused with the schema the box knows | The suite's own rule carried over: version skew between Core and `embarch-api` is a warning (decision 24), a schema mismatch a refusal (decision 33) ([schema-skew decisions](../../../../../embarch-umbrella/decisions/schema-skew.md)); two fields each way | The box still runs the work on its own version | 3 | 4 |
| **F. Each hand-off runs in the world it was written for** | As D, and the box runs the hand-off in a guest branch at the named version, if it has one or can build it and the host's Core accepts that guest's `embarch-api`; otherwise it answers with the versions it can offer and, when the difference matters, proposes converging (E). Every result says which versions ran on each side | The engineer's agent never has to know what the box runs; the box meets each task where it was written, within what its Core accepts; keeps both suite rules | Several guest versions on the drive; the workstation side stamps its versions into each hand-off (inference: `embarch-api` knows its own); the same branch mechanism as [trigger](../trigger/card.md) F | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 2**, the rating of `trigger` F, whose guest-per-task mechanism it shares. The briefs agree that a hand-off names its versions and that a schema mismatch is refused; they differ on whether a version mismatch is met by warning or by choosing the guest.

## The innovative case

A typed object already refuses what it does not know; F goes further and makes the work's assumption satisfiable, with the same branch mechanism as `trigger` F. The one hard limit is real and already in the suite: a version difference between Core and `embarch-api` is a warning, and a schema difference is a failure. F keeps both rules: a version difference is met by choosing the guest, a schema difference is refused and said. No bench computer runs each job on the software version it was written against.

## The buildable case

D, acting as B on a version mismatch and as A on a schema mismatch, is the suite's own rule carried over. A task names the suite and OS versions it was written against; the box runs it, records both in the result, says so in its answer, and refuses a task file whose schema it does not know. Nothing new crosses the pipeline beyond two fields each way. Converging needs `trigger`'s whole pipeline, slots, CI images and a smoke plan, plus a rule for which side moves.

## Recommendation

**F** (recommended), **reached through D**: the first box records both sides' versions in every result, warns on a version mismatch and refuses a schema mismatch; it runs a hand-off in a guest at the named version once guests are branches and the box holds more than one. It is the most innovative option the buildable case cannot sink: D is F when no branch fits, and the buildable case's cost is `trigger`'s pipeline, which F shares rather than adds. **What choosing it costs:** several guest versions held on the drive; versions stamped into every hand-off; a schema check of each guest's `embarch-api` against the host's Core; and a proposal to converge when no branch fits and the difference matters.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **When a version difference "matters"** enough to propose converging rather than warn. No rule yet.
2. **Which side moves** when the two converge: the box, by a signed update, or the workstation, by installing a named release.
