# embarch-api decisions: The lease-long capture and `capture_export`

**Status:** active, 2026-12-27.

Index: [../decisions.md](../decisions.md). Interface rows: [../interfaces/tools-capture.md](../interfaces/tools-capture.md). Builds on [tool-wrapping.md](tool-wrapping.md) decision 88.

### 165 — A lease-long capture, filtered line reads and `capture_export`: the loop a session wrote, absorbed
The surface half of `embarch-core` decision 172. Sessions kept a shell loop beside them: `capture-start --max-s 600`, `capture-read --after` every 2 s, a restart on expiry, every byte appended to one file and the log lines, cleaned and stamped with the host's UTC time, to another.

**Additive parameters on the three tools, mirrored as flags.** `capture_start` takes `until_lease_end` (`--until-lease-end`, which conflicts with `--max-s`; the tool refuses both at once before asking Core). `capture_read` takes `lines`, `clean`, `prompt`, `include` and `exclude` (`--lines`, `--clean`, `--prompt`, `--include`, `--exclude`); any filter implies `lines`, and the reply then carries `entries: [{t, offset, text}]` and `dropped`, the CLI printing `<t> <text>` a line. **An older Core is caught, not trusted**: one that ignores `until_lease_end` starts a 60 s capture, so the client stops it and says Core predates the mode; one that ignores `format=lines` or `format=raw` answers without `entries` or the `x-embarch-capture-*` headers, and the call fails saying so.

**`capture_export` / `capture-export <signal> --dir`** writes `<signal>-<started_utc_ms>-<id>.raw` (every byte, from `format=raw`) and `.lines.jsonl` (`{t, offset, text}` a line, from `format=lines` with the call's filters) into a directory on the client's machine, rewriting both whole each call. The CLI's `--follow` (`--poll-ms`, default 2000) keeps appending until the capture ends and is caught up: the session's loop as one background command. `capture_stop` takes `export_dir` (`--export-dir`): it stops with `keep=true`, exports, then drops, so nothing that arrived before the stop is missed. *Rejected: `--follow` on the MCP tool*, which must return; a session that wants the file as it grows runs the CLI. The tool keeps no state, as decision 88 holds for the other three.
