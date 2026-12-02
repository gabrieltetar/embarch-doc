# bench-box/first-proof/scope: Is the first proof the seven-step run, or does a smaller proof come first?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `bench-box/first-proof/scope` |
| State | decided |
| Depends on | `processes/unit`, `kernel/base`, `network/crosses`, `drivers/pins` |
| Unblocks | `bench-box/pins/first-set`, `bench-box/first-proof/dut-and-plan`, `bench-box/first-proof/plan-format`, `bench-box/first-proof/rollback-step`, `bench-box/first-proof/report` |
| Recommended | F |

What the first bench box has to show before EmbArchOS is worth more work. The note proposes seven steps, one per decision, so a failed step names the decision to revisit; open is whether that run comes first, comes in pieces, or gives way to a proof that also shows the goal's first test. The leaf: [README.md](README.md); the Open item it answers: [04-minimum-box.md](../../04-minimum-box.md#open) item 1, the same question as [00-goal.md](../../../00-goal.md#open) item 2.

**Why it depends on nothing in this pass**: it frames the other four first-proof cards and the first pin set. The innovative brief has it leaning on `plan-format` (a bisect kind) and `pins/first-set` (the reset line); the judge reverses those edges, because what the proof must do decides what the plan and the pins carry, not the other way round.

## The options

The leaf's A and B keep their letters. Its C (a ladder), D (a hand-off from the main PC) and E (the reset through the probe until the pin chip exists) are folded into G, which composes them. F is the innovative brief's new option; G is the buildable brief's, which that brief calls F, relettered so the two new options do not share a letter.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. The seven steps as written** | Hand over, build, flash and run, pin reset, network cut, sort and report, rollback: one commit, one run | Each step maps to one decision, so a red step names what to revisit | Needs everything at once: the pin chip's board and firmware, the task route, signer and runner, the tunnel, a snapshot; about 4–6 weeks before the first green step (buildable brief, inference), and a failure anywhere stops the whole proof. One run says nothing about "keeps testing while the engineer is away" | 3 | 3 |
| **B. A smaller proof first** | The box builds and flashes from a commit, nothing else | A stock host and guest and the unchanged suite; tests the path every later step rests on, a build in the guest flashed through Core on the host, which is untried on a virtual machine ([kernel/family](../../../kernel/family/card.md) Open item 4) | What a CI runner with a probe already does; exercises none of round 5's decisions | 1 | 4 |
| **F. The overnight hunt** | The engineer's agent on the T14 hands the T480 one task: between good commit G and bad commit B, find the first commit where this study fails. The box bisects as a plan with no model (build, flash through Core, reset through its own pin, run the study), the model link is cut for most of the night, the guest is broken once mid-hunt and rolls back ([rollback-step](../rollback-step/card.md)), and in the morning the agent sorts and reports. **The regression is planted by the owner at a known commit** | Every step of A is still in it, and it adds the goal's first test: work done while nobody watches, every candidate traced to its commit. The planted commit makes the answer right or wrong. `git bisect run` picks each next commit from a script's exit code and skips an untestable one on code 125, so the runner wraps an existing tool ([git-bisect](https://git-scm.com/docs/git-bisect/2.6.7)). Gives time per step and tokens per useful act on a real unit of work | About log₂ N + 1 builds and flashes, five for sixteen commits; a Test needs the person's go per run ([Core test-run routes](../../../../../embarch-core/interfaces/test-runs.md)), so the hunt runs host studies with no prompt; a lease idles out after 30 minutes with no hardware call, so the runner takes it per run; a flaky test makes a bisect lie, which a planted, deterministic regression avoids | 4 | 3 |
| **G. A ladder whose second rung is A, handed from the main PC, reset through the probe until the pin chip lands** | Rung 1 is B on the T14 ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)). Rung 2 is the seven steps on the T480, step 1 sent from the main PC and step 4 through Core's probe reset; when the board lands, the pin reset replaces it as one `Instrument` step, and the record says which reset ran | Each substitution removes a different blocker: the ladder the stack's unknowns, the probe reset the board, and the main-PC hand-off costs one call to the signing CLI while giving [processes/unit](../../../processes/unit/card.md) the trial it was kept open for. Rung 1 needs no new code (3–5 days, inference) | Proves the seven mechanisms work one at a time, not that they add up to unattended work; one commit, one run | 3 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F and the innovative brief did not rate G; the judge does.** F's buildability is 3: everything A needs, plus a bisect loop in the runner and a small planted firmware history ([dut-and-plan](../dut-and-plan/card.md)); nothing in it is unproven, but it is new code in the box layer and on the chip. G's innovation is 3: A's arrangement, staged. The briefs differ on the leaf's E, which G contains: the innovative brief rates it 2, as A without the one step that makes the box more than a computer until the board arrives, and the buildable brief rates it 4 for taking the board off the critical path.

## The innovative case

A proves that seven mechanisms each work; F proves they add up to the goal's first test, "an agent at the bench that keeps testing while the engineer is away, with every result traced to a commit" ([00-goal.md](../../../00-goal.md#what-would-make-it-worth-building)). A bisect is one hand-off over many commits, and choosing the next commit needs no model, so it is the plainest case of "plans run, reasoning waits" there is: a network cut of hours rather than seconds, a rollback in the middle of real work, and a result that can be graded because the regression was planted. The ladder still fits underneath: round 8's first test on the T14 is the shakedown, and F runs on the T480.

## The buildable case

The proof is worth running because each step maps to one decision, so the box should run steps as early as possible and add the rest one at a time. Rung 1 needs no new code, only a stock host, a stock guest and the unchanged suite, and it tests the one path every later step rests on. Rung 2 runs all seven steps without waiting for the pin chip, since Core already resets through the probe, and sending step 1 from the main PC is the trial `processes/unit` waits on. A as one proof is 4–6 weeks of serial work before anything is green, and a failure anywhere stops it rather than one rung of it.

## Recommendation

**F** (recommended), **reached through G's ladder**: rung 1 is B on the T14; rung 2 is the hunt on the T480, handed from the main PC, with the reset through the probe until the pin chip lands and through the chip after. It is the most innovative option the buildable case cannot sink: that case's objection is A's serial path and single point of failure, and the ladder removes both, while F's extra cost over G, a bisect loop around `git bisect run` and a planted history of about sixteen commits, is days rather than weeks (inference). **What choosing it costs:** about log₂ N + 1 builds and flashes per hunt, with build time on the T480 unmeasured; a proof firmware and its planted history to write; every bench run a host study with no prompt until Core can take one grant over several runs; a lease taken per run; and a proof that says less about the owner's real projects than one run on a real DUT would.

## Decision

Owner, 2026-11-29: **F, reached through G's ladder.** Rung 1 builds and flashes from a commit on the main PC. Rung 2 is the overnight hunt on the T480, handed from the main PC: find the first commit between a good and a bad one where a study fails, bisected as a plan with no model, the model link cut for most of the night, the guest broken once and rolled back, and the agent sorting and reporting in the morning. The owner plants the regression at a known commit. The reset runs through the probe until the pin chip lands.

Owner, 2026-12-02 ([round 12](../../../01-interview.md#round-12-the-proposal-accepted-then-its-open-items)): **rung 1, a build and flash on the main PC in a virtual machine under Windows, is dropped**: the T480 covers it, and the DK milestone proves the flash there.

Owner, 2026-12-02 ([round 12](../../../01-interview.md#round-12-the-proposal-accepted-then-its-open-items)): **no planted regression**: the hunt goes after a real regression in real firmware ([dut-and-plan](../dut-and-plan/card.md)).

## Open

1. **Whether Core can take one grant over several runs**, so a hunt may run Tests rather than host studies with no prompt ([permissions/01-consequences.md](../../../permissions/01-consequences.md#open) item 5, [permissions/root](../../../permissions/root/card.md) Open item 6).
2. **Answered by the owner above: rung 1 is dropped.** It asked what the first test on the T14 means physically (round 8): a second boot, a virtual machine under the main PC's own OS, or a live USB. Linux twice inside a virtual machine would need nested virtualisation and USB passed to the inner host (buildable brief, inference).
3. **A flash from the guest through the host's Core**, untried with a board attached. The path itself is tried on the T480: a guest reaches Core through QEMU's user networking and builds through the API ([t480-measured](../../t480-measured.md#core-from-a-guest), [kernel/family](../../../kernel/family/card.md) Open item 4).
4. **Whether [00-goal.md](../../../00-goal.md#open) item 2 links this card**: it asks the same question, and the judge left it to the owner's session, as it did every Open item outside this folder.
