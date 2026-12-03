# 248 — `open.md` drops the step targets Core now records

**State:** claimed by agent/api/248-open-drops-the-step-targets-core-now-records, 2026-12-03 16:16
**Source:** `embarch-api/open.md`, first bullet: "`report-data.json`'s recompute is a second copy of Core's builder that can drift ([decision 124]), as is a Test run's ([146]), whose step targets Core must record." Decision 149 (`decisions/verify-test-run.md`): "Since core 155 an `Exchange` row of `events.json` carries `signal` and `target` ... `judge_steps` in `src/verify_test.rs` follows Core's: a row's `target` first".
**Scope:** api
**Hardware:** none
**Owner:** no

## What

Core records each Exchange step's target since `embarch-core` decision 155, and `verify` judges a row under it since decision 149, so "whose step targets Core must record" is stale. Rewrite that clause in place to what is still open: a row without `target` (an older Core) is read both ways, and a real Core's row has not met check 3 (149's **Not run**). Check `src/verify_test.rs` before you write it. Leave the rest of the bullet as it is.

**Headroom (dispatch note):** no `api` file is in reserve; `decisions/verify-test-run.md` is within 94 B of its limit, so do not edit decision 149 or 146 here. If an edit puts a file in reserve, file `tasks/api/<NNN>-compact-api.md` in the same commit.

## Done when

- [ ] `open.md`'s first bullet no longer says Core must record step targets, and cites decision 149 for what is still open.
- [ ] Gate green; `changelog.d/` fragment dropped.
