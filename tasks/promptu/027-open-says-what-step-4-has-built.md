# 027 — `open.md` says what step 4 has built

**State:** done — open.md now matches main: decision 30 bullet deleted, step 4 bullet says what is built
**Source:** `embarch-promptu/open.md` — "**The weekly sheet without the Desk** (decision 30) is decided, not built: build step 4."; `embarch-promptu/decisions/learning.md` decision 30 — "`week mark` and `week apply` built (EMB-279, 2026-11-23) … a plugin skill, typed `/embarch-promptu:review` … built, promptu/023".
**Scope:** promptu
**Hardware:** none
**Owner:** no

## What

`open.md` says decision 30's weekly sheet is not built while decision 30 says its pieces are: `sheet.md` as a view of `sheet.json`, `week mark`, `week apply` and the `review` plugin skill (`src/weekread.rs`, `src/weekapply.rs`, `plugin/skills/review/` in the `embarch-promptu` repo). Read the code, then make `open.md` agree with it: delete the decision 30 bullet if nothing of it is unbuilt, or say what is left. Read the "Step 4 is half-built" bullet the same way against the repo's `git log` since EMB-279 (`promptu/020`'s replay and `promptu/021`'s five numbers landed after it was written) and make it say what is built and on what data, keeping every **Unmeasured** item that is still unmeasured.

## Why now

Found by a refill sweep on 2026-12-03: an open list that names built work as unbuilt sends the next reader to build it again.

## Done when

- [x] Every `open.md` bullet about step 4 and decision 30 matches the `embarch-promptu` repo's `main`; nothing still unmeasured is dropped.
- [x] Doc-only: no change to the `embarch-promptu` repo. If the code disagrees with a decision rather than with `open.md`, say so in this file and leave the decision alone.
- [x] Gate green; `changelog.d/` fragment dropped.
