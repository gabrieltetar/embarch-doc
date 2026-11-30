# bench-box/role/source-edits: Does the box's agent ever edit firmware source on a task it was handed?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/role/source-edits` |
| State | kept-open |
| Depends on | `bench-box/role/self-start`, `bench-box/first-proof/plan-format`, `kernel/base`, `network/crosses` |
| Unblocks | — |
| Recommended | E |
| Needed by | after the first proof |

Whether the box's agent may change firmware source on a task it was handed, for example to try a one-line fix during a bisect. The box builds from a commit so every result traces to source (round 4); since round 8 the engineer may develop inside the box's guest, so the engineer's own edits are allowed and this card is about the agent's; pushing is a consequence that asks (round 3); and what the agent changes in its guest's OS definition is kept as a diff it can propose ([kernel/base](../../../kernel/base/card.md)). `embarch-api` never runs a tree-mutating `git` subcommand and builds the tree as it stands ([embarch-api spec](../../../../../embarch-api/spec.md)). The leaf: [README.md](README.md); the Open item it answers: [01-role.md](../../01-role.md#open) item 4.

## In plain words

May the box's agent change firmware code itself while it works on a task?

- **A, never:** the box builds exactly the code it was handed.
- **C, on scratch copies:** it may try changes on throwaway commits that never leave the box unasked.
- **D, scratch and propose:** as C, and a change that passes is offered to you.
- **E, narrow it down, then propose:** after finding the commit that broke things, the box undoes pieces of it to find the smallest piece at fault; the agent writes a fix, the box tests it, and a fix that passes is offered to you.

## The options

The leaf's A, C and D keep their letters; E is the innovative brief's. The leaf's **B, only to localise** (innovation 2, buildability 4), is left off as C's mechanism under a narrower policy: logging or instrumentation on a throwaway commit, never a fix.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Never** | The box builds the handed commit as it is; the runner refuses to build a tree whose `git status` is not clean and records the commit it built (inference: a few lines) | Every result names a commit the workstation already has, so nothing has to travel back; since the agent is root of its guest, "never" is made checkable rather than enforced | A bisect stops at a commit that may change hundreds of lines, and reasoning starts there | 1 | 5 |
| **C. Fixes on a throwaway commit the box makes** | Every result names that commit and its parent; nothing leaves the box unasked | An agent trying fixes at the bench, traced; "uncommitted work becomes a throwaway commit, so 'a commit, always' holds" ([16-idea](../../../16-idea-builds-from-a-commit.md#how-it-could-work)) | A passing fix stays on the box | 3 | 4 |
| **D. C, and a passing fix is offered as a proposed commit** | A consequence that asks, as the guest's diff is under `kernel/base` | A reviewed exit for a fix | The commit has to reach the workstation, as a git bundle in a replicated log ([network/crosses](../../../network/crosses/card.md) E), which the first box does not run; a review step for the person | 3 | 3 |
| **E. Hunk bisect, then a proven proposal** | After a commit bisect names the first bad commit, **the box reverts subsets of that commit's hunks on throwaway commits, a plan with no model**, until it finds the smallest set whose revert restores a pass. The model then reads those lines and writes a candidate fix on a throwaway commit; the box tests it on the commit and on the twin ([duts-per-box](../duts-per-box/card.md)); a fix that passes is offered as a proposed commit (D). Every result names its throwaway commit and its parent | The engineer wakes to "these three lines in commit k moved the done edge; this patch restores it, tested on two units", not to a red test; the hunk step narrows a regression from a commit to lines mechanically, the "plans run, reasoning waits" shape one level down; it never changes what a result says about the handed commit | A subset of hunks often does not build, since hunks depend on each other: those are skipped (git's skip code), and the search can end at "these hunks together" (inference); a subset search can be quadratic in the number of hunks at worst (inference), bounded by the budget; a flaky test confounds it, so a `repeat` comes first; a fix can mask the fault instead of fixing it | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate E, and the judge does.** E is 2: it needs a commit bisect ([plan-format](../../first-proof/plan-format/card.md) E's `bisect` kind), a hunk-subset search nobody has built for this, a reasoning step that writes the fix, the twin, and commits that travel back; each part is known, the whole is unproven. The briefs agree that C and D are the same mechanism with different exits; they rate C and D 3 for innovation and 4 and 3 for buildability without dispute.

## The innovative case

A commit bisect stops at a commit that may change hundreds of lines, and every edit the leaf imagines is the agent's judgement. Reverting hunks is mechanical and needs no model, so the box can narrow a regression from a commit to lines before reasoning starts, and the model then reasons over three lines rather than a diff. Edits on throwaway commits keep "a commit, always", the agent edits only inside its own disposable guest, and only the proposal leaves it, which asks. It is the firmware twin of [kernel/base](../../../kernel/base/card.md) F's rule that the agent's change to its guest is proposed as a commit.

## The buildable case

Under A every result names a commit the workstation already has, so "every result traces back to source" holds with no path for commits to travel back. Since the agent is root of its guest, "never" is not enforced by permissions; the runner makes it checkable by refusing a dirty tree and recording the commit it built. C and D are better for a bisect, but a bisect is itself a bench run the box cannot start on its own yet ([self-start](../self-start/card.md)), so they buy nothing until it can; D also needs commits to travel back, which the first box's task route does not carry.

## Recommendation

**E** (recommended), **reached through A**: the first box never edits, and its clean-tree refusal stays for good, because every edit E makes is a committed throwaway commit, never a dirty tree; the hunk bisect arrives with plan-format's `bisect` kind and self-start's budget, and the proposal with replication. It is the most innovative option the buildable case cannot sink: that case argues when, not whether, since C and D buy nothing until a bisect can start, and its own rule is compatible with E. **What choosing it costs:** a hunk-subset search and its runs, bounded by a budget; the twin for a test on two units; replication, or a bundle on the route, before a proposal can reach the workstation; the person's review of every proposed commit; and a box whose experiments the report must keep visibly apart from results on the handed commit.

## Decision

Owner, 2026-11-29: **Kept open until the first proof has run.** The owner, on this and eight other cards: "Seems a little early to think about this." It returns to the queue, in plain words, once the first proof has run.

## Open

1. **Whether the agent's workspace survives a rollback** (the boot-image pass's `boot-image/snapshots/workspace` leaf, not yet carded): a hunk bisect's throwaway commits live there.
2. **How a proposed commit reaches the workstation** before replication runs: a bundle carried over the task route, or nothing until then.
3. **The same question is open in** [apps/02-builds.md](../../../apps/02-builds.md#open) item 7 and [16-idea](../../../16-idea-builds-from-a-commit.md#open) item 2. Whether those link this card is left to the owner's session.
