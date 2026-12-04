# 030 — Step 5's plan choices 1, 18, 19 and 21 are withdrawn

**State:** claimed by agent/promptu/030-step-5-plan-choices-1-18-19-21-are-withdrawn, 2026-12-04 16:27
**Source:** EMB-618 — four step 5 forks in Promptu wait on plan choices nobody recorded
**Issue:** EMB-618
**Scope:** promptu
**Hardware:** none
**Owner:** no

## What

`embarch-promptu/docs/forks.md`, under "Step 5: the 💡 linker's kinds", keeps
four placeholder forks, L1, L18, L19 and L21, each saying the plan's choice is
not recorded and is the owner's to state. The owner's call (2026-12-04): those
four plan choices are void, and nothing was built on them. When this is done,
the four forks are replaced by one line saying they were withdrawn on
2026-12-04 and nothing is built on them, and the step 5 bullet in this repo's
`embarch-promptu/open.md` that counts them is gone.

## Why now

The owner answered the question the forks were waiting on; until the docs say
so, the next reader treats four void choices as open work.

## Done when

- [ ] `docs/forks.md` has one line in place of L1, L18, L19 and L21.
- [ ] `embarch-promptu/open.md` no longer carries the step 5 bullet; nothing
      else in `embarch-promptu/` cites L1, L18, L19 or L21 as open.
- [ ] Gate green (`../../embarch-fleet/gate.md`); `changelog.d/` fragment.
