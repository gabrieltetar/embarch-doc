# Review: Zephyr and its modules in the atlas

**Status:** draft, 2026-12-08. The Claude Fable critic and red team's review of [01-design.md](01-design.md) (`design.md` below), merged into [the proposal](../../embarch-zephyr-platform-proposal.md). §6 is the build spec the build follows; the owner answered §7 on 2026-12-08 ([README](README.md)). The body uses invented products. Evidence read in two real workspaces stays outside this repo: V1 to V8 below, and the design's E-numbers, point there.

## Resume

Done. Decision: champion with amendments. Eight blockers (§5), all answered in the final spec (§6, 21 units). Six gate questions (§7). Nothing left for the critic. One side effect of my own measurement is recorded in the local section (V3).

## 1. Rubric (written before reading the design)

Each test is pass, partial or fail. R1 to R4 are gates: a concept that fails one cannot be champion without an amendment that makes it pass.

| # | Test | Source |
|---|---|---|
| R1 | **Truth.** The atlas of a commit describes the platform that commit pins, or its stamp, MAP.md and every answer say plainly that it does not, and name each project that differs. No silent path: an unknown is `unknown`, never `exact`. | "How are different Zephyr versions handled"; brief, the silent case |
| R2 | **No write in the engineer's tree.** Clones, refs, branches, `.git` metadata (worktree registrations, `FETCH_HEAD`, config, packed-refs, gc), the workspace's `.west/`, build folders and the working tree are never written. | brief A; owner's answer 1 |
| R3 | **Buildable on atlas `4dd71d3`.** Each unit names the functions it changes, and they exist as described; no unit depends on a west or git behaviour nobody has run. | brief, "read it pinned" |
| R4 | **Feasible on the two real workspaces.** Disk and time measured, not estimated; old revisions local or the fetch cost stated; a failure mode when the revision cannot be had. | brief; owner's answers |
| R5 | **Owner's answers honoured.** Missing revisions are fetched into the atlas's own cache; the last two workspaces are kept, older ones removed, and the stamp says so. | brief table |
| R6 | **Stable across rebuilds.** Same commit and same platform give the same stamp fields, entity IDs and MAP.md lines; nothing keyed on a path, a time or a cache state. | atlas invariant |
| R7 | **Which Zephyr is this answer about.** An LLM agent and the engineer can both tell, from MAP.md's head, from a lookup, and from the UI, which Zephyr version and which exactness an answer rests on. | "How is Zephyr represented" |
| R8 | **B complete.** `sw:zephyr` and one entity per module, with version, revision and manifest status; MAP.md headline; MCU panel row; lookup; diff opening with "platform moved", binding differences for the board's compatibles, findings attributed to the bump. | brief B |
| R9 | **C complete and bounded.** One decode table keyed by version range; a rule for a property its binding no longer declares, firing before a build fails. | brief C |
| R10 | **Patches.** `patches.yml` patches are applied exactly once on the atlas's trees, the applied set is part of the identity, and a patch that does not apply is a named state. | owner's west-patch rules |
| R11 | **The app's own module.** Drivers, boards, bindings and Kconfig of the firmware repo come from the commit's tree, and the atlas proves it rather than assumes it. | brief, the known trap |
| R12 | **Simplicity.** No mechanism the simpler option gives for free; staged so that A's truth-telling lands without the store. | owner's rule "less code wins" |
| R13 | **Size.** MAP.md stays under its cap with the platform line and section added. | the cap broke twice |
| R14 | **Tests.** Every unit has an invented-fixture test that fails before and passes after, with no client noun. | protocol §6 |

## 2. Scores

Scored as written, before amendments. P pass, p partial, F fail. "V" numbers point at the local evidence section.

| # | Locked platform (C2+C10+C5) | Workspace per commit (C1) | Lock in the repo (C8) |
|---|---|---|---|
| R1 truth | p: the proof is right in idea; three paths can still build the wrong tree silently (X3, X5, F1) | p: same resolution, same holes | P from the first lock on; F for all history before it |
| R2 no write | p: claims none, but the recipe touches the engineer's object files (X4) and the thin workspace links to their clones | F: a registration in the clone's `.git` per tree | F by design: a committed file, though by an explicit verb |
| R3 buildable | p: `run_build`, `stamp`, `workspace_drift`, `rel_bases` are as described; the gate unit cannot run (X1); one cited section does not exist (X6) | P | P |
| R4 feasible | p: disk and materialise time measured; the hash step was not, and is 16 s cold for Zephyr alone (V2); fetch size unstated | F on a workspace of shallow clones: no older revision is local (V5) | needs one of the other two as its build route |
| R5 owner's answers | P | p: needs the mirror as a second mechanism | not addressed |
| R6 stable | p: an atlas-made commit, `fetched[]`, `evicted[]`, disk and seconds in MAP.md all vary between rebuilds (X7, F2, F3) | p: dirty worktrees, same stamp fields | P |
| R7 which Zephyr | P: `src:` line, `platform` lookup, headline, fork field | P (shares the model) | P |
| R8 B complete | P | P | P |
| R9 C complete | P | P | P |
| R10 patches | p: order and hashes covered; west's own skip rule is not, so the atlas can fail a patch west would skip (F1) | p | P |
| R11 own module | p: asserted in A6, but paths are compared without resolving links | p | p |
| R12 simplicity | p: honesty (stamp, `mixed`) is ordered behind the store | P | P |
| R13 MAP size | F: a section that can never be dropped, blocks in the head (X7) | F (same B) | F (same B) |
| R14 tests | p: A3's fixture contradicts itself; A2's cannot see X4 | P | P |

## 3. What the rejected options get right

**Worktrees directly in the engineer's clones (C1), at its strongest.** It is the owner's own first wording. It is what the atlas already does to the firmware repo on every build (`build.ensure_worktree` runs `git worktree add` there), and the hook already lives in that repo's `.git/hooks`. The engineer makes sibling worktrees of Zephyr by hand in a real workspace (V6), so a registered worktree is a thing they know. Git does everything: tags are visible, `git describe` prints what the engineer's build prints, there is no alternates file and no second object store. About fifty lines of code. With entries named by content instead of by commit it would share trees as well as the store does.

**Why it still loses.** (1) All fourteen clones of one real workspace are shallow with a single commit (V5): no older revision can become a worktree there, so the mirror is needed anyway and C1 becomes two mechanisms. (2) One real Zephyr clone already carries a stale, prunable worktree registration left by an agent's scratch folder (V6): the residue is observed, not hypothetical. (3) A patched worktree is dirty by design, so git's own cleanliness check proves nothing and the tree-hash machinery is needed regardless. (4) `git worktree add` takes locks in the clone's `.git` and can collide with the engineer's own git command. The amendment below takes C1's real virtue, no alternates file and no second repository to keep healthy, without its registration.

**The lock in the repo (C8)** is the only concept that makes a branch-pinned project or a separate manifest repo exact. It stays optional and last, as the designer placed it.

**Read the platform from build outputs only (C4)** was folded in as the ledger. It deserves more weight than the design gives it: after a build, "every file this image read has the blob the commit's lock says" is a stronger and cheaper proof than whole-tree equality, and it is immune to a tree that moves during the build. The amendment uses both: the tree hash routes the build, the ledger proves it.

**A container (C3)** is the only answer to "the SDK this old Zephyr wants is no longer installed". Rejected rightly for now; its question survives as F9.

## 4. Decision: champion with amendments

The locked platform stands: lock, content key, tree-hash proof, store, ledger, `sw:` entities, the preview. No rework is sent back. Eight amendments are blockers and are applied in §5:

| # | Amendment | Passes |
|---|---|---|
| AM1 | Store entries are **plain trees**, checked out from the same index that produced the expected tree hash. No worktree, no commit made by the atlas, no alternates file. The engineer's object directory is passed per command, for reading only | X2, X4, F2, F4 |
| AM2 | **No git command that can write an object runs with the engineer's object directory visible.** The workspace tree hash is computed from the clone's index and `HEAD` tree plus hashes of changed files, with no object written | X3, X4 |
| AM3 | **The build route is proven after the build**, never assumed: the Zephyr base and module list in the build's own cache equal the plan, and the ledger holds no file from a tree the plan replaced; otherwise no atlas | X5 |
| AM4 | **Honesty ships before the store.** Lock, tree hash, stamp, `mixed` and `status` land first with today's in-place build; the store follows | R12 |
| AM5 | **The gate is a script on a real Zephyr, run by the owner's session**; builders test against a stub `west` | X1 |
| AM6 | **A lookup never opens a platform file by path without checking its blob against the ledger** | X6 |
| AM7 | **MAP.md gains one line, plus one more when the build is not exact.** No section, no block, no disk size, no seconds, no workspace state | X7 |
| AM8 | **The stamp separates what the atlas is from how this run made it**: `platform.run{route, manifest, fetched, evicted}` is excluded from identity and diffs | F3 |

## 5. Red team: six months on

Ranked. **X** blocks the build. **F** is fixed during the build, in the unit named. **L** is later.

### Blocks the build

**X1. The feasibility gate cannot run.** Unit A3's fixture is "a ten-file fake Zephyr" that "builds a native_sim hello app": a real `west build` needs a real Zephyr. The pass's hard rules also forbid `west` for builders. As written the gate is either skipped or faked, and everything after it rests on the claim it was meant to test. → AM5, units U5 and the stub in U3.

**X2. A store entry renames the module.** The design's path `modules/<project>/<sha12>-p<patchset8>/` ends in a hash. `dt.rel_bases` tags every path with `Path(m).name`, and `zephyr_module.py` names a module without `name:` after its directory (the docstring of `build.ensure_worktree` says so and solves it for the firmware worktree). Built from the store, `code:stm32:…` addresses become `code:dccb09599635-p3f2a91c0:…`, and a module without a `name:` changes its Kconfig symbols. An atlas built in place and one built from the store then disagree on every code address. → an entry's path ends in the project's own directory name; U6 tests it.

**X3. The workspace hash recipe is wrong and slow as written.** "Temporary index, add the working tree, write the tree" starting from an empty index drops every tracked file that matches an ignore rule: 14 files on a real Zephyr tree, so the hash never equals the expected one (V2). The exact case then never happens, every build goes to the store, and the headline reads `differs` for a workspace that is correct. It also re-hashes every file: 16.2 s for Zephyr alone against 0.24 s when the index starts as a copy of the clone's. → AM2; U2 tests a tracked file that matches `.gitignore`.

**X4. The recipe writes in the engineer's clone.** With the clone's object directory as an alternate, git updates the modification time of every existing object it is asked to write again, pack files included. Measured on a real clone: 78 loose objects and 10 packs touched, contents unchanged (V3). The design's own advantage over C1 is "writes nothing in the engineer's clones", and A2's test, a content hash of `.git`, cannot see this. → AM2; U2's test compares path, size, modification time and content.

**X5. Three things decide which workspace a build is in, and the design steers one.** (a) `west` prefers a `ZEPHYR_BASE` from the environment over the workspace's `zephyr.base` unless told otherwise, and `run_build` does not strip it: a hook started from a shell that sourced another workspace builds that Zephyr. (b) Zephyr's CMake asks `west` for the top directory itself. (c) `zephyr_module.py` finds the manifest from its working directory, which is the build directory; today that is under the firmware repo, inside the engineer's workspace, so a thin workspace elsewhere is not what it finds. Any of the three gives an atlas labelled `exact` that read the wrong tree. → AM3: pass `west -z <base>`, strip the variable, and assert after the build; U7.

**X6. The stale-read hole (B7) has no unit.** The design says it "closes it for all of them (§4.6)"; there is no §4.6, and no unit in A1 to C5 touches `rel_bases`, `codeq` or `buildq`. Today a lookup on an older atlas unpickles `edt.pickle` with the Python package of whatever Zephyr `build.zephyr_base` points at now, and reads source files by absolute path. With store paths in the stamp, eviction turns those into errors; with workspace paths they return today's text under an old atlas's `src:` line. This is the most likely way the engineer stops trusting the platform line. → AM6, unit U10.

**X7. MAP.md breaks its cap and its stability.** The cap is 5,000 tokens and hard; the last rung drops whole sections from a fixed list (`mapgen.LEAVE_OUT`), and "the head, Files and MCU always stay". The design adds a `## Platform` section that is not on the list, so it can never be dropped, and up to two `>` blocks in the head. The pinned commit itself records a real atlas that rendered at 5,036 tokens before the last rung existed (V7). The example block also prints "1.6 GB, 52 s" and "your workspace holds 4.5.0" into a file documented as byte-stable. → AM7; U12 tests that two builds of one commit by two routes give identical bytes.

**X8. West skips a patch the atlas would fail.** `west patch apply` first tests whether a patch reverse-applies and skips it if so. The design reports that case as `platform-patch-carried` (info) but computes the expected tree by applying every listed patch forward, where a carried patch fails and raises `platform-patch-fails`: "no atlas". The engineer's workspace builds; the atlas refuses the same commit. → the expected tree follows west's rule: skip a patch that reverse-applies, record it; U2.

### Fix during the build

| # | Cause | Fix | Unit |
|---|---|---|---|
| F1 | A patch's `apply-command` may carry options, or be `git am`; `module` is a workspace path, not a project name; `sha256sum` may not match the file | Honour `git apply <options>` and `git am`; any other command makes that project `unverified`; a hash mismatch is a named finding | U1, U2 |
| F2 | The atlas commits patches on a detached HEAD: the commit's SHA depends on the committer and the clock, `git describe` then differs from the engineer's build, and the version string in the ELF changes between rebuilds. A mirror has no tags | No commit (AM1). Pass `-DBUILD_VERSION=` computed from the pin in the clone or the cache, the value the engineer's checkout of that pin prints | U7 |
| F3 | `fetched[]`, `evicted[]` and `manifest: differs` describe the run and the workspace, not the atlas; the key is defined over used projects, known only after the build, yet names a directory made before it | AM8. Two keys: `lock_key` (all module-list projects, before the build) names directories; `key` (used projects) identifies the platform | U3 |
| F4 | An alternates file to a clone that is later re-cloned, pruned, or re-fetched shallow leaves entries git cannot read | AM1: an entry needs no object after it is checked out; it is verified against its own index. Restoring one needs the objects again, or says so | U6 |
| F5 | The workspace moves during the 40 s build (a hand `west update`, `west patch`, a checkout): the hash said exact, the compiler read a half-updated tree | Hash again after the build; a change is `mixed: workspace moved during the build`. The ledger's blob check catches the rest | U3, U4 |
| F6 | Two bumps materialise one entry at once; one product's eviction removes a tree another build is reading | Materialise beside, rename into place, one lock file per store; the store is per product (question G5) | U6, U8 |
| F7 | A separate manifest repo whose history was rewritten: the recorded manifest commit is unreachable and will be pruned, and the patch files live only in that repo | The ledger row holds the whole lock; patch files are copied into the atlas by SHA-256 at build time | U9 |
| F8 | Back-fill from old stamps: `sha` is not the built commit in some (E14), and no stamp recorded patches | Back-fill from `head`; such rows are `recorded-partial` and can never yield `exact` | U9 |
| F9 | The SDK an old platform wants is gone (Zephyr 4.3.0 wants 0.17.4, 4.4.2 and 4.5.0 want 1.0.1) | A build that fails for a missing SDK is the named stop `platform-toolchain-missing`, never a fall back to the workspace | U8 |
| F10 | A fetch by SHA into an empty mirror downloads the whole history; a private remote prompts for credentials in the background | `--depth 1`, `GIT_TERMINAL_PROMPT=0`, ssh in batch mode, a time limit; a failure is `mixed` with the command to run by hand | U8 |
| F11 | Under a separate manifest repo at HEAD, "the manifest" is a working tree that may be dirty, and the engineer may keep a second checkout of it for a feature branch (V6) | Record the manifest repo's commit and the content hashes of the manifest and patch list as read; the basis is `workspace`, and the stamp names the checkout | U9 |
| F12 | Multi-image sysbuild: one real product is built without sysbuild because the atlas stops on two `edt.pickle` files (V8). A6's two-image fixture depends on that being fixed | The ledger covers every image directory the build has; the key and headline say "application image" until the atlas can read more than one | U4 |
| F13 | LTO is on in one real product (V8). The ledger is safe because it reads the compile step's dependency log; a cross-check against the ELF's compile units would not be | The ledger never reads the ELF; "used" is worded "compiled or read", not "linked" | U4 |
| F14 | A thin workspace whose links point at the engineer's clones: any `west update` or `west patch` run there, by anyone, writes those clones | Prefer the route with no second workspace (U5 route 1). If the thin workspace is needed it lives for one build and holds no link to a clone the plan did not replace | U5, U7 |
| F15 | The hook builds from the store unasked: about 1.6 GB and a minute in the background | The hook may materialise but not fetch (question G4); `status` shows the store's size | U8 |
| F16 | `graph.json` already has a top-level `zephyr` section | Keep it; `platform.zephyr.version` must equal it, tested | U11 |
| F17 | `since` and the timeline are firm only where the manifest is a file of the firmware commit | Elsewhere they are printed as `proposed`, and left out of the MAP line | U13 |

### Later

- L1. Binary blobs fetched by `west blobs` sit in ignored paths: outside the tree hash and absent from a store entry.
- L2. Ignored files in general are outside the proof.
- L3. The cache of fetched objects only grows; prune what no kept entry needs.
- L4. A clone's index with assume-unchanged or skip-worktree bits hides an edit from the fast hash.
- L5. The Python packages an old Zephyr wants may differ from the workspace's environment.
- L6. Sharing trees across products (the designer's per-machine store).
- L7. The platform ledger and declarations live in an atlas folder that real repos exclude from git (V7): a re-clone loses them. The lock file (U21) is the durable answer.

## 6. The final build spec

One ordered list. It replaces the design's A1 to C5. Every `embarch-atlas` test uses the invented Tern-2 fixture (`tern-fw`, `tern-manifest`, `tern-proto`, a ten-file fake Zephyr with three tags) and a **stub `west`** injected through the existing `[project] west` setting: it answers `list`, `config` and `topdir` from the fixture, and `build` writes canned outputs while recording its arguments, working directory and environment.

| # | Was | Repo | Deliverable | Invented-fixture test | Depends on |
|---|---|---|---|---|---|
| U1 | A1 | embarch-atlas | `schemas/platform.schema.json`; `platformlock.py`: the pin at a commit, read with `git show`; imports through west's `importer`; the patch list with `module` as a path, `apply-command`, `sha256sum`; bases `commit` and `none` | Three `tern-fw` commits pinning three tags and importing a two-project sub-manifest: each lock equals a hand-written one, byte for byte on a second run; a patch whose hash does not match is named | none |
| U2 | A2 | embarch-atlas | `treehash.py`: expected tree (pin plus patches in listed order, west's skip rule, the entry's own apply options) and workspace tree (clone's index and `HEAD` tree plus hashes of changed and untracked files); no object written where the clone's objects are visible | Six clones: patch applied; stray edit; untracked file; a tracked file that matches `.gitignore`; a backport the base already carries; a clone that already holds the patched blob loose and packed. Six verdicts, and a listing of path, size, modification time and content of each clone's `.git` identical before and after | U1 |
| U3 | A4, first half | embarch-atlas | `run_build` computes the lock and both hashes, builds in place as today, hashes again after the build, and writes the stamp's `platform` object: stable part (`key`, `lock_key`, `build`, `basis`, `zephyr`, `projects`) and `run{route, manifest, fetched, evicted}`. Any differing project is `mixed` with one `platform-mixed` finding naming it and whether the difference is a revision, a patch set or a stray edit. `update`'s drift stop becomes that comparison; the `status` line | Workspace one tag ahead: `mixed`, one row, the right kind. Stub build that edits a module file while running: `mixed: workspace moved during the build`. No basis: `unverified`. Workspace equal to the lock: `exact`, and the stub ran with no `ZEPHYR_BASE` inherited | U2 |
| U4 | A6 | embarch-atlas | `usedfiles.py`: `used.jsonl.gz` from the dependency log, `zephyr.dts.d`, `kconfig/sources.txt`, the binding paths in `edt.pickle` and `zephyr_modules.txt`, for every image directory; paths resolved through links before they are classified; `key` over used projects; each used file's blob checked against the lock; `fw_module_is_worktree` asserted; bindings and Kconfig sources checked directly | Canned outputs with a binding planted in the main checkout: the leak is named. An unused project's revision change leaves `key` unchanged. The same outputs reached through a linked path classify identically. A used file whose blob differs from the lock turns `exact` into `mixed` | U3 |
| U5 | A3's gate | embarch-atlas | `tools/platform_gate.py`, run once by the owner's session on a real Zephyr (question G2), trying three routes in order: (1) today's command from the real workspace with `west -z <store Zephyr>` and store paths in the module list; (2) a thin workspace with the build directory inside it; (3) CMake with no west. A route passes when the build succeeds from a plain non-git tree, the build's cache names the intended base and modules, `build_info.yml` names the intended workspace, and the ledger holds no file from a replaced tree. The result is committed as a fixture file U7 reads | The script's own assertions on `samples/hello_world`; a unit test that U7 refuses to run with no recorded route | U2, U4 |
| U6 | A3 | embarch-atlas | `modstore.py`: one bare object repository per project in the atlas cache, with no alternates file; an entry at `<store>/<project>/<tree12>/<project dir name>/`, checked out from the expected-tree index, with that index kept beside it; materialise beside and rename; one lock file; `verify` and `restore` | The entry's hash equals the expected tree; its path ends in the project's directory name; two processes asked for one entry leave one whole entry; the source clone deleted afterwards, `verify` still passes and `restore` of a removed entry says which objects are missing; the clone's `.git` listing unchanged | U2 |
| U7 | A4, second half | embarch-atlas | `run_build` routes `differs` through the store by the route U5 recorded; `-DBUILD_VERSION=` from the pin; the post-build assertions of AM3; an assertion failure writes no atlas and records the reason in `bump/state.json` | Old `tern-fw` commit, workspace on the newest tag: `build: exact`, `run.route: store`, clone listing unchanged. A stub that ignores `-z`: refused with "built the wrong Zephyr". Built twice, once in place and once from the store: identical stable stamp part, identical `code:` addresses | U4, U5, U6 |
| U8 | A5 | embarch-atlas | Fetch into the cache repository (`--depth 1`, no prompt, time limit) behind `[platform] fetch` and `--fetch`, never from the hook; `run.fetched[]`; keep the two most recent platform keys per target, removing older entries, build directories and worktrees, `run.evicted[]`, `index.json`; `platform gc`, `platform restore`; `platform-toolchain-missing` | Fetch from a local bare remote; fetch off: `mixed` and the command printed; a hook-origin run never fetches; four platforms built in turn leave two; `restore` returns the third with the same hash | U7 |
| U9 | A7 | embarch-atlas | Bases `workspace`, `recorded`, `recorded-partial`, `declared`, `by-date`; `platforms/ledger.jsonl` holding the whole lock; patch files kept by SHA-256; back-fill from old stamps' `head`; `platform declare` | `tern-manifest` rewritten once and its old commit pruned: the recorded lock and its patches still resolve. `by-date` reads `proposed` and never `exact`. A declaration wins. A back-filled row reads `unverified`. A dirty manifest checkout is named in the stamp | U3 |
| U10 | new (B7) | embarch-atlas | `dt.rel_bases`, `codeq` and `buildq` resolve a platform file through the ledger: the path is used only if its blob matches; otherwise the blob is read from the cache or the clone; otherwise the answer is "platform file not available" with the restore command. `edt.pickle` is loaded with the devicetree package of the built Zephyr by the same rule | An older atlas with the workspace moved on: a code lookup prints the old text and its `src:` line says where it came from; with the objects gone it says not available. It never prints the new text | U4, U6 |
| U11 | B1 | embarch-atlas | Contract: `sw:` address kind; `platform{}` and `sw[]` in graph schema 4 with `SECTION_KIND` entries; the existing `zephyr` section kept; the `diff.json` platform block; the `pl1` fixture extended | Schema validation; a schema-3 reader test still passes; `platform.zephyr.version` equals the `zephyr` section | U3, U4 |
| U12 | B2 | embarch-atlas | `join` writes `platform{}`, `sw[]`, module links, the MCU panel row, `bindings.json`; MAP.md gets one `Platform:` line in the head and one more line when `build` is not `exact`; the `src:` line | Golden MAP for exact, mixed and unverified; the scaled size test still fits and the head grows by at most two lines; MAP bytes identical for one commit built by two routes | U11 |
| U13 | B3 | embarch-atlas | `platform` and `binding` lookups, CLI and MCP; the timeline, firm where the manifest is in the firmware commit and `proposed` elsewhere | Three-commit fixture: two runs; golden lookup text; the tool count test moves by two | U12 |
| U14 | B4 | embarch-atlas | `bindingdiff.py`; the diff's leading platform block: projects, patches, used files changed, binding differences, findings in four bins. The diff ignores `platform.run` | Two tags where a property moves to a child binding and one becomes required: both reported, the move marked; two atlases differing only in `run` diff as equal | U12, U4 |
| U15 | B5 | embarch-ui | The MCU panel row, the platform panel, the timeline strip, the platform-moved banner, from backend fields only | Fixture graph in three states, one snapshot each | U11 |
| U16 | B6 | embarch-doc | `embarch-atlas/design.md` and `map.md`: the platform line, the stamp, the tool count, the store | `scripts/check-docs.py` green | U13 |
| U17 | C1 | embarch-atlas | `decode.toml`, `decode.py`: rows keyed by version range and fork, each with a probe; `shellcmds.py` and the kernel-object readers moved onto it; `decode-unproven` | Two fixture ELFs with the two shell layouts: each picks its row by probe with the version withheld | U11 |
| U18 | C2 | embarch-atlas | Rules `platform-patch-carried`, `platform-toolchain`, `dt-property-deprecated`, `dt-property-undeclared`; the explained build failure in `update` | The moved-property fixture: `dt-property-undeclared` with `now_in`; a deprecated property warns on a passing build | U14 |
| U19 | C3 | embarch-atlas | `platform preview` and `diff --isolate` | Preview of the next tag reports the moved property before building; the cross build puts one seeded finding in `platform` and one in `firmware` | U18, U8 |
| U20 | C4 | embarch-ui | The dashed candidate on the timeline; a preview's findings as a selectable configuration | Fixture snapshot | U19, U15 |
| U21 | C5 | embarch-atlas | `platform lock --write`, basis `lock`, `platform-lock-stale`; only if the owner says yes | Lock written, commit amended, basis reads `lock` | U9 |

Order of work: U1, U2, U3, U4 land honesty and can ship alone. U5 runs as soon as U2 and U4 exist. Nothing from U6 on starts until U5 has recorded a passing route. U9 and U11 may run beside U6.

## 7. The owner's gate

Six questions need him. Each stands alone; the recommendation is first.

1. **G1 (from D-Q1). When the atlas must build on a platform the workspace does not hold, what are the trees it builds from?** Recommended: **plain directories in the atlas's own cache, checked out read-only from your clones' objects**: nothing is registered or written in your clones, and nothing breaks if a clone is later re-cloned or pruned. Alternatives: worktrees of a bare mirror the atlas owns (the designer's choice; it depends on an alternates file pointing at your clone staying valid), or `git worktree`s in your clones as first proposed (simplest; each is registered in the clone's `.git`).
2. **G2 (critic). The design rests on one unproven claim: that `west build` accepts Zephyr and modules from outside the workspace. Proving it needs one real build, and the pass forbids `west` for builders. Who runs it?** Recommended: **your session runs the gate script once, on a scratch copy of upstream Zephyr cloned read-only from a local clone, building `hello_world` with no hardware**; the builders use a stub. Alternative: allow one builder to run `west build` in a scratch folder.
3. **G3 (from D-Q6). You edit a file inside Zephyr in your workspace while developing a patch, and commit firmware. Which Zephyr does the atlas of that commit describe?** Recommended: **the one the commit pins, built from the atlas's cache without your edit**, with `status` naming the edited files; the cost is about 1.6 GB the first time. Alternative: build what is on disk and mark the atlas `mixed`.
4. **G4 (from D-Q4, widened). What may the git hook's background bump do without asking?** Recommended: **build from the cache, yes; fetch from the network, no**: a missing revision gives a `mixed` atlas that prints the fetch command. Alternatives: fetch whenever needed, or do neither from the hook and mark every differing commit `mixed` until you run `update` by hand.
5. **G5 (from D-Q8; the designer and the critic disagree). Is the cache of module trees one per product or one per machine?** Recommended: **one per product, under your user cache folder and outside every west workspace**: "keep the last two" then means what you said, and no product can evict another's trees. Both real products patch Zephyr, so a shared tree would rarely be shared. Alternative: one per machine (the designer's choice), saving about 1 GB where two products pin one unpatched HAL.
6. **G6 (from D-Q2). Where a product keeps its west manifest in a separate repo, an older firmware commit pins no platform. How is it paired with a manifest commit?** Recommended: **record the pair at every build from now on, propose a pairing by author date for older commits, and let you confirm a range with one command; until then the atlas reads `unverified`**. Alternatives: trust the date silently, or refuse to build older commits of such a product.

Take the recommendation, one line each:

- D-Q3, a lock file the engineer commits: yes, opt-in, built last (U21).
- D-Q5, a ninth rule class `platform`: yes.
- D-Q7, the extra build for `diff --isolate`: by hand only.
- Critic: MAP.md gains one platform line, not a section (AM7).
- Critic: honesty ships before the store, so for a while a stale workspace yields a `mixed` atlas where today it stops the bump (AM4).
- Critic: the platform line covers the application image until the atlas reads multi-image builds (F12).
- Critic: a patch the base already carries is skipped as west skips it, with an info finding (X8).
