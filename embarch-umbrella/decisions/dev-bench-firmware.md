# embarch-umbrella decisions: check 13, the dev-bench firmware comparison

**Status:** active, 2026-09-07.

Split out of [doctor.md](doctor.md) 2026-09-07 (`tasks/umbrella/037`) as this file's own mission, the way [bind.md](bind.md) and [integration.md](integration.md) were split before it — decision 19 moved verbatim, restating nothing.

Index: [../decisions.md](../decisions.md). Current truth: [../interfaces/doctor-chain.md](../interfaces/doctor-chain.md)'s check 13 row.

### 19 — A stale-dev-bench-firmware check

It compares the bench's reported firmware version, over a handshake-only endpoint Core added for exactly this, against `git describe` in whichever local dev-bench checkout is configured — a machine-level state field, settable at setup or overridable per call. A mismatch fails with a fix line naming the reflash step, **whose exact command depends on which board, unlike this decision's original text assumed.**

**The configured path must name a path native to wherever `doctor` itself runs**, not a cross-filesystem view of one: Windows against a WSL2 checkout over a UNC path **spuriously reports the checkout as always-dirty, because Windows' git cannot read that repo's symlinks over that path.**

**A dirty checkout is its own verdict, `dirty-checkout`, a Warn.** Local `X-dirty` against a bench flashed from clean `X` is not stale: the bench matches HEAD and the tree has uncommitted changes, and a rebuild would not clear it (dev-bench's CMake runs `git describe` only at configure time, so an unstaged edit triggers no reconfigure). The fix line is to commit or stash, or to rebuild with `west build -p always` if the edit is firmware under test. **Dirty against dirty on the same commit passes as `match`, and proves only that both were dirty there, not that the two diffs are the same.**

**The bench's version is read from `dev_bench_version`, and a Core that sends none is a Warn, not a comparison** (`tasks/suite/037`). `embarch-core` decision 108 renamed the route's `firmware_version`; the old key is not read as a fallback, because on a `Study` that name is the DUT's. A body without the new key — a Core older than the rename — warns that nothing was compared, names the rename and points at deploying a current Core, which check 15 confirms.

**A busy bench is its own verdict, `busy`, a Warn (`umbrella/092`).** `GET /dev-bench/hello` takes `hw_lock` for its identity gate and `study_lock` for its handshake (`embarch-core` decisions 4/14/15), so `503` (`hw_lock` held, refused after 500 ms) and `409` (a study or another hello holds the link) mean the bench is occupied, not that firmware is wrong. Check 13 (and check 11's bench leg, which reads the same fetch) reports `busy`, quoting Core's plain-text body, which names the holder, e.g. `hw_lock held by POST /flash; ...`. **Core states no structured holder field**, only that prose, so the body is quoted whole and never parsed. `502`, other statuses and a transport failure stay the generic `skipped` Warn; `404` stays "not plugged in". `--json` keys are unchanged; `code` gains the value `busy`. Tested against injected outcomes, not a live Core.

### 47 — No checkout configured is a fail, and an unresolvable id is not an ordinary mismatch

`umbrella/034`'s bench run found decision 19's check silent by default: nothing in `setup` or `init` ever writes `dev_bench_repo_path`, so an unconfigured machine read a `Warn` that looked like background noise on every default install. **Promoted to `Fail`, naming `setup --dev-bench-repo <path>` as the fix.** This arm only runs once a bench has answered `/dev-bench/hello` — "no bench at all" is a separate, unaffected `Pass` — so nagging a benchless machine, the candidate direction's own worry, does not apply here.

*Rejected: have `setup`/`init` auto-detect the checkout.* `state.rs`'s own comment on this field already says why not: a checkout "can live anywhere," and probing for it would find a stale tree as often as the right one — the same reasoning that keeps this the one field `core_exe` autodetection does not extend to.

**A reported `dev_bench_version` that resolves to no commit in the configured checkout is its own fail, `unresolvable`, not the ordinary `stale` mismatch.** The same run flashed a bench from a checkout whose history had since been rewritten (a client-name scrub, unproven but the leading candidate): `git describe`'s hash survives unchanged in the flashed firmware but the commit it names is gone from the checkout — not in `git cat-file -e`, a tag, or any reflog. `stale` and `unresolvable` want different operator actions to *understand* the result even though the fix line is identical either way (rebuild and reflash): a `stale` reading names how far behind the flash is, an `unresolvable` one cannot.
