# 134 — init and install-core record the container statement; doctor and core stop read it

**State:** done — init offer, install-core step 8, doctor check 20 and down gated on the statement; host-side only, debt in open.md
**Source:** Linear EMB-450; `embarch-umbrella` decision 72 (`decisions/install-core-platforms.md`); `notes/hil/12-prevention.md` ("The root of trust", and the boundary's last rule).
**Issue:** EMB-450
**Scope:** umbrella
**Hardware:** verify-only
**Owner:** no

## What

`install-core --agent-in-container` writes a start-and-stop grant for the service and records the flag in `installed-release.json` (decision 72), and leaves the statement's home in Core's store to a later pass. The HIL design says the engineer's statement that every LLM agent reaching this Core runs in a container is recorded in Core's store as the person's act, with the person's token, at `embarch init` or later; that starting and stopping the service take no elevation only where it holds; and that a later change of the statement never widens the grant. Nothing in `embarch-umbrella` asks for the statement or notices when the grant and the statement disagree. `embarch-api person statement --container yes|no` exists (it shows Core's text and asks its own typed `yes`, and refuses to run inside the agent's container), and `embarch-api person statement` with no flag reads the current one.

When this is done:

- `embarch init --container` ends with an offer: "State to Core that every LLM agent reaching this Core runs in an EmbArch container? Say yes only once every agent session on this machine runs in one." On yes it runs `embarch-api person statement --container yes` in the person's terminal; on no it runs nothing.
- The generated `install-core` script with `--agent-in-container` records the statement the same way once the service is running, since the elevated install is the person's act; without the flag it records nothing.
- `embarch doctor` gains a check comparing the grant recorded in `installed-release.json` with Core's statement. Grant present and no container stated: warn, with the fix "re-run `embarch install-core` without `--agent-in-container`, elevated". A container stated and no grant: pass, saying start and stop will elevate. The other two cases pass.
- `embarch core stop` takes decision 72's unelevated path only while Core's statement says container; otherwise it elevates. `start` cannot ask a stopped Core and keeps decision 72's behaviour.

The owner may strike any of these four (the issue says so); none is struck today. Record what lands as a decision, and amend decisions in `decisions/install.md`, `doctor.md` and `topology.md` (7) where they now say less than the code.

## Why now

The container topology's first run for record needs the statement and the grant to agree; today they can diverge silently, and a grant without a statement is the wider of the two.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01). Clap `///` help text on a new flag or subcommand is the file's convention and is not a comment.
- `embarch-umbrella` decisions over or near their limit: `agent-runtime` 67 (420 B over), `install-core-platforms` 72 (117 B over), `agent-container` 62 (61 B over), `prune-policy` 26 (19 B left), `deploy` 32 (29 B). Do not grow any of them; amend 72 by a pointer from a new decision rather than by adding to it.
- **`embarch-umbrella/open.md` is in reserve (4,198 of 5,120 B), and its compaction `tasks/umbrella/127` is parked with `In flux: yes`.** You are the actor making the flux, so compact `open.md` as part of this unit if you write to it, carrying 127's `Must not delete:` list: every hardware-debt line that names a check to run (checks 13, 15, 17, 5, the desk steps, `install-core`'s debts, and the `--agent-in-container` debt's (a) to (d), whose (c) keeps `agent_in_container` and (d) keeps the descriptor and the `LO` fallback). **A debt clause survives word for word or the compaction does not happen**: the last compaction of this file dropped five protected clauses and they were restored at the fold. If you cannot get it out of reserve without cutting one, leave it in reserve and say so; do not close 127.
- `embarch-api` is read-only reference (`src/person_cli.rs` `PersonAction::Statement`); a change it needs is a finding to report, not an edit.
- Tests run against a fake Core and a stub `embarch-api` on `PATH`; nothing here touches a real service.

## Done when

- [x] Against a fake Core and a stub `embarch-api`, `init --container` runs the statement command on yes and nothing on no.
- [x] The generated `install-core` script records the statement only with `--agent-in-container`.
- [x] `doctor` warns on a grant with no statement, with the fix line, and passes the other three cases.
- [x] `core stop` takes the unelevated path only with a container stated.
- [x] A hardware-verification debt is written for the owner's first container-topology run: the offer, the statement in Core, `doctor`'s check and `core stop` unelevated on a real install.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Notes

- `embarch core stop` is `embarch down`. Not under root, with no container stated, it prints the elevated line and exits 1 without trying; on Windows it cannot tell elevation and keeps trying. Decision 75, `decisions/container-statement.md`.
- The install-core step 8 pipes `yes` to `embarch-api person statement --container yes` as root and only notes a refusal. Whether root finds the person token is assumed; the debt in `open.md` covers it.
- `open.md` stays in reserve (4,627 of 5,120 B): every hardware-debt clause was kept word for word, so no compaction happened and `tasks/umbrella/127` stays parked with In flux: yes.
