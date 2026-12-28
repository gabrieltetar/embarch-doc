# embarch-core decisions: A capture as long as the bench lease

**Status:** active, 2026-12-27.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md). HTTP surface: [../interfaces/topology.md](../interfaces/topology.md). Builds on [signal-capture.md](signal-capture.md) (decisions 92 and 94) and on the bench lease (decisions 93, 123 and 135).

### 172 — A capture can last as long as the bench lease, streamed to disk, and be read back as filtered lines with host times

Sessions watching a console for a whole bench session ran a shell loop around decision 92: a 600 s capture polled every 2 s, restarted on expiry (each restart reopened the port, a stray NUL, and missed bytes), every byte appended to one file and the log lines, cleaned and stamped with the host's UTC time, to another.

**Until the lease ends, the owner's call.** `POST` with `until_lease_end: true` takes no `max_s` (`400`) and needs the live lease's token (`409` without it, or with no lease live). It ends `lease_ended` once that token would no longer be admitted: released, expired, released idle (decision 123) or moved to a Test run (decision 135, which refuses the session's token, so the session could not stop it, and decision 102 would refuse a study tapping it). A forgotten capture cannot outlive its lease, which keeps the cap's purpose. A renew keeps the token, so it keeps the capture. A takeover cannot overlap it: the next holder can take the lease only after it ended, and the capture asks every 250 ms. *Rejected: a running capture counting as activity against the idle release*; a capture is not a hardware call.

**On disk.** Bytes go to `captures/<started_utc_ms>-<id>/raw.bin` under Core's data directory and each line's offset and receive time to `lines.idx`, 16 bytes a line; reads come from the files. The directory goes with the capture's record (`DELETE`, or the next capture on its signal), and a lease-long start deletes any `*-cap-*` directory no capture in the process owns (what a restart leaves). **Disk cap** `max_bytes`, default and maximum 1 GiB, raw bytes plus 16 per line. Reasoned, not measured: a lease lasts at most 4 h; a saturated 115200-baud console writes 166 MB in that time, a 921600-baud one fills 1 GiB in about 3 h. The cap ends it `disk_cap`, a failed write `write_failed`, and every ended capture carries `end_reason`. Port loss and reopen write the same markers and `gaps`. A capture with a `max_s` is unchanged, in memory.

**Reads.** `format=lines` answers `entries: [{t, offset, text}]`, `t` the `started_utc_ms` plus the `rx_ms` of the line holding the entry's first byte (decision 94's host clock), RFC 3339 UTC to the millisecond. While running only complete lines come back, so `next_offset` starts a line. `clean` strips ANSI escapes (CSI, OSC, two-byte), `\r`, NUL and every `prompt` (default `uart:~$ `), dropping a line left empty; `include` and `exclude` are one regex each on the cleaned text; the port markers always pass; `dropped` counts the rest. A filter without `format=lines`, or a bad regex, is a `400`. `format=raw` answers the bytes, `application/octet-stream`, with `x-embarch-capture-*` headers. `DELETE ?keep=true` stops without dropping. All additive.

*Rejected: an export route writing to a path Core is given*: the session's path is on its machine, not Core's (WSL beside a Windows service); the client downloads (api decision 165).

Proven on scripted ports, on Linux and on Windows (NTFS), and on a dev Windows Core over a USB-UART bridge whose console stayed silent: release, expiry, renew, `keep`, export and file deletion ran, but no byte was captured. No board's console has been captured this way yet.
