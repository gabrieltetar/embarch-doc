# Proposal: Zephyr and its modules in the atlas, the locked platform

**Status:** proposal, 2026-12-09. **Decided and built:** the owner answered "all recommended" on 2026-12-08; every unit below is built on `feature/atlas-next-stretch` (column **Built**, not landed) and folded into [embarch-atlas/design/platform.md](embarch-atlas/design/platform.md) and [embarch-ui/spec/atlas-platform.md](embarch-ui/spec/atlas-platform.md). It stays a proposal until the branch lands; then it is deleted with its notes.

Spans `embarch-atlas`, `embarch-ui` and this repo. **Each atlas is built on the Zephyr and modules its commit pins, or says plainly that it was not; Zephyr and every module become entities; the diff between two atlases opens with what the platform move changed.** The owner's ask and answers: [notes/zephyr-platform/](notes/zephyr-platform/README.md); the design: [01-design.md](notes/zephyr-platform/01-design.md); the critic and red team, whose §6 is the build spec: [02-review.md](notes/zephyr-platform/02-review.md). It designs the platform plane of [the planes proposal](embarch-atlas-planes-proposal.md) ([notes/atlas/04-platform.md](notes/atlas/04-platform.md)), and its U18 covers [the stretch proposal](embarch-atlas-stretch-proposal.md)'s P7.

## Why

- **The drift guard compares the wrong manifest.** It checks the workspace against the manifest west reads now, not the one of the commit being built. An older commit that still builds gives an atlas of a Zephyr it never pinned, with no flag ([01 §1.2](notes/zephyr-platform/01-design.md#12-where-it-breaks), B1).
- **Patches, separate manifest repos and branch pins are invisible.** A `git apply` patch leaves HEAD at the pin; a firmware commit whose manifest lives in another repo pins nothing; a branch pin has no commit (B2 to B4).
- **The stamp lists what the manifest names, not what the build used, and an older atlas reads today's platform files by path** (B5, B7).

## The units

**Strike by ID.** The IDs are the review's U-numbers, kept because the build used them; **Built** names each unit's commits. **From** names the design's unit (A1 to C5) and the review's amendment (AM) or red-team finding (X blocks the build, F fixed during it) that changed it. Every test uses the invented Tern-2 fixture and a stub `west`; each unit's test is in [02 §6](notes/zephyr-platform/02-review.md#6-the-final-build-spec).

| ID | Repo | Delivers | Needs | From | Built |
|---|---|---|---|---|---|
| **U1** | atlas | The lock: the pin at a commit read with `git show`, imports through west's importer, the patch list with its apply command and hashes; `platform.schema.json`; bases `commit` and `none` | — | A1 | atlas `9e53fd8` |
| **U2** | atlas | Expected and workspace tree hashes from the clone's index, a carried patch skipped as west skips it; no object written where the clone's objects are visible | U1 | A2; AM2, X3, X4, X8 | atlas `1583b23` |
| **U3** | atlas | The stamp's `platform` object, a stable part and a `run` part; the build in place as today, hashed again after; `mixed` with one `platform-mixed` finding per differing project; `update`'s drift stop and the `status` line become that comparison | U2 | A4, first half; AM4, AM8, F3, F5 | atlas `8d8b98a` |
| **U4** | atlas | The used-file ledger from the build's own outputs, every image directory; the platform key over used projects; each used file's blob checked against the lock; the firmware module's worktree asserted | U3 | A6; F12, F13 | atlas `8311d49` |
| **U5** | atlas | The gate script: three routes to build from trees outside the workspace, run once by the owner's session on a real Zephyr, its result committed as a fixture | U2, U4 | A3's gate; AM5, X1, X5 | atlas `7c6e73a`, `7c2e75d`; route `db1ded9` |
| **U6** | atlas | The cache: one bare object repository per project; entries as plain trees ending in the project's own directory name; materialised beside and renamed; `verify` and `restore` | U2 | A3; AM1, X2, F4, F6 | atlas `496c5f4` |
| **U7** | atlas | A differing build routed through the cache by U5's route; `BUILD_VERSION` from the pin; checks after the build that it read the planned trees, or no atlas | U4–U6 | A4, second half; AM3, X5, F2, F14 | atlas `da1d21b` |
| **U8** | atlas | Fetch into the cache behind `[platform] fetch` or `--fetch`, never from the hook; the last two platforms kept per target; `platform gc` and `restore`; `platform-toolchain-missing` | U7 | A5; F9, F10, F15 | atlas `8bb15f6` |
| **U9** | atlas | Bases `workspace`, `recorded`, `recorded-partial`, `declared`, `by-date`; the platform ledger holding whole locks and patch files by hash; back-fill from old stamps; `platform declare` | U3 | A7; F7, F8, F11 | atlas `9768119` |
| **U10** | atlas | A lookup opens a platform file only when its blob matches the ledger, else reads it from the cache, else says "not available" with the restore command | U4, U6 | new, the design's B7; AM6, X6 | atlas `d90e45e` |
| **U11** | atlas | The contract: the `sw:` address kind, `platform{}` and `sw[]` in graph schema 4, the diff's platform block; the existing `zephyr` section kept and equal | U3, U4 | B1; F16 | atlas `9b8fe64` |
| **U12** | atlas | `join` writes them; MAP.md's `Platform:` line, plus one line when the build is not `exact`; the `src:` line; the same bytes whichever route built it | U11 | B2; AM7, X7 | atlas `a6d3089` |
| **U13** | atlas | `platform` and `binding` lookups, CLI and MCP; the timeline, `proposed` where the manifest is not a file of the firmware commit | U12 | B3; F17 | atlas `aca4206` |
| **U14** | atlas | Binding differences, and the diff's leading platform block with findings in four bins; the diff ignores `run` | U12, U4 | B4 | atlas `db619a0` |
| **U15** | ui | The MCU panel's platform row, the platform panel, the timeline strip, the platform-moved banner | U11 | B5 | atlas `9c26186`, ui `0de122d` |
| **U16** | doc | `embarch-atlas/design.md` and `design/map.md`: the platform line, the stamp, the tool count, the cache | U13 | B6 | doc `d4610b1f` |
| **U17** | atlas | `decode.toml`: decoders keyed by version range and fork, each with a probe; the shell and kernel-object readers moved onto it; `decode-unproven` | U11 | C1 | atlas `c0020b8` |
| **U18** | atlas | Rules `platform-patch-carried`, `platform-toolchain`, `dt-property-deprecated`, `dt-property-undeclared`; a failed build explained by `update` | U14 | C2 | atlas `49f9fa7` |
| **U19** | atlas | `platform preview` and `diff --isolate` | U18, U8 | C3 | atlas `2d9f54e` |
| **U20** | ui | The candidate platform dashed on the timeline; a preview's findings as a selectable configuration | U19, U15 | C4 | ui `9f9fe6e` |
| **U21** | atlas | `platform lock --write`, basis `lock`, `platform-lock-stale`; opt-in | U9 | C5 | atlas `f3352c4` |

**Order.** U1 to U4 land the honesty and can ship alone. U5 runs once U2 and U4 exist, and **nothing from U6 on starts until U5 has recorded a passing route.** U9 and U11 may run beside U6.

## Design decisions the agents reached

1. **The locked platform** (design C2, C10 and C5; [01 §6](notes/zephyr-platform/01-design.md#6-recommendation)). A commit's platform is a lock with a content key, proven by tree hashes. The atlas builds in the workspace when the workspace already is that lock, and from its cache when it is not; the build's used-file ledger says what the platform means for this image. Runners-up: a west workspace of worktrees per commit (C1) and the lock in the repo on its own (C8, kept as the opt-in U21). Not pursued: a container per platform (C3), a platform atlas shared across products (C6). Rejected early: an overlay filesystem.
2. **Champion with amendments, no rework sent back** ([02 §4](notes/zephyr-platform/02-review.md#4-decision-champion-with-amendments)). AM1: cache entries are plain trees, with no worktree, no commit made by the atlas and no alternates file. AM2: no git command that can write an object runs with the engineer's objects visible. AM3: the build's route is proven after the build. AM4: honesty ships before the cache. AM5: the gate is a script on a real Zephyr; builders use a stub. AM6: a lookup checks a platform file's blob before it opens the file. AM7: one MAP.md line, plus one when not `exact`. AM8: the stamp separates what the atlas is from how this run made it.
3. **Three words each.** `manifest`: `exact`, `differs`, `unknown`. `build`: `exact`, `mixed`, `unverified`. An unknown is never `exact`.
4. **The platform key covers the projects the build used**, so a change to an unused project never moves it. A stamp is never edited.
5. **No platform entity is drafted by an LLM.** An LLM agent drafts a `proposed` platform note from the commits `platform vs=` lists, and the engineer confirms it.
6. **Additive.** Everything joins graph schema 4 as optional fields and new sections; the MCP tool count goes from forty-four to forty-six.

The designer and the critic disagreed twice, on the trees (an atlas-owned mirror borrowing objects through an alternates file, against plain trees) and on the cache's scope (per machine, against per product). Both became gate questions G1 and G5, and the owner took the critic's side on each.

## The owner's answers, 2026-12-08

| Question | Answer |
|---|---|
| A pinned revision missing from every local clone | **Fetch it into the atlas's own cache**; the clones and their refs are never written |
| Atlas-owned trees on disk | **Keep the last two** per target, and the stamp says what was removed |
| G1: the trees a differing build uses | **Plain directories in the atlas's cache**, checked out from the clones' objects |
| G2: who runs the one real `west build` | **The owner's session runs the gate script once** (U5) |
| G3: an uncommitted edit inside Zephyr | **The commit's pinned platform, from the cache**; `status` names the edit |
| G4: what the git hook may do | **Build from the cache, never fetch** |
| G5: one cache per product or per machine | **Per product**, under the user's cache folder |
| G6: an older commit of a product with a separate manifest repo | **Record the pair from now on, propose by date for older commits, confirm a range with one command**; `unverified` until then |
| The rows marked "take the recommendation" | **Taken**: the lock file, opt-in and built last (U21); a ninth rule class `platform`; `diff --isolate` by hand only; one MAP.md line; honesty before the cache; the application image first; a carried patch skipped as west skips it |

## What the merge chose

1. **The review's U-numbers are the merged IDs**, not a new series: the build already runs on them.
2. **The status word stays `proposal`** ([DOC-PROTOCOL.md](DOC-PROTOCOL.md) §3); the decision and the build in flight are said in the line under it.
3. **The notes are the agents' bodies verbatim**, from the title to the line before their local-only evidence section. Only each header was rewritten, to say where the evidence lives. The denylist check found nothing to generalise, so no body text changed. The upstream Zephyr commits in the design's examples are kept: they are public.
4. **Tests, the X and F findings and the rubric are linked, not restated**, to keep this file under its reserve.
5. **The seven later items go to [embarch-atlas/open.md](embarch-atlas/open.md)**, the file the protocol keeps open questions in, as one entry.
6. **The stretch proposal's P7 now points at U18**, and the planes proposal's platform plane at this file, so one check is not built twice.
7. **The one network action is new.** The planes notes said the atlas fetches nothing from the internet, meaning documents; the owner's answer allows a git fetch of a pinned revision into the atlas's cache, opt-in.
8. **No Linear issues**: the build runs from [02 §6](notes/zephyr-platform/02-review.md#6-the-final-build-spec) directly.

**Fold:** done on the branch by U16: the atlas's design is [design/platform.md](embarch-atlas/design/platform.md), the tab's [spec/atlas-platform.md](embarch-ui/spec/atlas-platform.md) with decisions 137 and 138, the later items [embarch-atlas/open.md](embarch-atlas/open.md). This file and `notes/zephyr-platform/` are deleted when the branch lands.
