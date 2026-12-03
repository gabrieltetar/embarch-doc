# embarch-core: open questions

**Status:** active, 2026-12-03.

What is unresolved, and what closes it. Truth: [spec.md](spec.md). Why: [decisions.md](decisions.md).

## Never exercised

- **Seven paths never met their real counterpart** (`POST /bootload`, signal tap, 35, 106, 89, 92, 93), each with an owner step: [open/never-exercised.md](open/never-exercised.md).

- **Decision 108's rename has not reached the installed service.** Built in a scratch copy, never deployed: the bench's Core serves `firmware_version`, so a newer caller reads the build as unknown. Owner-run deploy (`embarch-dev-workflow.md` §4a); `embarch-api dev-bench-hello` prints `dev_bench_version`.

## Scope is carried, and enforced on one route

- **Decision 109's scope is enforced by the discard alone** (112), recorded in the signed run record (110) and the run log's publish and discard entries. The lease holder, `hw_holder` and logs carry none; `measurements.json` (113) and `report-data.json` (117, 119) do. The person token file's `icacls` lockdown is unrun; `embarch-ui` alone sends the person's token (its decision 103) and calls the discard from a finished study's card (its 116), as does `embarch-api discard-study`, either token ([159](../embarch-api/decisions/study-discard-and-log.md)).

- **Decision 110's declarations ledger is in memory,** so a declaration from before this Core started is not in a record (`witnessed_since_utc_ms`). **Windows ACL debt, owner-run:** `icacls` on `signing-key` and `run-log.jsonl` ([open/scope-and-ledger.md](open/scope-and-ledger.md)).

- **The run log's tail is anchored only from a publish on** (111, 118): a publish records its head beside the manifest hash, so a tail cut before it shows; one after the last publish does not. `verify` check 8 (api 121) checks a zip's segment against the signed head. A crash-cut run has no entry and is swept; a failed entry write is logged and leaves the run unprotected.

- **"A pending requirement" has no store.** `RunLog::discard` refuses an agent's token only for a published run (a study's or its Test run's, 149) or a not-clean one (112); a clean study run of an unpublished Test run is not held, though retention keeps its captures (144). A Test run's `requirements` (144) are in its record, not a hold. Not built.

## Unverified, and moved elsewhere

- **Whether probe-rs writes killed the nRF54L15** (36); **stale bytes a signal port's open cannot discard** (30, `embarch-ui` 19): [open/unverified-and-moved.md](open/unverified-and-moved.md).

## Designed, not built

- `core.toml` (11), the `{code, message, cause}` error body (12), an `Alert` subject discriminator (30), a `dev-bench.log` surface (37), a `truncated` byte count (58, rejected): [open/designed-not-built.md](open/designed-not-built.md).

## Publish, not yet complete

- **A republish after the retention sweep needs the caller to resend the earlier zip's files** (120): Core checks them against its logged manifest; `embarch-api` 126 (Study) and 156 (Test run) send them, mock Core only.

- **A Test run's captures are held until it is published** (144, 149): a `published` entry naming its `run_id` releases them. A resumed pair publishes as one zip. A swept one is restored with `PUT /test-runs/{later}/restore/{name}` (168).

## Structural limits

- **Espressif dev-bench port selection has no story.** Decision 23's removed env overrides have no replacement: `link_port_interface` answers an ambiguous VCOM, and the ESP32-C5-WROOM-1 DK is **[assumed]** one USB-Serial/JTAG interface with no VCOM (`tasks/core/028`). Confirming needs the board.
- **A separate machine has no artifact transfer.** Multipart (10) closed WSL2: a LAN Pi cannot flash.
- **macOS is reasoned-only.** Nothing has run on one.
- **`study_designer_schema_version` on `/status` goes** once `embarch-core-client` and `doctor` read `host_type_schema_version` and a released Core serves it (162).
