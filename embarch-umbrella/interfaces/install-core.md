# embarch-umbrella: `embarch install-core` and `installed-release.json`

**Status:** active, 2026-11-27. Built for EMB-338 (`tasks/umbrella/110`), EMB-339 (`tasks/umbrella/119`) and EMB-340 (`tasks/umbrella/120`). Why: decisions 61, 69, 70 and 72, indexed in [decisions.md](../decisions.md). Index: [../decisions.md](../decisions.md).

`embarch install-core <SOURCE> [--allow-downgrade] [--dry-run] [--data-dir DIR] [--trusted-root FILE | --refresh-trust-root] [--agent-in-container]`. `SOURCE` is an unpacked release folder or its archive. Exit `0` only when the release verified and the record was written; `1` otherwise, with the reason on stderr.

**Files, under the data dir** (`/var/lib/embarch` or `%ProgramData%\embarch`):

- `release-staging/<n>/`: one verified copy per successful run, `n` counting up from 1. Owner-only on Unix; Administrators and SYSTEM on Windows. A failed run removes its own folder.
- `installed-release.json`: the last install, replaced by temp file and rename.

**The record** (`schema_version` 1):

| Field | Meaning |
|---|---|
| `suite_version` | From the verified manifest |
| `manifest_sha256` | SHA-256 of the staged `embarch-manifest.json` |
| `identity`, `issuer` | The certificate identity and OIDC issuer that signed it |
| `log_time` | The transparency log entry's time, or `null` |
| `binaries` | File name to SHA-256, for each of `embarch`, `embarch-core`, `embarch-api` present in the release |
| `binary_sha256` | Array of lowercase hex: the SHA-256 of the staged `embarch-core`, empty when the release holds none. The shape Core's `install --service` reads ([installed-release](../../embarch-core/interfaces/installed-release.md)); added by [decision 69](../decisions/install-core-platforms.md), `binaries` kept |
| `allow_downgrade` | `--allow-downgrade` was passed |
| `downgraded` | This suite was older than the one it replaced |
| `previous_suite_version` | The replaced version, or `null` for a first install |
| `staging` | `release-staging/<n>`, relative to the data dir |
| `installed_at` | UTC, RFC 3339, whole seconds |
| `agent_in_container` | `true` once an install ran with `--agent-in-container` (decision 72); kept by a later install without the flag; only `embarch revoke-grant` clears it (decision 77). `false` when absent, so an older record reads |
| `agent_in_container_at` | UTC, RFC 3339: the install that last stated it, or `null` |

**Order of the elevated half:** create the staging folder restricted; copy or unpack; verify on the copy; compare versions; hash the manifest and binaries; write the record. Any failure removes the staging folder and leaves an existing record as it was. Versions that are not `major.minor.patch[-pre]` cannot be ordered and are refused without `--allow-downgrade`.

**The Windows half** (decision 69), after the record is written, on Windows with the default data dir only: one generated PowerShell script run through `Start-Process -Verb RunAs`, logging to `%TEMP%\embarch-install-core.log` from inside the elevated context. Steps, each logged `STEP <n> OK <name>`: `0 preflight` (refuses an existing store not owned by Administrators, SYSTEM or the service, before any write), `1 binary` (`%ProgramFiles%\EmbArch\core\<version>\`), `2 store`, `3 firmware-staging`, `4 tokens`, `5 register` (`embarch-core install --service --bind <addr>`), `6 start-and-fingerprint` (`core-fingerprint` beside the token files, also printed). A failed step logs `FAILED: step <n> <name>: <why>`; the script ends `=== done ===`. The command exits `1` unless every step reported OK, the end marker and a 64-hex `FINGERPRINT` line are present; a missing transcript is a failure. `--dry-run` prints the paths and ACLs. Elsewhere it prints that the half did not run.

**The Linux half** (decision 70), on Linux with the default data dir only, run as root (`sudo embarch install-core`, `$SUDO_USER` is the engineer): one generated `sh` script on stdin, its stdout the transcript, with the same `STEP <n> OK`, `FAILED: step <n> <name>: <why>`, `FINGERPRINT` and `=== done ===` lines and the same exit rule. Step 0 refuses a non-root run, a host without `systemctl`, and a `store` that is a symlink, not a directory, or not owned by `embarch`, before any write. Writes: `/opt/embarch/core/<version>/embarch-core` (root `0755`); user `embarch` and group `embarch-users`; `/var/lib/embarch/store` (`embarch` `0700`), `staging` (`root:embarch-users` `0770`), `study_results` (`embarch:embarch-users` `0750`); `token` and `person-token` (`embarch:embarch-users` `0640`, when absent); the unit with `User=embarch`; `core-fingerprint` (root `0644`). `--dry-run` prints the plan and the script.

**The copies** (decision 74): step 6, after the host `core-fingerprint`, writes one copy per registered repo (`<repo>/embarch/core-fingerprint`) and container definition folder, and prints `COPY OK <file>` or `COPY SKIPPED <folder>` for each; a gone folder is skipped, a folder the transcript omits fails the run. Windows: Administrators and SYSTEM full, Users read; a repo under `\\wsl.localhost\<distro>` through `wsl.exe -u root`, root `0644`. Linux: root `0644`. `embarch fingerprints --refresh` runs the same fragment alone.

**`--agent-in-container`** (decision 72) adds a step 7, `grant`, after step 6, and without the flag neither script has it. **Windows:** one ACE added to `com.embarch.core`'s security descriptor (`sc sdshow`, edit, `sc sdset`), `(A;;RPWPLC;;;<engineer SID>)`: start, stop and query status, never change-config, write-DAC or write-owner; the transcript carries `GRANT-BEFORE` and `GRANT-AFTER` descriptors and the command fails unless the pure edit of the first gives the second. **Linux:** `/etc/polkit-1/rules.d/50-embarch-core.rules`, root `0644`, letting `$SUDO_USER` start and stop `com.embarch.core.service` and nothing else. The statement is the engineer's, not detected; the passkey case is not covered.

**`embarch down [--cancel-run]`**: refuses while Core's `/status` shows a study in flight, naming it; `--cancel-run` cancels it first and waits for Core to be idle. A Core that does not answer does not block it.
