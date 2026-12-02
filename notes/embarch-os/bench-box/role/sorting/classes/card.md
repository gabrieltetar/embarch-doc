# bench-box/role/sorting/classes: When the box sorts what happened on a run, which classes may a result land in?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `bench-box/role/sorting/classes` |
| State | decided |
| Depends on | `filesystem/memory`, `bench-box/first-proof/plan-format` |
| Unblocks | `bench-box/role/sorting/without-model`, `bench-box/first-proof/report` |
| Recommended | F |

The vocabulary a sorted result is written in. HIL's verdicts are six and decided by code, never by the agent ([hil/03-test.md](../../../../../hil/03-test.md#the-verdict)); lessons that test themselves are decided ([filesystem/memory](../../../../filesystem/memory/card.md)); the note's sort is "a pass, a known failure, a new failure, a bench fault". **A host study, which the first proof runs, does not end in six verdicts**: its record carries a run status (`completed` or `step_failed`) and step counts ([Core publish routes](../../../../../../embarch-core/interfaces/publish.md)), and a commit that does not build has no Core record at all. The leaf: [README.md](README.md); the Open item it answers: [01-role.md](../../../01-role.md#open) item 3, its first half; the second half is [without-model](../without-model/card.md).

**Why it does not depend on `pins/first-set` or `role/duts-per-box`**, as the innovative brief has it: those supply checks that confirm an attribution, but the classes are decided before any check exists; a class with no check yet reads "suspected".

## The options

The leaf's A and C keep their letters; F is the innovative brief's and G the buildable brief's, which that brief also calls F, relettered here. The leaf's **B, HIL's six verdicts as they are** (innovation 1, buildability 5 for a Test run), is folded into G, which corrects it for host studies; its **D, classes before a run** (innovation 3, buildability 3), is in both F and G; its **E, a flaky class** (innovation 3, buildability 3), is one of F's attributions.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. The note's four** | Pass, known failure, new failure, bench fault | What the note asked for; plain words | Mixes what happened with why; "known" needs a memory of earlier failures; "bench fault" overlaps HIL's error, which already means the setup could not judge the DUT | 2 | 3 |
| **C. HIL's six, plus known or new** | A second axis on every fail and error, against the box's lessons | A memory-backed axis no bench computer keeps | A matcher and lessons with checks, neither built; the six do not exist for a host study | 3 | 3 |
| **F. Three axes, each claim carrying its check** | **The verdict stays decided by code.** Beside it a **novelty** axis (known or new, by a lesson's match) and an **attribution** axis: the commit, the unit, the bench, the box, or unknown. An attribution reads **confirmed** only when a check ran that confirms it (a pass on the parent commit, a fail on the twin, the chip's read-back and reference reading, a lesson's check), and **suspected** otherwise. Pre-run outcomes and flakiness (a `repeat` that changed the verdict) are attributions too | The engineer gets "fail, new, the commit, confirmed by a pass on its parent" instead of "fail"; the code-owned verdict is untouched and the agent's part becomes checkable, the rule [filesystem/memory](../../../../filesystem/memory/card.md) D applied to lessons; most checks are plans with no model, so most attributions are reached while the model link is down | The confirming checks need hardware that comes later (the twin, read-back), so "unit" and "bench" can only be suspected at first; each check costs bench time, a parent-commit check a build; the axis vocabularies must stay small or the sort becomes prose again | 4 | 3 |
| **G. Core's own outcome, plus two outcomes before a run** | The six verdicts for a Test run and the run status and step counts for a Study, as Core records them; plus the runner's **did not build** and **did not flash**, with the compiler's or Core's text | A box that builds from a commit meets a commit that does not build on its first night, and that result has no Core record; everything after the flash is Core's word, decided by code; "bench not ready" is already HIL's error for a Test run or Core's refusal text for a Study | Says what happened, never where to look; known or new waits for lessons | 1 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F and the innovative brief did not rate G; the judge does.** F is 3: C's matcher and lessons, plus a vocabulary and confirming checks that each run as a plan. G is 1: Core's own record plus "did not build" and "did not flash" is what a CI runner with a probe reports. The briefs agree that verdicts stay code's; **the buildable brief's fact that a host study has no six verdicts corrects the leaf's B and C and the innovative brief's F**, whose verdict axis has to be Core's outcome as it stands.

## The innovative case

The leaf's options mix what happened, the verdict, with why, known or a bench fault. Splitting them into axes, and requiring each "why" to cite a check, leaves the code-owned verdict untouched and makes the agent's part checkable: an attribution in prose is a belief, the flaw lessons with checks fixed for memory. HIL's charging rule, a failed step on a bench board read as an error and never as a DUT fail, is already a coarse attribution; F carries it past the end of the run. Its first build is the verdict, known or new, and every attribution "suspected".

## The buildable case

A box that builds from a commit meets a commit that does not build on its first night, and that result has no HIL verdict, so the runner's two outcomes are needed before anything else. Everything after the flash is Core's word, decided by code as HIL requires: six verdicts for a Test, a run status for a Study. Known or new arrives as a second axis when the first lesson carries a check, with no change to these classes, and flaky waits for re-runs the box may start on its own.

## Recommendation

**F** (recommended), **with G as its first axis**: the outcome axis is Core's own record as it stands, six verdicts for a Test and a run status for a Study, plus the runner's did not build and did not flash; beside it, novelty and attribution. The first box writes G's outcome, novelty "unknown" until lessons with checks exist, and every attribution "suspected"; an attribution turns "confirmed" as each check arrives, the parent commit in a bisect first, read-back and the twin later. It is the most innovative option the buildable case cannot sink: that case's pick is F's first axis, and the other two axes are labels beside it that never change it. **What choosing it costs:** lessons and a matcher before novelty means anything; bench time and builds for every confirming check; two small vocabularies to design and hold small; and, until the later hardware lands, attributions to the unit and the bench that stay suspected.

## Decision

Owner, 2026-11-29: **F, with G as its first axis.** The verdict stays decided by code: the outcome axis is Core's own record (six verdicts for a Test run, the run status for a Study) plus the runner's did not build and did not flash. Beside it, a novelty axis (known or new, by a lesson's match) and an attribution axis (the commit, the unit, the bench, the box, or unknown), each attribution confirmed only when a check ran and suspected otherwise.

Owner, 2026-12-02 ([round 12](../../../../01-interview.md#round-12-the-proposal-accepted-three-of-its-open-items-answered)): **until the nRF54L15 DK is attached, the runner alone judges each native_sim run, from the proof firmware's check script's exit code**; Core's outcome comes first again once the DK runs a host study.

## Open

1. **What the box does with a commit that does not build** ([apps/02-builds.md](../../../../apps/02-builds.md#open) item 4): only report it, or also skip it in a bisect.
2. **The attribution vocabulary, and the check that confirms each value.**
3. **Flaky as an attribution needs re-runs** the box may start on its own ([self-start](../../self-start/card.md)).
