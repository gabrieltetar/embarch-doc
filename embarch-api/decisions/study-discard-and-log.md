# embarch-api decisions: discarding a study and reading its run log

**Status:** active, 2026-12-03 (EMB-664, `tasks/api/238`; EMB-605, `tasks/api/240`).

Decisions 157 and 159. Index: [../decisions.md](../decisions.md). Core's routes: [core 112](../../embarch-core/decisions/run-log.md). Interface: [../interfaces/studies.md](../interfaces/studies.md).

### 157 - `CoreClient::discard_study` and `study_log` are the person's surface; `study_log` has no MCP tool or CLI verb, and the discard's are [159](#159)

`discard_study(study_id)` sends `POST /study/{study_id}/discard` with the client's own bearer and returns Core's JSON; `study_log(study_id)` sends `GET /study/{study_id}/log` and returns Core's JSON (the run's entry, its latest publish and its discard). Both resolve `base_url = "auto"` and the token as every other method does, and the id is percent-encoded. A refusal is `embarch-core returned {status}: {body}`, as `test_run_go` reports one: Core answers `403` to the agent's token for a run that failed, errored, timed out, was inconclusive or was published, `409` for a run still running or already discarded, and `404` for a run its log does not have (the tests stub the `403` and the `409`).

**The first caller of the discard is `embarch-ui`, through the client crate**, so the UI needs no second HTTP client; Core 112 lets the agent's token discard a clean, unpublished run, and [159](#159) gives the agent that verb. `tests/run_test_cli.rs` fails if `src/hil_run.rs` names `discard_study`, the way it does for `test_run_go`, and holds `src/tools.rs` and `src/cli.rs` to exactly one `.discard_study(` call each (159).

**Pinned by** `tests/core_client_http.rs` against a mock Core: each call's route and bearer, the `403` and `409` texts of a discard, and the bearer sweep naming both routes. **Not verified:** against a real Core.

### 159 - `discard-study` and `discard_study` call Core's discard with the agent's token; `--as-person` makes it the person's act

`embarch-api discard-study <study_id>` and the MCP tool `discard_study` call `CoreClient::discard_study` with the agent's token and return Core's run-log entry (`{"discard": entry}`). The tool's description says what goes (every file under the run's `streams/`), what stays (the run-log entry, `study.json`, `events.json`, the record, the capture hashes) and that a refused discard deletes nothing. A `403`, `404` or `409` reaches the caller as `embarch-core returned {status}: {body}`, Core's text unchanged, a non-zero exit and an error result. The tool adds nothing to a `403`, which says the person discards that run, and the description tells the agent not to retry.

**A person act beside the identity acts.** `--as-person` ([143](identity-acts.md)) admits `discard-study` as well as the ten identity acts, and still refuses every other subcommand before a request. It follows 143 and [141](person-verb.md): the act is shown, nothing is sent without a typed `yes`, then `CoreClient::new_with_scope(.., Person)` sends the person's bearer, with no live-log line. It is not an `IdentityAct`: it has no UI tab to name and no attested-Core refusal note.

**The guard of 157 is narrowed.** `tests/run_test_cli.rs` still fails if `src/hil_run.rs` names `discard_study`, and now holds `src/tools.rs` and `src/cli.rs` to exactly one `.discard_study(` call each: a second caller is an unreviewed one.

**Pinned by** `tests/discard_study_cli.rs` against a mock Core: the verb and the tool send `POST /study/s-1/discard` with the agent's bearer; `403`, `404` and `409` are reported with Core's text; `--as-person` sends the person's bearer after `yes` and nothing for five wrong inputs. **Not verified:** against a real Core, and the `yes` on a real terminal.
