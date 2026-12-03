# embarch-api: decisions

**Status:** active, 2026-09-06.

Why it is the way it is, split by mission. Current truth: [spec.md](spec.md). Unresolved: [open.md](open.md). Config: [interfaces/config.md](interfaces/config.md), [interfaces/config-selection.md](interfaces/config-selection.md), [interfaces/dev-bench-config.md](interfaces/dev-bench-config.md). Tools: [interfaces/tools.md](interfaces/tools.md), [interfaces/studies.md](interfaces/studies.md).

**Numbers are permanent identifiers**, unique to this sub-project, never renumbered or reused ([DOC-CONVENTIONS.md](../DOC-CONVENTIONS.md)). `scripts/check-decision-refs.py` resolves every one.

| Load this for | Decisions | Size |
|---|---|---|
| [Scope and boundaries](decisions/shape.md) — what this is, what it is not, the one-way relationships, and the `dev_bench_hello` CLI twin | 1, 2, 3, 4, 6, 7, 8, 9, 10, 25, 61 | 6.2 KB |
| [Retired config keys and target selection](decisions/config-retirement.md) — the one target a `static` project has, and the general rule for a config key this crate stops reading | 53, 64 | 6.3 KB |
| [How far the tests reach](decisions/tests.md) — the one-module `lib` target, where the bearer sweep's exhaustiveness comes from, and how the gate came to reach the shared client's own tests | 46, 54, 56 | 9.7 KB |
| [The named smoke-harness tier](decisions/smoke-harness.md) — the live-run methodology's name and script, and its real bound under concurrent load | 30, 74 | 3.8 KB |
| [The tool and CLI surface — JSON shape and versioning](decisions/surface.md) — JSON shape, watching a study live, what this binary says about itself, and which commit it is | 16, 24, 50, 93 | 6.0 KB |
| [How a failure is reported and attributed](decisions/failure-reporting.md) — how a tool description cites its own decision, and the parity rule extended to the signal/dev-bench-link writers and the live memory read | 57, 67, 82, 83 | 6.3 KB |
| [`validate`'s `kind`-classification thread](decisions/validate-kind.md) — call sites branching on `kind`, the third `"unknown"` value for a `kind`-less Core, and the `not_attached` lead's wording | 71, 73, 76 | 6.8 KB |
| [Per-tool wrapping](decisions/tool-wrapping.md) — why a given tool exists (or deliberately doesn't), its params, what its description promises; `bundle`'s README and chip-family table kept in code | 23, 29, 41, 47, 52, 88, 107 | 9.0 KB |
| [`bench_exchange`](decisions/bench-exchange.md) — one call runs a console sequence and returns every listened console as one filtered timeline; why its times are the client's, not Core's | 89 | 4.0 KB |
| [`serial_log` reads a declared signal](decisions/serial-log-signal.md) — Core resolves the signal to the port's current name; this crate never does, and project/port stay the fallback | 94 | 2.4 KB |
| [Bench instruments](decisions/instruments.md) — three tools over Core's `/instruments` routes, the measured `et54` preset, and an instrument reached only by a study step; metrology and calibration carried, and a re-declare keeps what is stored | 97, 138 | 3.5 KB |
| [The hardware test ledger](decisions/ledger.md) — per-project test definitions, rows and bench header; a computed pending view; a `run_study` row that settles when read | 98 | 3.9 KB |
| [The test ledger reads Core's run log](decisions/test-ledger.md) — `test_show`, `test_pending`, `test_add` replace `ledger_*`; `results.jsonl` mirrors the log; a relayed verdict never counts; `embarch/ledger/` is legacy | 142 | 4.2 KB |
| [Test plans in the repo, and proposals sent to Core](decisions/test-plans.md) — `test_propose` checks by the crate before Core is called and never confirms, the `embarch/tests/` layout, and selecting a suite copying its benches without overwriting a saved one, and `study.hash` being `study_hash` | 134, 136 | 6.0 KB |
| [Identity acts on an attested Core](decisions/identity-acts.md) — a person-scope `403` names the CLI command and the UI tab; `--as-person` sends the person's token after a typed `yes`; the MCP server never builds that client | 143 | 3.6 KB |
| [The `person` verb](decisions/person-verb.md) — the engineer's confirmation, go, observation answer and declarations from a terminal, sent with the person's token only after a typed `yes`, with no MCP tool | 141 | 3.4 KB |
| [Preparing and watching a Test run](decisions/test-run.md) — `run_test` expands, sends and shows the card and never starts a run, `test_status` is one read with the relay rule, and the benches that exist are the ones saved in the repo | 135 | 3.2 KB |
| [Resuming an interrupted Test run](decisions/test-run-resume.md) — `resume_test` prepares the rest through Core's resume route and shows the new run's card, never starts it, and a Core refusal is passed on as said | 148 | 2.6 KB |
| [Host-run studies and operator prompts](decisions/host-study.md) — `run_host_study`, `answer_prompt` that relays a person and never answers itself, a watch that stops for a waiting prompt, a prompt's `bench_config` shown and never resolved | 99, 100 | 4.0 KB |
| [A bench board by its own name](decisions/bench-board-forms.md) — `origin_board` on `declare_signal`, `probe_serial` on `validate`, `mem_read` and `core_state`; an older Core caught by reading back | 95 | 2.1 KB |
| [Hardware selection and identity](decisions/hardware-selection.md) — enrollment, mismatch alerts, the dev-bench identity cross-check, and why no tool here ever picks a physical board or port on a caller's behalf | 34, 35, 59, 60, 70, 84, 87 | 8.9 KB |
| [Running a build](decisions/build.md) — the generic per-project command, the process-tree kill on timeout, the cross-process build lock, named build variants, a commit range built from each commit's own module, a worktree session's build | 5, 75, 91, 103, 104, 106 | 7.1 KB |
| [What a build log keeps](decisions/log-capture.md) — what a truncated log keeps, how the drain reads a child stream, and the verdict a build answers with | 18, 65, 102, 128 | 5.9 KB |
| [`target.json` provenance](decisions/target-json.md) — the readable build-dir prefix, the descriptor file, the crate-owned hash, and `build_dir_name` on every `list-targets` row | 19, 69, 77 | 8.6 KB |
| [Bootloading](decisions/bootload.md) — `bootload`/`build_and_bootload` as their own tools, the `[projects.bootload]` DUT facts, and where the signed image is found | 80, 81 | 3.3 KB |
| [The flash offset a `bin` needs](decisions/flash-address.md) — `base_address` as config, not a per-call parameter | 42 | 1.7 KB |
| [Target discovery and selection](decisions/zephyr.md) — the Zephyr exception, what a call may name, and what a `static` project refuses rather than ignores | 12, 20, 21, 51 | 9.1 KB |
| [The session's desk](decisions/session-desk.md) — a call naming no project builds the firmware repo of the desk the session works on, asked of the desk service, else its published file by folder | 85 | 2.0 KB |
| [Finding the desk](decisions/desk-discovery.md) — the clients' one copy of the desk's config dir, data dir, token path, port and base URL in `embarch-core-client`; why the desk does not take the crate, and where chat's copy lives | 151 | 2.3 KB |
| [Finding `embarch.toml`](decisions/config-discovery.md) — one function in `embarch-core-client`: explicit path, `EMBARCH_API_CONFIG`, then the walk up through every ancestor; a named file that is missing is an error, an empty variable is unset | 152 | 2.3 KB |
| [What board.yml/app scanning trusts](decisions/zephyr-scan.md) — the retired SoC-override hatch, the uncached scan's cost bound, and the `app/`/`apps/` scan, and CPU clusters from `soc.yml` | 13, 22, 63, 86, 127 | 6.5 KB |
| [Reaching Core](decisions/core-link.md) — address resolution and artifact transfer | 11, 14, 15, 17, 26 | 3.9 KB |
| [The shared firmware-build crate](decisions/firmware-build-crate.md) — why `config`/`zephyr`/`resolve`/`build`/`json_out` left this repo for a sibling `embarch-ui` can reach, and the streaming build log that followed | 78, 79 | 4.7 KB |
| [Container mode](decisions/container-mode.md) — in the agent's container the client reads Core's address, token and fingerprint copy from its mounts, classed `Remote`; a person-scoped client errors | 153 | 2.5 KB |
| [The shared client crate](decisions/client-crate.md) — extraction, the stack, older-Core parsing, one WSL2 predicate, the retired mirrored `embarch-topology` types, and the two token scopes | 36, 37, 38, 58, 62, 72, 109 | 8.2 KB |
| [The client crate's types follow Core's additions](decisions/client-crate-types.md) — a Test run prompt's kind and answer value, `/status`'s `mode` and `keyid`, and its one `host_type_schema_version` read from either key | 137, 139, 150 | 4.2 KB |
| [The client crate's funnel and home](decisions/client-crate-funnel.md) — the one auth-and-send funnel, where the crate lives, and the token sent only after a verified challenge | 55, 66, 133 | 6.7 KB |
| [The bench lease client](decisions/lease.md) — the token in `EMBARCH_LEASE_TOKEN` through the one funnel, renewal inside the MCP server, a lease `409` told apart from the three others, and a session made to hold one | 90, 101 | 7.4 KB |
| [The study event stream](decisions/study-events.md) — `lagged` and a dropped stream as facts, fallback to polling, Core's wire read leniently, drift tests | 48, 49 | 5.7 KB |
| [The per-machine logfile](decisions/logging.md) — why this crate keeps its own rolling logfile, and why it is per-user | 43 | 2.7 KB |
| [What a study reads back](decisions/study-reads.md) — seals, schemas, the manifest, and the stream tools that replaced three fixed-channel aliases | 27, 28, 31, 33, 39 | 6.2 KB |
| [What a study flashes first](decisions/study-reflash.md) — reflash sequencing, three gaps in `run_study`'s own contract, and a bench version Core did not report | 40, 44, 105 | 7.8 KB |
| [The dev-bench pipeline](decisions/dev-bench.md) — outside `[[projects]]`, no longer constants, and the one route whose timeout is stated rather than inherited | 32, 45, 68, 131 | 5.0 KB |
| [The patch-series round trip](decisions/patches.md) — `patches export/import/regroup`: one scratch tree, fixes folded by blame, regroup proved by tree id | 92 | 3.6 KB |
| [The review-fold and restack family](decisions/stack.md) — `stack plan/fold/restack`: fixups by blame, backed-up autosquash, atomic leased restack, tree identity by git | 96 | 4.9 KB |
| [The served HIL guide](decisions/guide.md) — `guide hil` embeds a pinned copy in this repo; how a guide edit reaches the binary and what catches drift | 108 | 2.3 KB |
| [The report's PDF](decisions/report-pdf.md) — Typst as a library behind the `pdf` feature, lilaq and its imports embedded, one resolver whose root is the staged files, links refused, a reproducible PDF | 110 | 4.0 KB |
| [What a study tells Core about its build](decisions/build-claims.md) — `run_study` sends the project checkout's commit, dirty state and `west` version as claims, each only when read; a host study sends none | 111 | 3.3 KB |
| [`publish`](decisions/publish.md) — one function behind the tool and the subcommand, a folder setting with no default, the order of calls and the one file Core cannot yet serve, what the zip holds that this crate made | 112, 113, 114 | 4.9 KB |
| [A Test run's `publish`](decisions/publish-test-run.md) — one function tells a Test run's id from a Study's, one zip over every study run's files, a PDF organised by requirement, no notes, prose or `report.typ`, and what is not built | 144 | 4.6 KB |
| [A Test run's JUnit and OCP exports](decisions/publish-test-export.md) — mapped from `report-data.json` and each study's measurements by 06's table, one suite per bench, a skip is a gap unless not applicable or not selected | 145 | 2.6 KB |
| [`publish`, the oracle and revisions](decisions/publish-revisions.md) — the numeric-oracle listing is a lexical scan, a prose block's author is Core's scope plus a claim, a revision is built from the earlier zip and a swept run is republished from the earlier zip | 115 to 117, 126 | 6.4 KB |
| [`verify`](decisions/verify.md) — CLI-only, no config or Core, a public key not a fingerprint, "origin unattested", exit 0 is "no check failed" with partial checks named, the run-log chain and what is out of its reach, and check 2's step outcomes and numbers recomputed from the recorded reply | 118, 119, 120, 121, 140 | 4.8 KB |
| [`core-key`](decisions/verify.md) — decision 129: Core's key from its challenge, signature checked over a fresh nonce, no token sent, written nowhere |
| [`verify`'s checks 4, 6 and 9](decisions/verify-report.md) — the syntax-tree whitelist `publish` shares, the six ways a PDF number is admitted and the appendix's unsigned ones, report-data recomputed independently, packages hashed against the build's list | 122, 123, 124, 125 | 5.1 KB |
| [`verify` of a Test run's zip](decisions/verify-test-run.md) — told by `test-run.dsse.json`, every verdict recomputed through the shared crate, a step's recorded target judged alone and a row without one read both ways, an interrupted run named not checked | 146, 149 | 5.2 KB |
| [`export-audio`](decisions/audio-export.md) — a framed analog tap as 16-bit WAV from its raw block file, one file per gap-free segment, markers as cue points and labels, the study's declarations read from its JSON, a rate-less tap refused | 130 | 3.5 KB |
| [A Test report's limits](decisions/publish-test-limits.md) — each limit printed with its decision rule, `w` and `U`, and `verify` rebuilding both fields by test id and definition hash | 147 | 2.6 KB |
| [The person's `embarch/` writer](decisions/person-mirror.md) — one confined writer: fixed kinds and extensions, a fixed name set, no link followed, atomic by rename, nothing run; no caller yet | 132 | 3.4 KB |

**Decisions 31 and 33 are one decision under two numbers.** The commit that added decision 32 inserted it in the middle and **renumbered the entry below it from 31 to 33**, so every prose reference to `decision 31` written before that commit silently began pointing at a different entry. One entry owns both numbers, in [study-reads.md](decisions/study-reads.md) — which is why numbers are permanent here now (DOC-COMPACTION.md §5).
