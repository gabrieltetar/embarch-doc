# 054 — A host test drives the dev bench's log backend through `log_panic()`

**State:** claimed by agent/dev-bench/054-log-backend-test-drives-log-panic, 2026-12-03 12:31
**Source:** Linear EMB-607; `embarch-dev-bench/open.md` ("Never exercised": the fatal-error path is designed and untested).
**Issue:** EMB-607
**Scope:** dev-bench
**Hardware:** verify-only
**Owner:** no

## What

The dev bench's fatal-error log path has never run, not even in a test. The firmware side is three pieces: `app/src/dev_bench_log.c`'s `dev_bench_log_panic` (the backend's `.panic` hook, which sets `log_panic_mode`), `emit_line` (with a sink, calls `sink(text, log_panic_mode)`; with no sink and not panicking, holds the line in the backlog; with no sink while panicking, drops it), and `app/src/main.c`'s `log_backend_sink`, which calls `send_log_line_ex(line, panic)` and skips `link_tx_mutex` when `panic` is true.

`app/tests/dev_bench_log/src/main.c` (native_sim, `CONFIG_LOG_MODE_DEFERRED`, the test driving `log_process()` itself) covers the backlog, the live sink, level filtering and overlong lines. Its `capture_sink` already records the `panic` flag, but every test asserts it false, and no test calls `log_panic()`.

When this is done:

- A test (a new suite, or a second binary, since `log_panic()` cannot be undone in one process) installs `capture_sink`, calls `log_panic()`, logs at `LOG_ERR`, and asserts the line reached the sink with `panic == true` without a `log_process()` drain.
- A test with no sink installed before `log_panic()` asserts a line logged after it is not added to the backlog, and that a sink installed later does not receive it.
- A test asserts what happens to lines already held in the backlog when the panic comes, and its name says which.
- `embarch-dev-bench/open.md` says the logging half of the fatal path is host-tested and the wire half still needs a bench.

## Why now

The bench diagnosis for the mid-transmission resets (`open.md`, "Root-caused, not fixed") will provoke a real `k_panic()`; if no dump arrives, a passing host test rules out the logging layer and leaves the UART path.

## Dispatch note

- **Build and run with the main checkout's workspace, not the worktree's** (`tasks/README.md`, "Hardware field"): `cd /home/gabriel/Github/embarch/embarch-dev-bench/workspaces/native_sim`, put `/home/gabriel/Github/embarch/.west-venv/bin` first on `PATH`, and run `west twister -p native_sim -T <your worktree>/app/tests/dev_bench_log --outdir <a scratch dir of your own>`. Twister is slow; run it in the background and keep working.
- No comments in code or tests (the owner's rule since 2026-12-01); a test's name says what it checks.
- `embarch-dev-bench/spec.md` is in reserve (9,138 of 10,240 B), parked under `tasks/dev-bench/052` (`blocked`); do not edit it. Decisions near their limit: `logging` 38 (54 B left) and 39 (142 B), `conventions` 47 (161 B), `capture` 29 (200 B). Do not grow them.

## Done when

- [ ] `west twister -p native_sim -T app/tests/dev_bench_log` passes with at least one test that calls `log_panic()` and asserts a line reached the sink with `panic` true.
- [ ] A test asserts a line logged after the panic with no sink installed is not held in the backlog.
- [ ] `embarch-dev-bench/open.md` says the logging half is host-tested and the wire half needs a bench; a hardware-verification debt names the bench run that provokes a real panic.
- [ ] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped.
