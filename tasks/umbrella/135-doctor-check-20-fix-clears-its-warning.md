# 135 — Doctor's check 20 names a fix that clears its own warning

**State:** claimed by agent/umbrella/135-doctor-check-20-fix-clears-its-warning, 2026-12-03 13:47
**Source:** Linear EMB-667; `embarch-umbrella` decisions 72 (`decisions/install-core-platforms.md`) and 75 (`decisions/container-statement.md`).
**Issue:** EMB-667
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

`embarch doctor` check 20 warns `grant-without-statement` when the start-and-stop grant is installed and Core holds no container statement, and its fix line says to re-run `embarch install-core` without `--agent-in-container`, elevated. Decision 72 keeps the grant across a second install with or without the flag, so a person who follows the fix runs `doctor` again and gets the same warning.

When this is done, the warning's fix line names a step that, followed, makes the next `doctor` run pass: stating the container (`embarch-api person statement --container yes`, from the person's own terminal) where every agent runs in one, and a way to remove the grant where they do not. If no command removes the grant today, decide whether `install-core` gains one or the fix line says exactly what to do by hand, and record the choice in a decision.

## Why now

A doctor check whose fix does not clear it teaches the person to ignore the check. Found by the reviewer of `umbrella/134`, the unit that added check 20.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01). Clap `///` help text on a new subcommand or flag is the file's convention and is allowed.
- Decision files over their size limit: `install-core-platforms` (72, 117 B over), `agent-container` (62, 61 B over), `agent-runtime` (67, 420 B over). Do not grow any of them: amend 72 by a pointer from a new decision or from 75 in `decisions/container-statement.md`, which has room.
- `embarch-umbrella/open.md` is in reserve (4,627 of 5,120 B, 493 B left) and its compaction, `tasks/umbrella/127`, is parked on `In flux: yes`. Do not grow `open.md`. If a debt line there is unavoidable, compact `open.md` in this unit so it ends at or under 3,919 B, keeping every item `tasks/umbrella/127`'s `Must not delete:` names, and leave 127 as it is.

## Done when

- [ ] Check 20's warning names a fix that, followed, makes the next `doctor` run pass, with a test that the fix text names the step that clears it (and, if a removal command is added, a test that it clears the grant the check reads).
- [ ] Decision 75's fix wording matches the code, and any new removal path has its own decision.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.
