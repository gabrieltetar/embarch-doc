# embarch-api: the `person` verb

**Status:** active, 2026-11-26 ([decision 141](../decisions/person-verb.md)); see [tools.md](tools.md). **CLI only: the MCP server registers none of these**, because each is the engineer's own act and Core refuses the agent's token on its route.

Each subcommand sends the **person's token** (config `person_token`, `EMBARCH_PERSON_TOKEN`, the `person-token` file; [config.md](config.md)), prints Core's card on stderr with every string quoted, and reads one line from stdin: only `yes` sends. Anything else sends nothing and exits 1.

| Subcommand | Reads, then sends | Notes |
|---|---|---|
| `person confirm <hash>` | `GET /confirmations/{hash}/card`; `POST /confirmations` `{hash, nonce, surface: "cli"}` | No nonce on the card (nothing waits) is an error, nothing sent |
| `person go <run_id>` | `GET /test-runs/{id}/card`; `POST /test-runs/{id}/go` `{run_id, run_hash, nonce}` | The go of exactly the card shown |
| `person answer <run_id> <prompt_id> [value]` | `GET /test-runs/{id}` (the waiting prompt must be `prompt_id`); `POST /study/{id}/prompt` `{prompt_id, answer, answered_by: "cli", value?}` | `value` is a number when it parses as one, else text, sent with `confirmed`; `--cancel` sends `cancelled` and takes no value |
| `person unit <key> --serial <s> --revision <r>` | `PUT /units/{key}` `{serial, board_revision}` | Core decision 147 |
| `person name <name>` | `PUT /person` `{name}` | Core decision 147 |
| `person call-log-quota <size>` | `GET /call-log` (shows `size_bytes`, `quota_bytes`, the request); `PUT /call-log/quota` `{quota_bytes}` | `size` is bytes or `KiB`/`MiB`/`GiB`/`TiB`; a `400` (0) and a `403` come back as their own text; Core decision 161 |
| `person statement [--container yes\|no]` | bare: `GET /statement`, prints the state and date or `no container stated`; with the flag: `GET /statement/card` (shows its `statement` and `text`), then `PUT /statement` `{agent_in_container, nonce}` (`no` clears) | refused before any token is read when `container.toml` marks the agent's container; Core decision 165 |

`--json` prints `{success, sent, response | error}` (stamped like every verb) on stdout; the card and the question stay on stderr.
| `person mirror [--repo <p>] [--exchange <p>]` | `GET /definitions`, `GET /definitions/{hash}`, `GET /run-log`, `GET /call-log`; the outbox `<exchange>/outbox/embarch/` | Writes the person's `embarch/` through the confined writer; a name holding other bytes and every outbox change is a quoted diff and a typed `yes`; refused in a container; [decision 155](../decisions/person-mirror-command.md) |
