# 251 — `open.md` drops or corrects three items whose answer already exists

**State:** done — open.md: preflight bullet deleted (doctor check 7), serial_log bullet cites capture decision 88, dead task pointer replaced
**Source:** `embarch-api/open.md`, three bullets that read as open but are answered elsewhere in the suite. (1) "**PATH/toolchain preflight** — a build failure surfaces naturally; preflighting taxes the common case for an uncommon message. Expected as a `doctor` check." `embarch-umbrella`'s `doctor` has had that check since 2026-08-10: check 7, "build_command[0] resolves to an executable", which resolves each project's `build_command[0]`, or `west_binary` for a zephyr-west project, on `PATH` ([embarch-umbrella/interfaces/doctor-chain.md](../../embarch-umbrella/interfaces/doctor-chain.md) row 7). The bullet was carried into `open.md` on 2026-09-02, after that check existed. (2) "**`serial_log` stays one-shot** — Core's endpoint is bounded; streaming needs Core to grow one, **not this crate's call**." Core grew a background capture of a signal's port (`embarch-core` decision 92), and this crate wraps it as `capture_start` / `capture_read` / `capture_stop` (decision 88, `interfaces/tools-capture.md`); the bullet names neither. (3) "**The decision corpus runs narrow across `api`** — ... `tasks/api/*-compact-api.md` tracks which." No such task exists, the size-debt ledger is empty, and `check-doc-size.py --pressure` reports no file in reserve [measured 2026-12-04].
**Scope:** api
**Hardware:** none
**Owner:** no

## What

A reader of `open.md` takes all three for live questions, and the third points at a task nobody can find.

1. PATH preflight: read `embarch-umbrella/src/doctor.rs`'s `check_build_commands` and decide whether check 7 answers the bullet in full. If it does, delete the bullet; this crate's own choice not to preflight inside `build` is a closed design with its reason, and belongs in a decision only if no existing entry already says it (search `decisions/` first, and do not add a new numbered decision for it). If a toolchain half beyond the entrypoint is genuinely still open, keep that half alone and cite check 7 for the rest.
2. `serial_log`: read decision 88 and `interfaces/tools-capture.md`, and decide whether a caller that wants a console streamed now has a route. If it does, say so in the bullet (or delete it, if nothing is left open); if `serial_log`'s port is one capture cannot reach, keep the bullet and say why capture does not cover it.
3. Decision corpus: keep the rule (file an entry in its topic's file, never in whichever has room) and replace the dead task pointer with something that exists, such as `scripts/check-doc-size.py --pressure`, or drop the sentence.

Say in the commit message, per bullet, which you did and why. Touch only `embarch-api/open.md` and, only if (1) needs it, the one decision file it names. Leave every other bullet alone. Do not edit `embarch-umbrella`'s or `embarch-core`'s docs.

Doc size: `open.md` is 3,866 B, 54 B under the reserve line (5,120 B cap). This task should shrink it; if it ends in reserve anyway, file `tasks/api/<NNN>-compact-api.md` in the same commit (`tasks/README.md` has the shape).

## Done when

- [x] No bullet in `open.md` states as open something check 7 or decision 88 already answers, or each that stays says what is still open and cites the answer.
- [x] No bullet points at a task file that does not exist.
- [x] Gate green; `changelog.d/` fragment dropped.
