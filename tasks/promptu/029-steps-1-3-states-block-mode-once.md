# 029 — `open/steps-1-3.md` states block mode once, and `open.md` indexes what it holds

**State:** claimed by agent/promptu/029-steps-1-3-states-block-mode-once, 2026-12-03 18:41
**Source:** `embarch-promptu/open/steps-1-3.md` carries two block-mode bullets: "**Block mode is not on yet.** Step 1 is installed in warn mode (2026-10-29) after three review rounds, all findings fixed. The owner's call when to switch it to block." and "**Block mode is off** until the owner turns it on after relabelling (decision 6). Three projects were not in the relabelling; their files carry 41 errors between them [measured 2026-10-29 on copies], which warn mode reports as each file is next written." `embarch-promptu/open.md` indexes that file as "(block mode, forks F5–F10, relabelling, shell writes, review rounds, install waits, the rewrite model)"; since `promptu/028` the file holds no install wait, and the index omits "Where a memory is used is untested on real transcripts" and step 3 not having run.
**Scope:** promptu
**Hardware:** none
**Owner:** no

## What

Merge the two block-mode bullets into one that keeps every fact in both: warn mode since 2026-10-29, the three review rounds, relabelling first (decision 6), the three projects and their 41 errors with the measurement tag, and that switching is the owner's call. Then make `open.md`'s index bullet name what `open/steps-1-3.md` now holds, or use wording that does not enumerate it. Leave the other items and `open/unmeasured.md` alone.

Doc size: nothing in `embarch-promptu/` is in reserve (`open.md` 2,121 B, `open/steps-1-3.md` 2,451 B). Decisions are not touched by this task.

## Done when

- [ ] `open/steps-1-3.md` has one block-mode bullet and every fact from both survives.
- [ ] `open.md`'s index bullet agrees with the file.
- [ ] Gate green; `changelog.d/` fragment dropped.
