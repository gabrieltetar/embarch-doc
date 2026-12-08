# embarch-atlas: design, the agent eval

**Status:** active, 2026-12-08. Split by mission from [design.md](../design.md), which stays the index. The detail is in the `embarch-atlas` repo's `DESIGN.md`, "The agent eval". Unresolved: [open.md](../open.md).

**The replay harness proves a lookup saves calls; the agent eval measures whether an LLM agent answers hardware questions correctly with the atlas.** The same question goes to a fresh headless session in each arm, and each answer is graded against ground truth read from the primary sources, never from the atlas. It lives in the repo's `scripts/` (`agent_eval.py`, `agenteval/`) for the replay harness's reason: it reads private transcripts and spends money, so it ships in no wheel and no agent can call it. Its tests use the PL-1 fixture and a stub in place of the CLI, so the suite spends nothing.

## Arms

- **A**, documents: the firmware repository at the atlas's pinned commit, the documents, and the pinned build's `.config`, `zephyr.dts` and `compile_commands.json`.
- **B**, the atlas: A plus the atlas folder, its MCP lookups without `near`, `product` and `chain`, and `MAP.md` and the `atlas-use` skill text injected into the system prompt, so a run does not depend on which memory files a stripped session loads.
- **C**, neighbours: B plus those three organizer lookups, offered through their tool descriptions alone.
- **C2**: C plus one system-prompt paragraph naming the three and when to use them, run only when asked.

An arm that is not ready refuses the whole run before any session starts, naming each missing piece, and every run checks the lookups its session was really offered.

## The golden set

One JSON Lines file per atlas, one question per row (`schemas/golden.schema.json`): nine kinds (`pin-net`, `part-value`, `datasheet`, `dt-kconfig`, `circuit-purpose`, `supply`, `cross-board`, `unknown`, `change-impact`), a difficulty, the grader and its expected value, a truth sentence, cites each naming how it was verified, a basis, the one bench check that would settle it, and a leak class: `none`, `repo` (a comment in the repository states the answer, as a board file written with the atlas's help does), `source` (the repository is the primary source), or `repo-contradicts`, a trap where the repository states a wrong answer. The loader refuses a set, naming every problem by line; warns when fewer than one question in ten has no answer and when no question is a trap; and prints the sha256 that freezes the set, which every run records. **A client's golden set stays local, beside that project's atlas**; the repo holds twelve invented PL-1 questions.

## Grading

**Deterministic graders** give `correct`, `wrong` or `abstained` for each answer type: pins normalised to port and number, nets, numbers with SI and RKM units within a tolerance, strings by accept and reject patterns, bytes, booleans, a choice, sets, maps of named values, and the literals `unknown` and `none`. **Only a judge question** (what a circuit is for, a change's impact) goes to an LLM, which judges rubric points, never the answer, quoting the answer for each point met; the verdict is computed from the points, judgements are cached, and a second model judges every tenth run again and every run whose repeats disagree. Every arm ends its answer with one fenced JSON block (answer, items, value, unit, confidence, cites, the provenance label it rests on, basis). Per run: the verdict; **wrong and confident**; **wrong under a trusted label** (a `deterministic`, `llm-verified` or `engineer-declared` label a lookup really printed); **unknown when unknown**. `grade` regrades stored answers against the set as it is now, at no model cost.

## The sandbox

The agent must not read the golden set, the real atlas in arm A, sibling checkouts holding newer board files, or earlier transcripts. **A view, not a copy**: a template repository holding only the pinned commit, mounted at the firmware repository's own path inside a user, mount and PID namespace, with the documents read-only, the atlas an overlay of its own in B and C, `/tmp` the run's, and every hidden folder and file an empty mount, so every write lands in the run's layer and the real folders are never touched. **An audit, always**: every path the transcript's tool calls touched is listed, and one under a hidden root or outside every allowed root marks the run escaped. `probe` checks each arm's sandbox with no model call; `run --dry-run` prints the exact command, the sandbox plan and the estimated cost, and starts nothing.

## The runner and the report

One run is one question, one arm, one model, one repeat and one fresh `claude -p` session: no settings sources, a strict inline MCP configuration, four tools plus the atlas lookups in B and C, a spend cap and a wall time. Runs are interleaved in a seeded order, three at a time. A rate limit stops the runner and is not an attempt; at the configured share of the login's quota, 80 %, no new run starts; `runs.jsonl` is append-only, so a restart resumes; an invalid run is rerun once. `report` prints the spend against the estimate; per arm and model **E1**, correct over correct, wrong and abstained, the wrong classes and the **E2 bypass rate**, by-hand reads of PDFs, netlists, `.config` and `zephyr.dts` over those plus atlas lookups, on questions the atlas covers; then kinds and difficulties, the paired change per question, the no-leak subset and the traps, unknowns, dollars and seconds per correct answer, and repeat agreement. **`--public` keeps numbers and question ids only.**

## The first run

One private atlas, 87 questions, two repeats, two models (Sonnet 5.5 and Opus 5.5), arms A, B and C, and C2 on ten questions once: 1,064 final runs, 1,078 attempts, $74.21, 0.26 of the estimate [measured 2026-12-07].

| Arm | E1, Sonnet | E1, Opus | Wrong under a trusted label | E2 bypass | Median $ a run |
|---|---:|---:|---:|---:|---:|
| A, no atlas | 80.5 % | 97.7 % | 0, 0 | 100 %, 100 % | 0.033, 0.105 |
| B, the atlas | 92.0 % | 95.4 % | 7, 3 | 15 %, 19 % | 0.028, 0.072 |
| C, the organizer's lookups too | 91.4 % | 95.4 % | 5, 5 | 14 %, 16 % | 0.029, 0.068 |

Pairs read Sonnet, Opus.

- **The atlas lifted the cheaper model from 80.5 % to 92.0 %**, at a lower median cost a run and 9 seconds a correct answer against 16; the largest gains were circuit purpose and part values. On the no-leak questions, whose answer the repository does not state (82 runs a model), it went from 78.0 % to 90.2 %.
- **The stronger model was at 97.7 % without it**, and 95.4 % with it; on the no-leak questions, 96.3 % and 90.2 %. Over both models, A to B fixed 26 paired runs and broke 10.
- **The atlas brought wrong answers under a trusted label**, 7 and 3 in arm B, against the stretch's E1 bar of none.
- **The organizer's lookups were never called**: `near`, `product` and `chain` had no call in arm C's 348 runs, which offered them through their tool descriptions alone, nor in C2's 20 runs, whose system prompt also named them. So B and C differ by nothing an agent used: 8 runs fixed, 9 broken.
- The same verdict in every repeat held on 92 to 98 % of questions, except Sonnet without the atlas, at 78 of 87, under the 90 % that asks for more repeats.

**A rerun is pending** ([open.md](../open.md)); these are the first run's numbers.
