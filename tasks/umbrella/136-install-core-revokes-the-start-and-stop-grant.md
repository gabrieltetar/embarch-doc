# 136 — `install-core` can revoke the start-and-stop grant it installed

**State:** done — revoke-grant built host-side; decision 77; elevated runs are debt
**Source:** Linear EMB-668; `embarch-umbrella` decisions 72 (`decisions/install-core-platforms.md`), 75 and 76 (`decisions/container-statement.md`).
**Issue:** EMB-668
**Scope:** umbrella
**Hardware:** none
**Owner:** no

## What

`embarch install-core --agent-in-container` installs a grant that lets the person's agents start and stop Core without elevation: a polkit rule on Linux, an access-control entry on the Core service on Windows, plus the sticky `agent_in_container` record that decision 72 keeps across every later install. Nothing removes either. So `embarch doctor` check 20's `grant-without-statement` warning has no fix for a person whose agents do not all run in a container: decision 76 made the fix line say that no command removes the grant yet.

When this is done, an elevated revoke exists on both platforms. It removes the grant and clears the `agent_in_container` record, so the next `doctor` run's check 20 passes (no grant reads as `agree` with any statement). Check 20's fix line names it for the case decision 76 left without a command. How the revoke is invoked (a flag on `install-core`, a sibling subcommand, a step in the generated script) is this unit's design call; record it in a new decision that amends 72's "the grant is sticky" by pointer, and amend 76's fix wording.

## Why now

Filed by the worker of `umbrella/135`, which judged the removal too large to fold into a wording fix. Until it lands, a person who ran the install with the flag and later runs an agent outside a container has a warning that nothing clears.

## Dispatch note

- No comments in code, doc comments included (the owner's rule since 2026-12-01). Clap `///` help text on a new subcommand or flag is the file's convention and is allowed.
- **Host-side only.** Test the generated revoke scripts as text, as `umbrella/134`'s step 8 was tested: what each platform's script runs, that it removes exactly what the install wrote, and that it clears the record. Do not run anything elevated. The real elevated revoke on Linux and on Windows is a hardware-verification debt: write it into this task file and `open.md`'s debt list (see the next bullet).
- Decision files over their size limit: `install-core-platforms` (72, 117 B over), `agent-container` (62, 61 B over), `agent-runtime` (67, 420 B over). Do not grow any of them: put the new decision in `decisions/container-statement.md`, which has room, and amend 72 by pointer from it.
- **`embarch-umbrella/open.md` is in reserve** (4,627 of 5,120 B, 493 B left; out of reserve at 3,919 B or less), and its compaction, `tasks/umbrella/127`, is parked on `In flux: yes` because `install-core` is still gaining halves. This unit is one of those halves, so it is the actor that can compact the file: **if you add the revoke's debt line, compact `open.md` in this unit so it ends at or under 3,919 B**, keeping every item `tasks/umbrella/127`'s `Must not delete:` names (127's own `What` suggests the install-core debts as one entry per platform). Do not edit 127; the supervisor closes it at the fold if `open.md` ends out of reserve. Say in your report what size it ended at.

## Done when

- [x] An elevated revoke removes the grant on Linux and on Windows and clears the `agent_in_container` record, with host-side tests of each platform's generated script and a test that, after the record is cleared, check 20 judges `agree`.
- [x] Check 20's fix line names the revoke for a person whose agents do not all run in a container, with a test that the fix text names it.
- [x] A new decision records the revoke and amends 72 and 76 by pointer; `interfaces/doctor-chain.md` row 20 matches.
- [x] The elevated run on each platform is recorded as a hardware-verification debt here and in `open.md`.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Result

`embarch revoke-grant [--dry-run] [--data-dir DIR]` (`src/revoke_grant.rs`), decision 77 in `decisions/container-statement.md`, amending 72 by pointer and 76's fix wording. Linux: root script deletes the polkit rule file. Windows: elevated script removes the one `(A;;RPWPLC;;;SID)` ACE, checked against the pure `remove_start_stop_ace`. The record's `agent_in_container` and date are cleared only after the script succeeds. `open.md` compacted to 3,837 B (out of reserve).

## Hardware-verification debt

Elevated run of `revoke-grant` on Windows (`sc sdshow` loses exactly the ACE; unelevated `sc stop` refused) and on Linux as root (rule file gone; `systemctl stop` prompts; polkit rereads `rules.d` unprompted), then `doctor` check 20 reads `agree`. Recorded in `embarch-umbrella/open.md`, the install-core entry.
