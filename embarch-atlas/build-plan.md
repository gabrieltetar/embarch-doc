# embarch-atlas 1.0: the build plan

**Status:** active, 2026-12-28, the owner's call. Built from [spec.md](spec.md).

**Read**: the contract, rules, server, hooks, gates, plugin branch, readers and importer, some in part. **Not read**: any private result; the brief says which gates are red. **Run**: the tests, on throwaway copies of the local join `design-search/pass-through` (`dbb13dc`). Six fail: three also on `main`, three harness sandbox tests for a reason I did not find.

**S** = `design-search/disputed-pads` (store, readers, tracer), **V** = `design-search/index-cache` (server), **H** = `design-search/grader-forms` (harness), **G** = `feature/suite-agent-layer` (plugin). "Pn" is the package in §3 that finishes a row.

## 1. What exists against the spec

| Spec | Exists | State | Check |
|---|---|---|---|
| §1 six planes | S `factstore/data/contract.toml` 2.6.0 | kept; features, interfaces, modes, groups never filled (P2) | import test per kind |
| §1 one chip model, four bindings | S `readers/` | kept; kept: Zephyr, `nrf5`, `stm32cube`, `cmsis` | one pin question on each binding |
| §1 plane of any commit or tree, on request | S reads a finished build; main builds Zephyr only | **missing** (P4) | push and pull give the same bytes |
| §1 a refused store is never served | S `store.check`; V never calls it | changed (P4) | a broken store ends "not covered" |
| §1 a covered plane holds its facts | S `_dropped_errors`, registers and fields only | changed: every kind (P1) | drop a kind, the check fails |
| §1 index rebuilt byte-identical | V `serve/cache.py`; tests compare answers, not bytes | changed (P4) | build twice, compare bytes |
| §1 provenance; inferred values `proposed`; no rule on `proposed` | S readers, `rules.run` | kept | existing tests |
| §1 label computed by code | V `answer.label_reply`, a seventh tool behind a switch | changed (P6) | §5 |
| §1 drafts to a worklist, the engineer confirms | S `bridges.py`, declarations file | changed: one worklist (P8) | an uncited draft is refused |
| §1 freshness per fact | S `store.marks`, V `serve/fresh.py` | kept; findings print none (P8) | edit a file, the row reads stale |
| §1 correction rate per predicate | none | **missing** (P8) | a correction is counted |
| §2 predicates as data: domain, range, inverse, writer | main `ontology.toml` (no writer); S has typed fields only | changed: one list in the contract (P1) | an outside claim is refused and logged |
| §2 walks run in code, named | V `serve/walks.py`, five walks | changed: steps name predicates (P5) | at most two calls per multi-hop question |
| §2 every hardware answer prints its walk | V: `about`, `net` only | changed: the others too (P5) | one test per lookup |
| §2 end states, miss log, footer, paging; D8 | V `serve/answer.py`, H | kept | existing tests; paid runs |
| §3 one ledger, both sides cited, not-run listed | S `rules.py`: three rules plus bridges | kept, more rules (P8) | D11 |
| §3 key: rule, configuration, fewest addresses | S adds image, field, setting, maybe a net's name | changed (P1, P8) | rename a net, the key stays |
| §3 configurations, `fixed` | S rules handle it; the importer writes one configuration, no base | changed (P2) | a confirmed rework turns a finding `fixed` |
| §3 waivers, severity | main `waivers.py`; none in S | **missing** in the store (P8) | a changed premise ends the waiver |
| §4 six lookups | V lists eleven; the harness can filter them | changed: only six exist (P5) | tool list test |
| §4 engineer's answers relayed | S reads a declarations file | changed: a command, not a seventh tool (P8) | an answer without a basis is refused |
| §4 blocked calls | main `steer.py`; V `serve/hook.py`; G hand-build rule | changed: `steer.py` on the store (P7) | event fixtures per spec row |
| §4 token budget | V, for the map only | **missing** (P5); six definitions take 4.2 KB, eleven 7.4 KB | a size test that only goes down |
| D1 to D5 | H `gates.py` | bars changed (P9) | paid runs, §6 |
| D6, D7 | H, on the label the agent writes | changed (P6, P9) | replay, then paid runs |
| D9 | main usage log | after the switch | 20+ real sessions |
| D10 | S marks; V picks a store by commit only | changed (P4) | edit, ask, build, ask |
| D11, D12 | S `score.py`, `cost.json`; H `cases.py` | kept | case runs; score table |

**Left out, no statement needs them**: `files-first`, `review-sheet`, the SQL lookup, the imitated old surface, the losing switches.

## 2. Where a prototype disagrees with the spec, which wins

1. The server lists eleven lookups, not six.
2. The label is an extra tool, and the server tells the agent how to label. The agent must never write it.
3. The harness grades D6 and D7 on the agent's own label.
4. The harness has no "level" for D1 and D3, and asks D2's 30 % of Opus too.
5. The server loads a store without checking it.
6. All stores at one commit are served mixed. The spec wants one per firmware state.
7. Finding keys carry image, field and setting, and can move with a net's name.
8. Two of the six lookups print a walk; the spec wants all that return a hardware fact. The power walk guesses roles from pin names, not claims.
9. The prototype hook denies once per kind of file, and one old miss opens every read. The spec denies each call once.
10. Findings print as plain text: no freshness, and no label can count them.
11. The prototype hook misses web fetches, `.ioc`, init code and hand builds.

## 3. Work packages

**P0 and P1 run alone.** P2 to P9 then run in parallel; no two own the same file. P1 first splits `findings` out of `lookups.py`.

| # | Scope | Owns | Reuses | Accepted when | Size |
|-|-|-|-|-|-|
| P0 Join | one branch, `atlas-1.0` (§4) | the whole repo, briefly | S, V, H, G | only `main`'s own test failures remain | S |
| P1 Contract | contract 3.0: predicates, key, label and ledger formats, worklist, corrections | `contract.toml`, `schemas/`, `store.py`, `cli.py`, `hooks.json` | S, `ontology.toml` | contract tests on an invented fixture | M |
| P2 Hardware import | configurations, reworks, product records, old answers, the popup fix; a second look that can verify one disputed pad (`proposed` to `llm-verified`), which today covers document records only | `hwimport.py`, `bridges.py`, `smartpdf.py`, `geom.py`, `pinnames.py` | S, main `rework.py` | each record of an old atlas is held or listed | M |
| P3 Readers | the four readers on contract 3.0, with the `emulator` branch | `readers/` | S | same bytes twice, per binding; needs held no lower than today | M |
| P4 Firmware states | load a build, build a commit, pick the state, check, cache, evict | `states.py` (new), `load.py`, `build.py`, `serve/{stores,fresh,cache}.py`; `atlas_load.rs` in `embarch-api` | main, V | D10 by script on each binding; push equals pull | L |
| P5 Surface | six lookups, walks on predicates, map, budget | `serve/` except P4's, P6's and P8's files | V with `byhand` | protocol tests; nothing the store holds is out of the six's reach | L |
| P6 Label | §5 | `label.py`, `labelhook.py` (new) | V `answer.py` rules | §5's tests | M |
| P7 Blocking hook | the spec's four rows, the exemptions, the logged override | `steer.py`, `plugin/rules/` | main, G | fixtures: blocked once, repeat passes, build denied always | M |
| P8 Mismatch | rules, waivers, severity, freshness, worklist, corrections | `rules.py`, `serve/findings.py`, `waivers.py`, `relay.py` (new) | S, main rules that meet a statement | no fewer mined cases raised by script | L |
| P9 Harness | bars as in the spec, computed label, calls per question | `scripts/agenteval/` | H | stored runs regrade, each changed verdict explained | M |
| P10 Tab, chat | the UI design thaws first | `embarch-ui`, `embarch-chat` | none assumed | the tab and the agent give the same answer | L |
| P11 Translation, build, update | two designs thaw first | `skills/`, the document pipeline | main | one atlas from nothing, one update, both costs printed | L |
| P12 Switch | §4 | `install.py`, docs, removal of old code | all | install, go back, install again | M |

**Inputs from work in flight**: no-connect facts in the lookups, and crossing multi-channel parts from cited pairing records. P0 takes both.

**Order**: P0, P1; then P5, P6 and P4's Zephyr part (milestone 1), the rest of P2 to P9 beside them; P10 and P11 after run E2; P12 last.

**Milestone 1: one Zephyr project answers with an honest label.** From an existing translated atlas and one finished build, it makes a checked store, serves the six lookups, and shows the computed label after each answer. That alone tells an engineer how far to trust an answer. It runs from the branch, in one project, beside the old atlas. **Test, end to end**: on the invented fixture, load a build, ask over the real protocol, feed the hook events, read the label; then edit a file and see it stale. No paid run.

## 4. Joining, switching, going back

**Until the switch, `main` takes fixes only**; all else goes on `atlas-1.0`.

1. Land the spec branch in `embarch-doc`, when the owner asks.
2. Tag the ends of S, V and H and keep the tags. The harness reads old commits (`cdd555a` for the contract), lost if the branches go.
3. Start `atlas-1.0` from the local join of S, V and H, once its owner finishes it. Make it linear then, and compare trees.
4. Join G; it merges cleanly. Its hand-build rule needs `embarch-api hook`, still on a branch of that repo; that lands first.
5. Take the popup fix (`fix/emb-707-708-schematic-outline`) by hand in P2: it conflicts in `smartpdf.py`.
6. Bring over `main`'s fixes.

**Users and stores.** The new store goes beside the old files, which never change. The importer already reads the old translated documents, netlists and pin names, so no page is translated again. P2 adds old answers and reworks, P8 waivers. What the store cannot hold is listed.

**The switch, in one sitting, when the owner asks**: tag the old `main` of each repo; land `embarch-api`, the atlas, the tab, the chat, then the docs. The `mcp` and `load --build-dir` commands keep their names, so project settings and the build tool keep working. P10 settles what replaces `graph.json` (tab) and `refs --json` (chat).

**Going back**: check out the matching tag in each repo, run the installer, reinstall the old plugin. Answers given since the switch are listed, not converted. Go back when a wrong answer under a trusted label is not fixed at once, or lookups fail in real sessions.

## 5. The computed label

**Proposal: two hooks shipped by the plugin, and one function.**

1. The server records what each reply printed: addresses, pages, provenance, freshness. The reply's footer carries the record's id.
2. A hook after each atlas call adds that record to the session's ledger. The server cannot: it is never told the session.
3. A hook at the end of the turn finds the addresses and pages in the final message and calls `label.py`. The engineer sees one line: label, stale files, and any cite never printed.
4. The rule is the spec's: the weakest cited row, if every cite was printed; else `llm-unverified`. A walk hop with no row takes its walk's weakest row. No cite, or no ledger, gives `llm-unverified`. No atlas call, no line.
5. The harness runs `label.py` on transcripts, so D6 measures what engineers see.

**Tests**: cites printed, not printed and mixed; page cites; a subagent's lookup; two sessions at once; a resumed one. **Try first**: that the after-call hook receives the reply's text. The documentation gives hooks a session id, the last message and a line shown to the user; I tested none of it.

**Alternative: a skill step.** The agent runs `embarch-atlas label <cites>` and copies the reply. Not recommended: the agent writes the label, can skip the step, and pays a turn each time.

## 6. Paid runs

None is started. None needs the owner's yes on its cost: the budget is 85 % of the weekly limit (owner, 2026-12-28), and the cost is reported afterwards. On record: the search's confirm rounds cost $340 and $210, its vault run $81 for 1,120 runs. The confirm questions have judged this design in two rounds, so E3 measures 1.0 against known questions, not unseen ones.

| Run | When | What | Decides |
|---|---|---|---|
| E0, free | P6 and P9 done | stored runs regraded | D6 and D7 under the computed label |
| E1 | milestone 1 and P9 | tune split, Zephyr, Sonnet, one repeat | whether the new surface is as good as `byhand` |
| E2 | P2 to P8 done | tune split and cases, four bindings, Sonnet, one repeat | D2, D3, D6 and D11 before P10 and P11 |
| E3 | 1.0 candidate | confirm split and cases (the owner allowed another run on it, 2026-12-28), both models, two repeats, with no atlas and the frozen design | every gate but D9 and D12 |

### After E3: the next scoring (2026-12-30)

E3 was red, so the switch is blocked. The fixes since then were made and rerun on the tune split only. Next, in this order; steps 1 to 3 can run beside step 4.

1. **D7's exemption in the harness.** A question whose key says the sources do not answer it leaves D7's count. The key decides, never the answer: a run that wrongly says "unknown" still counts. Everything else about D7 stays. **Done** (atlas-1.0 e09ea7e).
2. **The tools always loaded, or not.** The harness gets a config key for it, on by default. Then the tune split of all four samples runs both ways at one commit: both models, two repeats. Off wins only if, on both models, median tokens fall, accuracy is no lower beyond D3's spread, and runs without an atlas call do not rise. Otherwise it stays on. The owner sees the numbers before a change. **Done 2026-12-30: it stays on.** On against off, 192 runs each a model: median tokens 41.8k against 50.9k on Sonnet, 54.0k against 62.4k on Opus; correct 181 against 180, and 184 against 186; runs without an atlas call 14 against 42, and 5 against 10.
3. **Notes on every schematic sheet are read at translation**, checked on tune. Then the candidate commit is frozen. **Done 2026-12-30** (atlas-1.0 7d86d21, frozen as tag `atlas-1.0-e6-candidate`). All 32 scored tune cases, before against after, 64 runs each a model: right 27 against 31 on Sonnet, 37 against 39 on Opus, a gain small enough to be chance; median tokens 196k against 232k, and 725k against 761k. The case it was made for went from 0 to 2 of 4 runs: the note now reaches the model every time, and the misses are the model not calling the difference a mismatch. Questions, 192 runs each a model, did not move: 181 against 178, and 184 against 186; trusted-wrong stays 0.
4. **The new set, E6.** Same four samples, about as many questions and cases each as the confirm split, the same mix of kinds. Writers work from the sources alone: no atlas output, no earlier runs. A separate checker proves every key against a page, line or file, and marks repeats of older questions; wrong, unsure and repeated rows go before the first run. The set is sealed and its hash recorded. Only ids and counts leave the writers and checkers. **Done 2026-12-30**: 239 questions and 63 cases in the four samples (60, 60, 59, 60 and 29, 8, 15, 11), against 240 and 60 in the confirm split; sha256 of the list of the files' hashes `79abcfaf1f09816822441daddcbe398982f3b645923b60b8df94b7a03d1dfab3`. Every row was proved by a checker who first answered the questions without the key; of the 407 questions and 120 cases written, 117 and 51 repeated older rows and went, as did every wrong or unsure row; spare rows were then cut by a rule fixed beforehand. A second checker then went over 73 of the questions and all 29 cases of the largest family, and a sample of the other cases: 1 question wrong, 2 cases unsure, all removed, so a few undetected wrong keys are likely among the rest. Two things differ from the confirm split, so E6 compares arms with each other and not with E3: more answers are stated nowhere in the firmware repository (168 of 239, against 128 of 240), and the pairs of sources differ in two samples. One family has 25 or more cross-side cases (28); in the others D11 is reported.
5. **E6 runs once**, on the frozen commit: both models, two repeats, with no atlas, with the candidate, and with the frozen design on the cases. No fix is made from its questions. **Done 2027-01-01: red, so the switch stays blocked** (1,912 question and 588 case runs, $348 with the judging; the frozen design ran on the 21 cases that have a frozen atlas).
   - **Passed: D6** in all four, red in all four at E3: no wrong answer under a trusted label. Only 64 of the 637 answers D7 counts carried a label better than `llm-unverified`. **D1** in three samples of four; in the fourth Opus used 10 % more tokens.
   - **Red: D2** in all four. On Sonnet a correct answer cost 14, 20, 0 and 20 % less, against the bar of 30 %; on Opus 11, 13 and 12 % less, and 4 % more in the fourth.
   - **Red: D7** in all four: 474 of 637 answers cite an address (78, 81, 53 and 86 %).
   - **Red: D4** in all four. **D3** is red in two samples and level in two. Without the atlas the models were already right on 96 to 100 % of the paired questions, so there was almost nothing to gain: on those pairs the atlas arm was right 451 times against 456 of 470 on Sonnet, and 457 against 460 of 462 on Opus.
   - **Red: D11** in the one family with enough cases. Against no atlas: 25 against 26 of 56 on Sonnet, 39 against 32 on Opus. Against the frozen design, on 24 pairs a model: 10 against 11, and 15 against 16. The other three, reported only: 32 of 47 against 30 of 48, 19 against 22 of 28, 8 against 8 of 8.
   - D5 and D8 stay under 50 pairs, D10 has no question and D12 no score, so they are reported.

A family with under 25 cases has under 50 pairs a model, so its D11 is reported, not passed.

### After E6: aim at what the models miss (owner, 2027-01-01)

The switch stays blocked. E6 left almost no room to gain accuracy on its questions, but without the atlas the models found only 52 % of the mismatches in one sample and 63 % in another. All work is on the tune split; E6's set is used up and no fix comes from it. In this order:

1. **Where the models fail without the atlas**, counted from the stored tune runs, by kind of question and case: mismatches and harder questions first. New tune rows are written only if the stored ones are too few to tell. **Done 2027-01-01**, from the stored case runs and a new no-atlas run of the 96 tune questions; two repeats a model in both.
   - **Mismatches are where they fail.** Of the 32 tune cases they found 23 of 64 on Sonnet and 33 of 64 on Opus. In 68 of the 72 missed runs the report met none of the required points: the models do not misjudge the mismatch, they hardly ever raise it.
   - **A design document on one side is the hard kind.** Datasheet, product spec or BOM against the schematic or the firmware: 8 of 42 on Sonnet, 14 of 42 on Opus. All other pairs: 15 and 19 of 22.
   - **21 cases were missed in at least half of their four runs.** 9 set a value against a datasheet's rule, 5 turn on a part or path that is not there, 3 need the USB standard, 2 the product's or panel's specification, 2 are firmware against itself.
   - **Questions are near the ceiling.** Right: 166 of 192 on Sonnet, 182 of 192 on Opus. Only 11 of the 96 were missed in at least half of their runs; 4 of those ask what the sources do not say. One run was invalid and counts as missed. Multi-hop is the weak kind on Sonnet, 45 of 56; on Opus it is 54 of 56.
   - **Picked for step 3: all 32 cases, both arms run anew**, the 21 reported on their own. Rows picked because the no-atlas arm missed them make the atlas look better than it is, so the stored no-atlas runs cannot be the comparison. The atlas was also fixed on these cases, so new tune cases of the missed kinds are written beside them, and no fix is made from those before they have run. The 11 questions are too few to gate on, so they are reported.
2. **Why runs skip the atlas**, on tune: in E6, 52 of 240 runs of one sample never called it. Then a fix, measured on tune. **Done 2027-01-01.**
   - **It is questions about the firmware's configuration and code**, where a grep finds the answer. Skipped runs are as often right as the others: what is lost is the address, so gate D7, not accuracy. The other skipped runs ask what only a bench can measure, and D7 leaves those out.
   - **The atlas had no image of the firmware asked about.** All 52 skipped runs of E6 read an example of the STM32Cube sample that was not loaded: 43 never built, 9 built. Of that sample's 75 D7 misses, 51 are on examples never built and 19 on built ones not loaded; where the image was loaded, 19 of 19 cite an address.
   - **The hook's hint works when it is given**: 78 of 79 hinted tune runs then asked. It was silent for a search of a folder, and for the copy of a build the harness places, whose paths the harness rewrites. In an engineer's session the second does not happen.
   - **Fixed**: the hint covers a search of a build folder and of a header folder; the harness tells the hook its copy's hash; all 37 built images of the sample are loaded, not 13.
   - **Measured on the two samples the fix touches**, two repeats a model, before and after. Answerable questions with no atlas call: 14 to 1 of 136. Answers that cite an address: 116 to 132 of 136. Right: 186 to 185 of 192. Median tokens: Sonnet 36.9k to 29.7k and 44.3k to 47.3k, Opus 59.5k to 62.8k and 59.3k to 66.2k.
   - **For step 4**: a question about firmware that was never built is outside what the atlas holds, and no hint changes that. Either D7 leaves such questions out, or a new sealed set asks only about built images.
3. **Does the atlas gain where the models fail?** Both models, with and without it, on the rows step 1 picked. No gain: stop, and tell the owner.
   - **The rule, fixed before any result.** The new cases decide, because the atlas was fixed on the 32 stored ones; those are reported beside them, and so are the 21. *Gain*: on the new cases the atlas arm finds more on each model, and a permutation test over the cases, both models together, gives p of 0.05 or less, one-sided. *No gain*: over both models together it finds no more than the other arm. Anything between is reported as unclear, and the owner decides.
   - Each new case is proved by a second agent before it runs; wrong, unsure and repeated ones are dropped. Writers and checkers see nothing the atlas made, and the session that runs the cases learns only counts and ids until they have run.
4. **New bars, proposed to the owner.** The bars in the spec hold until the owner approves others.
5. **Only then a new sealed set**, written and checked as E6's was, and run once.

## 7. Risks

- **D6 may stay red**: no label catches a wrong conclusion from right rows. Each known wrong answer becomes a bug with a test, in P2, P3 or P5.
- **The leading surface changes**: no label text, more walks printed. E1 is there to catch a loss.
- **D2 on Sonnet has no known fix.** Fewer calls may help; nothing shows they reach 30 %.
- **Non-Zephyr builds.** Today the build tool hands over, and the old atlas builds, Zephyr only. P4 must cover the others.
- **P10 and P11 are not designed**, so their size is a guess.

## 8. The owner's decisions (2026-12-28)

1. **Every red gate stops the switch.** If only D2 on Sonnet is red at E3, the owner decides then.
2. **A firmware plane** comes from every build by EmbArch's tool; the atlas itself builds only a commit someone asks about, never a dirty tree.
3. **Bare CMSIS is a binding**; the spec names it.
4. **The atlas keeps its git-excluded folder** in the firmware repository; the spec says so.
5. **The UI, build and update designs thaw** after E2.
6. **1.0 was scored on the confirm questions** at E3, and failed. The next scoring, E6, used a new held-out set (owner, 2026-12-30; replaces "there is no second set") and failed too (2027-01-01, §6).
7. **A signal crosses a part with an enable pin**, and the answer prints the condition.
8. **After the red E6, aim at what the models miss** (2027-01-01, §6): no switch, and no new sealed set before the owner approves the bars.
