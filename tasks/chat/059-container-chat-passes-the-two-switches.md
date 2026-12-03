# 059 — a container chat passes the file-checkpoint and rerun switches

**State:** done — containerExecArgs passes the three switches as -e pairs; golden tests; decision 122 and open.md updated, open.md compacted out of reserve
**Source:** Linear EMB-606; decision 122 (`embarch-chat/decisions/logins.md`); `embarch-chat/open.md` ("A container login (122)").
**Issue:** EMB-606
**Scope:** chat
**Hardware:** none
**Owner:** no

## What

Decision 122 starts a container login's `claude` with `<runtime> exec -i -u agent -w /work/<manifest path> <container> claude …`. `containerEnv` filters the spawn's environment down to the runtime client's own variables, and `exec` forwards none of them, so `claude` in the container sees no host variable. That keeps the owner's tokens and the desk's variables out, and it also drops the switches `ensureProcess` sets for every chat process: `CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING=true`, which a rewind of a message's files needs (decision 73), and on a rerun after a reload `CLAUDE_CODE_RESUME_INTERRUPTED_TURN=1` and `CLAUDE_CODE_RESUME_INTERRUPTED_TURN_MAX_AGE_MS` (decision 63).

- `containerExecArgs` (`src/containerLogin.ts`) puts `-e NAME=value` pairs before the container name, built from a fixed allowlist of those three names, and only for the ones the process sets.
- No other variable crosses; `containerEnv` still filters the client's own environment as today.

## Done when

- [x] A container chat's spawn arguments carry `-e CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING=true`, and a rerun's carry the two resume variables too, checked by a golden test in `test/container.test.mjs`.
- [x] A test sets a host token and a desk variable in the spawn environment and finds neither in the `exec` arguments nor in the client's environment.
- [x] A host (non-container) chat's spawn is unchanged.
- [x] Decision 122 and `embarch-chat/open.md` say the switches are passed and that their behaviour in a real container is still unverified.
- [x] Gate green (`../../embarch-fleet/gate.md`), `changelog.d/` fragment dropped, `status.d/` fragment for anything suite-level it made false.

## Dispatch note

`embarch-chat/open.md` is in reserve (4,058 of 5,120 B, out of reserve at 3,919 B or less) and its compaction, `tasks/chat/056-compact-chat.md`, is parked with `In flux: yes` until a leg touches that file. This unit touches it, so compact `open.md` out of reserve as part of this unit and keep 056's `Must not delete:` list: each open item's receipt (the file, symbol or test that pins it), and the `last_session` entry's statement that "pending" is a transcript reading and not a live process. Do not edit 056 itself; the supervisor closes it at the fold. Decisions near their limit: `launcher#123` (36 B left), `promptu#96` (204 B); do not grow them.
