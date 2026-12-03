# 214 — A test restores a swept resumed pair through the later run's id

**State:** done — test restores a swept resumed pair; no defect found
**Source:** `embarch-core/decisions/test-run-restore.md` — decision 168: "A resumed pair restores through the later run's id, since the earlier run's files are subjects of its manifest; no test restores one."; `embarch-core/open.md` — "A swept one is restored with `PUT /test-runs/{later}/restore/{name}` (168), which `embarch-api` sends from the earlier zip; no test restores a pair." and "open is embarch-api sending them (`tasks/api/172`)".
**Scope:** core
**Hardware:** none
**Owner:** no

## What

Decision 168 states that a resumed pair, published as one zip under the later run's id (decision 149), is restored after the retention sweep through the later run's id, and no test shows it. Write one over the real routes, beside 168's existing restore tests in `src/test_publish.rs`: publish a resumed pair, sweep both runs' study directories, restore every file the kept manifest lists through `PUT /test-runs/{later}/restore/{name}` (the earlier run's `resumed/` subjects included), and republish as revision 2 naming revision 1. If a restored earlier-run file lands somewhere `report-data` does not look, or the republish refuses, that is a defect in this repo: fix it in the same unit and amend 168 in place to say what changed. Say in the commit which of the two happened.

Then make the docs say what the test shows: drop "no test restores one" from 168 and add the pair to its **Measured** line; drop "no test restores a pair" from `open.md`. In the same file's republish bullet (decision 120), "open is embarch-api sending them (`tasks/api/172`)" is stale: `embarch-api` decision 126 sends a swept Study's files and its decision 156 a swept Test run's, both measured against a mock Core only; say that and keep the rest of the bullet.

`embarch-core/decisions/test-run-publish.md` and `test-run-restore.md` are near their caps; check `scripts/check-doc-size.py --pressure` before adding a word, and amend 168 by replacing its sentence, not by appending.

## Why now

Found by a refill sweep on 2026-12-03: a stated restore path with no test is the one `embarch-api` decision 156 relies on for every swept resumed pair, and a real retention sweep has never run.

## Done when

- [x] A test in `src/test_publish.rs` restores a swept resumed pair through the later run's id and republishes it as revision 2; it passes.
- [x] Decision 168 and `open.md` no longer say no test restores a pair, and `open.md`'s republish bullet names `embarch-api` decisions 126 and 156 instead of `tasks/api/172`.
- [x] Gate green, the native Windows build named as not run; `changelog.d/` fragment dropped.

## What shipped

`a_swept_resumed_pair_is_restored_through_the_later_runs_id_and_republished_as_revision_two` in `src/test_publish.rs`: publishes a resumed pair, sweeps all three study directories plus both runs' result and record, restores every kept file (the `resumed/run-a/` ones included) through `PUT /test-runs/run-b/restore/{name}`, and republishes as revision 2 naming revision 1. It passed first time: no defect, no code change. Decision 168 and `open.md` updated (the republish bullet now names `embarch-api` decisions 126 and 156, mock Core only).

Not run: the native Windows build; a real retention sweep.
