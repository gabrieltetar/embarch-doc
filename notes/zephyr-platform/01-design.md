# Zephyr and its modules in the atlas: design

**Status:** draft, 2026-12-08. Written by a Claude Fable designer agent from the owner's ask of 2026-12-08 ([README](README.md)), with the atlas's code read at `4dd71d3`; merged into [the proposal](../../embarch-zephyr-platform-proposal.md). [02-review.md](02-review.md) amends it, and its §6 replaces this file's A1 to C5 as the build spec. Every worked example uses the invented product **Tern-2** (firmware repo `tern-fw`, manifest repo `tern-manifest`, companion module `tern-proto`, board `tern2_main`, an nRF52840). Real Zephyr versions, their upstream commits and vendor HAL names appear as themselves. What two real workspaces showed stays outside this repo: E1 to E14 below point there. "The brief" is the pass's brief, whose three parts A, B and C the README quotes, and `questions.md` is the pass's question list, answered in the README.

Words used throughout:

- **Platform**: everything in the image that is not the firmware repo's own code. Zephyr, every west project the build
  draws from, and the patches applied on top of them.
- **Pin**: what a commit asks for. One revision per project, plus an ordered patch list.
- **Lock**: a pin with every revision resolved to a commit SHA and every patch to its SHA-256.
- **Platform key**: a SHA-256 over a lock, restricted to the projects the build used. Two commits with one key were built
  on the same platform.

## 1. What exists, and where it breaks

### 1.1 How the atlas handles Zephyr today (read in the code)

| Piece | What it does | Where |
|---|---|---|
| The build | Makes a detached worktree of the firmware repo at the commit. Every other west project is used **as the workspace has it checked out**. Passes `-DZEPHYR_MODULES=<every other module>;<worktree>` | `build.run_build`, `module_list` |
| The stamp | `west[]`: for every project the manifest names, `name`, `path`, `revision`, `sha`, `head`. `build.zephyr_base` and `build.zephyr_modules` are absolute workspace paths | `build.stamp` |
| The drift guard | Before a bump, compares each clone's HEAD with the manifest **west reads now** (the manifest repo's working tree) | `update.workspace_drift` |
| The Kconfig guard | `git describe` of the workspace's Zephyr against the build's `BUILD_VERSION` | `kconfig.workspace_mismatch` |
| The Zephyr version | `kconfig.json`'s `zephyr`, else the stamp's Zephyr `revision`, printed on the `src:` line | `buildq._pinned_sources` |
| Zephyr in the graph | Only as a root of code addresses: `code:zephyr:<path>`. No entity, no version, no row on the map | `flow.py`, `addresses.FORMS` |
| The diff | Lists `west <project>: <head A> -> <head B>` and nothing about what that changed | `diff.py` |
| Version-specific decoding | Written into the code against one layout (`shellcmds.py` names Zephyr 4.3 and 4.4 in its docstrings) | `shellcmds.py`, `flow.py` |

### 1.2 Where it breaks

**B1. The guard compares the wrong manifest.** The drift guard asks "is the workspace at the manifest in the manifest
repo's working tree?". The question that matters is "is the workspace at the manifest *of the commit being built*?".
The brief's case: a `tern-fw` branch from before a Zephyr bump sets `vref-settle-us` on an ADC node. The newer Zephyr
moved that property to a child binding. The workspace held the newer Zephyr, the guard passed because workspace and
working-tree manifest agreed, and the build failed. The silent variant is worse: when the old commit happens to build,
the atlas describes a Zephyr the commit never pinned and the stamp carries no flag.

**B2. Patches are invisible.** A patch applied with `git apply` leaves the project's HEAD at the pinned commit and its
working tree modified. The guard compares HEADs, so it sees nothing. The stamp's `dirty: false` describes the firmware
worktree only. The patch list lives in a file that changes with the firmware commit, so the platform can move while
every revision in the manifest stays the same (E7). A patch can change a binding (E6), so a binding comparison that reads
the pinned revision alone is wrong.

**B3. Some repos do not pin their platform at all.** With the manifest in its own repo, the firmware commit holds no
`west.yml`. "The manifest at the commit" does not exist; there is only "the manifest repo's commit that was checked out
when someone built" (E2, E4). The manifest repo's history can be rewritten, so a recorded manifest SHA can leave its
branch (E5).

**B4. A manifest can pin a branch.** A project at `revision: main` has no commit in the manifest. Nothing but a record
made at build time says which commit an old firmware commit was built beside (E3).

**B5. The stamp lists what the manifest names, not what the build used.** The build draws from fewer than half the
projects (E1). A changed revision on an unused project reads the same as a changed Zephyr.

**B6. The from-worktree evidence is narrower than the trap.** It proves, for the application image, that no path in
`build_info.yml`, no module root in `zephyr_modules.txt`, no translation unit, no include directory and no devicetree
input came from the main checkout. That does catch the known trap for the firmware repo's own module, because the
module root is checked and the module list is passed explicitly. It leaves out:

1. the other images of a sysbuild (only the application image's directory is verified);
2. binding files, which `zephyr.dts.d` does not list (E9), and Kconfig source files: both are covered only indirectly,
   through the module root;
3. `fw_module_is_worktree`, which is recorded and never asserted;
4. a companion module of the same product, which is a separate west project and is built from the workspace checkout
   at whatever HEAD it has (E3).

**B7. An older atlas reads today's platform files.** The stamp stores absolute workspace paths for Zephyr and the
modules. A lookup on an older atlas that opens a platform source file by that path reads whatever is checked out now.
Only the Kconfig extraction is guarded, and only for Zephyr's HEAD. Whether each code lookup guards this is unchecked;
the design closes it for all of them (§4.6).

**B8. "Which Zephyr" has no single answer for a fork.** A vendor distribution's Zephyr reports an upstream version
number while being a fork at its own tag (E10). A version number alone cannot key a decoding table or name the platform.

## 2. Ten concepts

**C1. A west workspace per commit, made of worktrees.** For each commit whose pin differs from the workspace, make a
directory holding `git worktree`s of the engineer's clones at the pinned revisions, apply the patches, and run
`west build` there. The simplest reading of part A. Each commit gets its own copy of every differing tree, and each
worktree is registered inside the engineer's clone.

**C2. A content-addressed module store.** One directory per (project, commit, patch set), named by its content. A build
is a list of store entries; nothing is "a workspace" except a thin generated directory that points at them. Two commits,
two targets and two products that pin the same HAL share one tree. Keeping the last two becomes reference counting.

**C3. Build in a container.** An image per platform holds the toolchain, the Python packages and the module trees. It
pins what the other concepts cannot: the SDK, CMake and Python requirements a given Zephyr expects. Heavy on this
machine, and it moves the build away from the tools the engineer builds with.

**C4. Read the platform from the build's own outputs only.** Ignore the manifest. The build knows every file it read:
translation units and headers (`.ninja_deps`), devicetree inputs (`zephyr.dts.d`), bindings (`edt.pickle`), Kconfig
sources. Hash those and that is the platform this image was made from. It cannot say whether that was the *intended*
platform, and it needs a build first.

**C5. The platform as a configuration axis.** An atlas is already (target, commit, hardware configuration). Add the
platform as a fourth coordinate with a content key, exactly as a hardware configuration has one. A candidate platform
(the next Zephyr) is then a *preview*, computed and stored beside the primary like a proposed rework, and the engineer
sees what a bump breaks before the workspace moves.

**C6. A platform atlas shared across products.** One machine-level atlas per platform key: every binding, the Kconfig
tree, the driver APIs, the decode layouts. Products refer to it. An LLM agent asks "what does this binding look like in
4.5.0" once for every product on the desk.

**C7. Binding differences as their own artifact.** For each compatible the board uses, a structured difference between
two platforms: properties added, removed, moved to another binding, retyped, newly required, newly deprecated. Produced
from the two trees with no build. Feeds the diff, a rule and the preview.

**C8. The repo states its own lock.** The atlas writes a lock file (`embarch/platform.lock`: resolved SHAs, patch
hashes, tree hashes) that the engineer commits. From then on every commit carries its exact platform, including for a
separate manifest repo and for branch-pinned projects. CI can build from it.

**C9. The platform timeline from history alone.** Walk `git log` over the manifest and the patch list and cut the
firmware history into runs of commits that share a pin. No build, no checkout. It answers "which Zephyr did release
0.3 ship with" for commits that have no atlas, and it gives every atlas a "since" date.

**C10. The used-file lens.** Combine C4 with any of the others: the set of platform files the build read is the lens
through which every platform change is viewed. "Zephyr moved 4.4.2 to 4.5.0: 1,930 commits, of which 41 touch a file
this image reads" turns a bump from an event into a short reading list, and lets the atlas say which findings could have
moved because of it.

Rejected early: an overlay filesystem over the workspace (fragile under WSL, and it hides which tree a file came from).

## 3. The three best, in depth

Recommended: **C2 + C10 + C5 together**, called "the locked platform" below. Runners-up: **C1** (the brief's own
wording) and **C8** (the lock in the repo). C9 and C7 are parts of the recommendation, not alternatives to it.

### 3.1 The locked platform (recommended)

#### How a build is made exact

```mermaid
flowchart TD
  A[commit to build] --> B[resolve the pin<br/>manifest + patch list at the commit]
  B -->|cannot be resolved| U[manifest: unknown<br/>build in the workspace as today<br/>build: unverified]
  B --> C[lock: SHA per project, sha256 per patch<br/>expected tree hash per project, index only]
  C --> D{workspace tree hash == expected,<br/>for every project?}
  D -->|yes| E[manifest: exact<br/>build in the workspace, as today]
  D -->|no| F[manifest: differs<br/>take each differing project from the store]
  F --> G{revision in the engineer's clone<br/>or the atlas's mirror?}
  G -->|no| H[fetch that revision into the atlas's mirror<br/>stamp records the fetch]
  H -->|fetch refused or offline| M[that project comes from the workspace<br/>build: mixed + one finding per project]
  G -->|yes| I[store entry: worktree of the mirror<br/>patches applied and committed there]
  I --> J[generated thin workspace<br/>west build]
  E --> K[after the build: used-file ledger<br/>platform key over the projects used]
  J --> K
  M --> J
```

1. **Resolve the pin.** Where the firmware repo is the manifest repo, the manifest and the patch list are read with
   `git show <commit>:<file>`. Imports are resolved with west's own parser and an importer that reads the imported
   project's manifest with `git show <its revision>:west.yml` from the clone or the mirror (west's
   `Manifest.from_data` takes an `importer`, E11). Nothing is checked out. Where the manifest is in its own repo, see
   "The basis" below.
2. **Compute what each tree should be, without checking anything out.** In a temporary index and an object directory
   the atlas owns, with the engineer's clone as an alternate: read the pinned commit's tree, apply the commit's patches
   to the index in their listed order, write the tree. The result is the **expected tree hash** of the patched project.
   The engineer's clone is not written.
3. **Compute what each workspace tree is, the same way.** Temporary index, the atlas's object directory, add the working
   tree, write the tree. One hash per project, covering HEAD, applied patches, stray edits and untracked files.
4. **Compare.** Equal for every project: the workspace *is* the commit's platform, patches included, and the build runs
   in the workspace exactly as today. This is the common case at HEAD and costs seconds.
5. **Otherwise, the store.** Each differing project is taken from
   `<atlas cache>/modules/<project>/<sha12>-p<patchset8>/`. An entry is a worktree of the atlas's own bare mirror
   `<atlas cache>/mirrors/<project>.git`, whose objects come from the engineer's clone through an alternates file, with
   the patches applied and committed on a detached HEAD by the atlas. A clean tree whose tree hash equals the expected
   one is the proof of the entry. Unchanged projects keep coming from the workspace.
6. **A thin workspace.** `<atlas>/.work/ws-<key12>/` holds a generated `.west/config`, a frozen manifest, and one link
   per project to its store entry or workspace clone. `west build` runs there, so the build command itself comes from
   the pinned Zephyr. The Python environment is the workspace's.
7. **After the build, the used-file ledger** (§3.1 "The stamp").

**The basis.** How firmly the pin is known is recorded, never implied:

| Basis | When | Firmness |
|---|---|---|
| `commit` | the manifest and patch list are files of the firmware commit | firm |
| `lock` | the commit holds `embarch/platform.lock` (C8, optional) | firm |
| `recorded` | an earlier atlas build wrote this (firmware commit, manifest commit, resolved SHAs) pair into the platform ledger | firm for what it recorded |
| `declared` | the engineer paired a range of firmware commits with a manifest commit | firm, the engineer's word |
| `by-date` | separate manifest repo: its newest commit on the tracked branch authored before the firmware commit | `proposed` until confirmed |
| `none` | nothing above | `manifest: unknown` |

A branch-pinned project resolves through `recorded` or `declared`; otherwise that project alone is `floating` and comes
from the workspace.

#### What the stamp records

`atlas.json` gains one object. `west[]` stays as it is for old readers.

```json
"platform": {
  "key": "9c41f0a2d7e3",
  "manifest": "differs",
  "build": "exact",
  "basis": {"kind": "commit", "file": "west.yml", "patches_file": "zephyr/patches.yml"},
  "zephyr": {"version": "4.4.2", "describe": "v4.4.2-3-g5b1e0c9a7d21", "fork": null, "distribution": null},
  "projects": [
    {"name": "zephyr", "root": "zephyr", "path": "zephyr",
     "pinned": {"revision": "v4.4.2", "sha": "dccb09599635…"},
     "patches": [{"path": "zephyr/local/adc-settle.patch", "sha256": "…", "class": "local"}],
     "expect_tree": "71aa…", "built": {"from": "store", "tree": "71aa…", "entry": "zephyr/dccb09599635-p3f2a91c0"},
     "workspace": {"head": "41d10b597304…", "tree": "e02c…"},
     "used": {"tus": 187, "headers": 1312, "dts": 33, "bindings": 27, "kconfig": 846},
     "status": "exact"},
    {"name": "hal_nordic", "root": "nordic", "…": "…", "built": {"from": "workspace"}, "status": "exact"},
    {"name": "tern-proto", "pinned": {"revision": "main", "sha": null}, "status": "floating"},
    {"name": "lvgl", "used": null, "status": "unused"}
  ],
  "fetched": [{"project": "zephyr", "sha": "dccb09599635…", "from": "https://github.com/zephyrproject-rtos/zephyr", "into": "mirrors/zephyr.git"}],
  "evicted": [{"entry": "zephyr/3568e1b6d5cd-p00000000", "last_used_by": "main@1f0c2a9b7e44"}],
  "toolchain": {"sdk": "1.0.1", "zephyr_wants_sdk": "1.0.1", "west": "1.5.0", "cmake": "4.3.0"}
}
```

- `manifest` is the owner's three words: `exact` (the workspace matched the commit's lock), `differs` (it did not, and
  the store was used), `unknown` (no basis).
- `build` is `exact` (every used project's built tree equals its expected tree), `mixed` (at least one used project is
  not: named in a finding each), or `unverified` (`manifest: unknown`).
- `key` hashes (project, built tree hash) over the **used** projects only. An unused project never moves it.
- `used.jsonl.gz` beside the stamp is the ledger: one row per platform file the build read, `{project, path, blob,
  role}` with roles `tu`, `header`, `dts`, `binding`, `kconfig`, `cmake`. It is what makes B6 direct evidence for every
  image of a sysbuild, and what C10 reads.
- A stamp is never edited. What happens to a store entry after the build is in `<atlas cache>/modules/index.json`, and
  the `src:` line reads it.

#### What the engineer sees

**MAP.md**, one headline line under the target line, and a block only when something is off:

```
Platform: Zephyr 4.4.2 + 3 patches (1 local, 2 backports) · 5 of 11 west projects used · manifest exact · since 2a7e91c (2026-10-05, 38 commits)
```

```
> **Platform mixed:** this atlas was built with hal_nordic at 18da0cc (the workspace); commit 1f0c2a9 pins 7c1e55a,
> which no local clone has and which could not be fetched. Everything read from hal_nordic may not be what the commit shipped.
```

```
> **Platform differs from your workspace:** the commit pins Zephyr 4.4.2; your workspace holds 4.5.0. The atlas built
> the commit's own platform in its cache (1.6 GB, 52 s). Your workspace was not touched.
```

**The tab.** Three elements, all drawn from fields the backend wrote:

1. A **platform row** in the MCU tile's panel: `Zephyr 4.4.2 · +3 · exact`, a chip coloured by `build` (exact, mixed,
   unverified). Clicking opens the platform panel.
2. The **platform panel**: one line per used project (name, version or short SHA, patch count, status, counts of what
   the build drew from it), unused projects folded, then the patch list with each patch's class, its stated
   reason and its drop condition from the patch list's own `comments`.
3. The **timeline strip** in the changed-since view: runs of commits per platform key, the current atlas marked, a
   candidate platform drawn dashed.

**`drc`.** Platform findings are rows of the ledger like any other, under their own class heading:

```
platform (1 warning, 2 info)
  W  platform-mixed            sw:hal_nordic   built at 18da0cc, pinned 7c1e55a
  I  platform-patch-carried    sw:zephyr       zephyr/upstream/uart-rx-fix.patch already in v4.4.2: drop it
  I  dt-property-deprecated    dt:/soc/adc@40007000   `vref-settle-us` is deprecated in nordic,nrf-saadc
```

#### How an LLM agent asks

Two lookups, each ending in the usual `src:` line, which now always names the platform and its status:

```
> platform
Zephyr 4.4.2 (v4.4.2, dccb0959), upstream, + 3 patches. manifest: exact (basis: commit west.yml). build: exact.
used: zephyr 187 TUs · hal_nordic 15 · tern-proto 6 (floating: main at 4be90d2, recorded) · cmsis_6 headers only · zcbor 4
not used: lvgl, mcuboot, segger, picolibc, mbedtls, tinycrypt
since 2a7e91c 2026-10-05. before: Zephyr 4.3.0 (3568e1b6), 0 patches.
src: main@1f0c2a9b7e44 · platform 9c41f0a2 exact

> platform vs=main@5d0b77aa0c13
platform moved: 9c41f0a2 -> e77b10c4
  zephyr  4.4.2 -> 4.5.0   1,930 commits · 41 touch files this image reads (drivers/adc 6, dts/bindings 9, kernel 4, …)
  hal_nordic 18da0cc -> 7c1e55a   212 commits · 3 touch used files
  patches: dropped zephyr/upstream/uart-rx-fix.patch (carried by 4.5.0) · refreshed zephyr/local/adc-settle.patch
  bindings: nordic,nrf-saadc: `vref-settle-us` moved to child binding (channel nodes) · `zephyr,resolution` now required
  findings: 2 changed with the platform, 5 with the firmware, 1 with both
src: …

> binding nordic,nrf-saadc vs=main@5d0b77aa0c13
```

`platform <project>` prints one project with its patches. `platform --timeline` prints C9. `binding <compatible>` prints
the binding as this platform has it (patched), its file, and with `vs=` the structured difference.

#### Cost in disk and time

Measured on the two real workspaces; the table is E12. In short: materialising Zephyr at an older tag took under six
seconds and about 0.5 GB, a vendor HAL about 1 GB and four seconds, and a full build 35 to 41 seconds. A platform that
differs from the workspace in Zephyr and one HAL costs about 1.6 GB and under a minute beyond a normal build. The exact
case (workspace equals the lock) costs two index-only hashes per project and no disk.

#### Fetching into the atlas's own cache

Per the owner's answer. A revision absent from the engineer's clone and from the mirror is fetched **into the mirror
only**, by SHA or tag, from the URL the commit's manifest gives for that project. The engineer's clones, refs and
`manifest-rev` are never written. The stamp's `fetched[]` records project, SHA, URL and destination. The fetch is the
one network action in the atlas, so it is refused unless `[platform] fetch = true` in `atlas.toml` or `--fetch` on the
command; refused or failed, the build is `mixed` and says exactly which revision was missing. Shallow clones make this
path the ordinary one for any older commit (E8).

#### Keeping the last two

A store entry is referenced by platform keys. The rule keeps every entry referenced by **the two most recently built
platform keys of each target**, and removes the rest together with their thin workspaces and build directories. The
build that removes entries lists them in its own stamp's `evicted[]`; the index file records the removal for the older
atlases, whose stamps are immutable. An older atlas whose trees are gone keeps every lookup that reads the atlas's own
files. A lookup that needs a platform source file says "platform tree not on disk" and names
`embarch-atlas platform restore <atlas>`, which rebuilds the entries from the mirror in seconds. Mirrors are never
evicted: they hold only objects the engineer's clone lacks.

### 3.2 Runner-up: a west workspace per commit from worktrees (C1)

**How a build is made exact.** The same pin resolution. Then `<atlas>/.work/ws-<commit12>/` gets one
`git worktree add --detach` per differing project from the engineer's clone, the patches are applied with each entry's
own apply command, and `west build` runs there.

**Stamp, MAP, tab, `drc`, lookups.** The same as §3.1; the entity model does not depend on how trees are made.

**Cost.** Each commit with a differing platform owns full copies of its differing trees. Ten commits on one older
Zephyr hold ten Zephyr trees where the store holds one. Keeping the last two workspaces bounds it at two, at the price
of rebuilding a tree the eleventh commit needs again.

**Where it is weaker.**

1. `git worktree add` writes into the engineer's clone (`.git/worktrees/<name>`), shows in their `git worktree list`,
   and `git worktree prune` in their hands can break an atlas build. The owner's answer on fetching says the engineer's
   clones are never written; this path writes them on every non-exact build.
2. A missing revision still needs the mirror, so there are two mechanisms where the store has one.
3. No sharing between commits, targets or products.
4. A worktree with patches applied by `git apply` is dirty by design, so "is this tree what it should be" needs the
   same tree-hash machinery anyway.

**Where it is stronger.** It is the brief's literal wording, and it has no alternates file: a mirror borrowing objects
depends on the engineer's clone keeping them until the entry is checked out.

### 3.3 Runner-up: the lock in the repo (C8)

**How a build is made exact.** `embarch-atlas platform lock --write` writes `embarch/platform.lock` at HEAD: every used
project's resolved SHA, the patch list with hashes, the expected tree hashes and the toolchain versions. The engineer
commits it. Building a commit reads its lock; no manifest resolution, no import walking, no by-date guessing.

**What the engineer sees.** As §3.1, plus one new finding, `platform-lock-stale`, when the lock in the commit disagrees
with the manifest in the same commit.

**Cost.** One file to keep current. A hook can refresh it, which is one more thing a commit does.

**Why it is not the recommendation on its own.** It changes what the engineer commits, in a client's repo, for a tool
the client may not use; and it does nothing for the history before the first lock. It is the right answer to B3 and
B4 where the engineer wants it, so it stays in the design as an optional **basis** (§3.1) and as an open question.

### 3.4 The preview (C5, inside the recommendation, built last)

`embarch-atlas platform preview <target> --set zephyr=v4.5.0 [--set hal_nordic=<sha>] [--patches <file>]` builds the
current commit against a candidate platform taken from the store, and writes the result as
`atlases/<id>/platform/<key12>/`: its own `violations.json` and `overlay.json`, the same patch form a hardware
configuration uses. The engineer's workspace does not move. The preview answers "what does this bump break" with:

1. the binding differences for the board's compatibles, computed before any build;
2. the build's own failure, explained (`dt-property-undeclared` names the node, the property and the binding that
   declares it now);
3. if it builds, the findings that differ from the primary.

The same store makes the **cross build** possible for the diff between two atlases: firmware B on platform A. With it
the diff's attribution of a changed finding to "platform" or "firmware" is measured, not argued. It is offered as
`diff --isolate`, at one extra build.

## 4. Where the data comes from

| Data | Source | Drafted by | Confirmed by |
|---|---|---|---|
| Pin (manifest, imports, patch list) | files of the commit, read with `git show`; west's parser | rules | nobody: read |
| Pairing of a firmware commit with a manifest repo commit | the platform ledger (`recorded`), else author dates (`by-date`) | rules, as `proposed` | the engineer: `platform declare <range> --manifest <sha>` |
| Commit of a branch-pinned project | the ledger; the workspace at build time | rules | the engineer, by the same verb |
| Expected and actual tree hashes | git, index only | rules | nobody: computed |
| Projects used, files used | the build's outputs: `.ninja_deps`, `compile_commands.json`, `zephyr.dts.d`, `edt.pickle` binding paths, the Kconfig source list, `zephyr_modules.txt` | rules | nobody: measured |
| Zephyr version, fork, distribution | `VERSION` in the built tree, `build_info.yml`, the generated `version.h`, the project's remote URL in the manifest, the distribution project's own `VERSION` | rules | nobody: read |
| Patch class, reason, drop condition | the patch list's own fields (`merge-status`, `upstreamable`, `comments`) | the engineer wrote them | already theirs |
| "This backport is carried by the new base" | `git apply --reverse --check` of the patch on the pristine pinned tree, index only | rules | the engineer drops the patch |
| Binding differences | the two trees' binding files for the compatibles in `dt.json`, includes resolved | rules | nobody: computed |
| "Moved to" in a binding difference | a property removed from one binding and declared by a binding the same node, its children or its parent now match | rules; marked `inferred-move` when the match is by name only | nobody; the marking is the honesty |
| Decoder row for this platform | the decode table by version range, then the row's probe against the ELF | rules | the probe |
| What an upstream change in a used file means for this product | an LLM agent in a session, reading the commits `platform vs=` lists | the LLM, as a `proposed` platform note | the engineer: `platform note --confirm` |
| A migration for a moved property | an LLM agent in a session | the LLM, in the firmware repo, outside the atlas | code review |

No platform entity is drafted by an LLM. The LLM's place is reading the short list the used-file lens produces and
drafting a note the engineer confirms.

## 5. What the backend must produce

For the recommended concept. Everything joins schema 4 additively: optional fields, new sections with their own
`graphpatch.SECTION_KIND` entry.

**Files**

1. `atlases/<id>/atlas.json`: the `platform` object of §3.1. `west[]` unchanged.
2. `atlases/<id>/used.jsonl.gz`: the used-file ledger.
3. `atlases/<id>/bindings.json`: for each compatible in `dt.json`, the binding as built: file, project, patched or not,
   properties `{name, type, required, deprecated, default, enum, declared_in}`, child binding, bus.
4. `atlases/<id>/platform/<key12>/{violations.json, overlay.json, platform.json}` and `platform/index.json`: previews.
5. `<atlas dir>/platforms/ledger.jsonl`: one row per build, `{fw_commit, manifest_commit, basis, lock, key}`; back-filled
   once from existing stamps' `west[]`.
6. `<atlas dir>/platforms/declared.json`: the engineer's pairings.
7. `<atlas dir>/platforms/timeline.json`: C9.
8. `<atlas cache>/mirrors/<project>.git`, `<atlas cache>/modules/<project>/<sha12>-p<patchset8>/`,
   `<atlas cache>/modules/index.json`.
9. `schemas/platform.schema.json` (the stamp object, the ledger row, `bindings.json`, the binding difference) and
   `schemas/decode.schema.json`.
10. `src/embarch_atlas/data/decode.toml`: the decode table (part C).

**Schema fields, `graph.json`**

11. Address kind `sw:<west project name>`, form `^sw:[A-Za-z0-9_.-]+$`, home plane `bind`.
12. Top-level `platform{key, manifest, build, basis, zephyr{version, describe, fork, distribution}, since{commit, date,
    commits}, counts{projects, used, patches, local, backports}, headline}`: `headline` is the MAP line, so the tab
    computes no text. Section kind: dict.
13. Top-level `sw[]`: `{id, name, root, version, sha, revision, patches[{path, class, reason, drop_when}], status,
    from, used{tus, headers, dts, bindings, kconfig}, role (kernel, hal, lib, bootloader, distribution, product),
    code_root}`. `code_root` is the root of the `code:<root>:` addresses of that project, which is the module
    directory's basename and not always the project name. Section kind: list by id.
14. `nodes[]` of kind module gain `sw`: the `sw:` id of the project the module belongs to.
15. The MCU tile's panel gains `rows[]` item `{kind: "platform", text, tone, target: "sw:zephyr"}`.
16. `diff.json` gains a leading `platform{moved, from, to, projects[], patches{added, dropped, refreshed}, used_changed{n,
    of, by_dir[]}, bindings[], findings{platform[], firmware[], both[], unattributed[]}, isolated}`.

**Rules** (registry rows; a ninth class `platform`, see Q5)

17. `platform-mixed`, warning, subject `sw:<project>`, not waivable: a used project was built from a tree other than
    the commit's.
18. `platform-unverified`, info: `manifest: unknown`; names the missing basis and the verb that supplies it.
19. `platform-floating`, info, subject `sw:<project>`: the manifest pins a branch.
20. `platform-patch-carried`, info: a patch reverse-applies on the pristine pinned tree, so the base already has it.
21. `platform-patch-fails`, error at build: a listed patch does not apply to the pinned revision. Recorded in
    `bump/state.json`; no atlas.
22. `platform-toolchain`, info: the SDK in use is not the one the built Zephyr's `SDK_VERSION` names.
23. `dt-property-deprecated`, warning, subject the `dt:` node: the built devicetree sets a property its binding marks
    deprecated. The early warning of part C: it fires one release before the build fails.
24. `dt-property-undeclared`, error, subject the `dt:` node: a property set in the board's own devicetree sources that
    the binding of the (candidate or failed-build) platform does not declare; `values.now_in` names the binding that
    declares it. Runs in the preview, and in `update` when a build fails, so the failure of the brief's case reads as one
    named finding.
25. `decode-unproven`, info: a decoder row was picked by version range and its probe did not pass; the lookups that use
    it say so.

**Lookups and verbs**

26. `platform [<atlas>] [<project>] [vs=<atlas>] [--timeline]` as a CLI verb and one MCP tool.
27. `binding <compatible> [vs=<atlas>]` as a CLI verb and one MCP tool. The tool count goes from forty-four to forty-six.
28. `platform declare`, `platform preview`, `platform restore`, `platform lock --write`, `platform gc`.
29. Every `src:` line: `· platform <key8> <exact|mixed|unverified>`, plus `tree not on disk` when it applies.
30. `update` stops: the drift guard is replaced by the tree-hash comparison against the commit's lock. A differing
    workspace no longer stops a bump; it routes the build to the store. A bump stops for `platform-patch-fails` only.
31. `status`: one line per target, the workspace against HEAD's lock, naming each differing project and whether the
    difference is a revision, a patch set or a stray edit.

**MAP lines and tab elements**

32. The `Platform:` headline line, the two `>` blocks of §3.1, and a `## Platform` section listing used projects and
    patches.
33. The MCU panel row, the platform panel, the timeline strip, and a `platform-moved` banner at the top of the
    changed-since view.

## 6. Recommendation

**Build the locked platform: a commit's platform is a lock with a content key, proven by tree hashes; the atlas builds
in the workspace when the workspace already is that lock and from a content-addressed store when it is not; the
build's own used-file ledger says what the platform means for this image.**

### Trade-offs against the runners-up

| | Locked platform (C2+C10+C5) | Workspace per commit (C1) | Lock in the repo (C8) |
|---|---|---|---|
| Writes in the engineer's clones | none | worktree registrations | one committed file |
| Sees patches | yes, by tree hash | only with the same hash machinery | yes |
| Disk for ten commits on one older platform | one copy | two copies kept, eight rebuilt | as its build route |
| Separate manifest repo, branch pins | ledger, declaration, by-date proposal | the same problem, unsolved | solved going forward |
| New moving parts | mirror with alternates, store index, thin workspace | worktrees | a file and a habit |
| Largest risk | a thin workspace `west build` rejects; alternates to a clone that later loses objects | the engineer's `git worktree prune` | adoption in client repos |

The store's two risks are checked first, in unit A3, on an invented fixture. If the thin workspace fails, the fallback
is C1's directory layout fed from the same store entries, and nothing else in the design changes.

### Staged path

Stage A makes builds exact and honest. Stage B makes the platform visible. Stage C makes it predictive.

| # | Stage | Repo | Deliverable | Invented-fixture test | Depends on |
|---|---|---|---|---|---|
| A1 | A | embarch-atlas | `schemas/platform.schema.json`; `platformlock.py`: resolve a pin at a commit for both topologies, imports through west's importer, patch list parsed; bases `commit`, `none` | A fixture repo `tern-fw` with three commits whose `west.yml` pins `zephyr` at three tags of a ten-file fake Zephyr repo and imports a two-project sub-manifest; the lock at each commit matches a hand-written one | none |
| A2 | A | embarch-atlas | `treehash.py`: expected tree (commit + patches, index only) and workspace tree (index only), with the atlas's own object directory; proves the engineer's clone is byte-identical before and after | Fake Zephyr clone with one `git apply` patch applied, one with a stray edit, one with an untracked file: three verdicts, and a recursive hash of the clone's `.git` unchanged | A1 |
| A3 | A | embarch-atlas | `modstore.py`: mirror with alternates, store entry as a committed patched worktree, index file, thin workspace generator; **the feasibility gate** for `west build` in a thin workspace, with the C1 layout as the coded fallback | Fake workspace builds a native_sim hello app from a thin workspace whose Zephyr is a store entry; a shallow fake clone lacking the tag yields "not local" | A2 |
| A4 | A | embarch-atlas | `build.run_build` routes: exact in place, differs through the store, unknown as today; stamp `platform` object; `mixed` with one finding per project; `update`'s stop replaced (item 30); `status` line (item 31) | `tern-fw` at an old commit with the workspace on the new fake Zephyr: stamp says `differs` / `exact`, the workspace's hash is unchanged; with the tag deleted from clone and mirror and fetch off: `mixed`, one `platform-mixed` row | A3 |
| A5 | A | embarch-atlas | Fetch into the mirror behind `[platform] fetch`; `fetched[]`; keep-the-last-two (`platform gc`, `evicted[]`, index), `platform restore` | Fetch from a local bare "remote" fixture; four platforms built in turn leave two; `restore` brings the third back with the same tree hash | A4 |
| A6 | A | embarch-atlas | `usedfiles.py`: the ledger from the build outputs for every sysbuild image; platform key over used projects; `fw_module_is_worktree` asserted; bindings and Kconfig sources checked directly | Fixture build with a two-image sysbuild and a binding planted in the main checkout: the leak is named; an unused project's revision change leaves the key unchanged | A4 |
| A7 | A | embarch-atlas | Bases `recorded`, `declared`, `by-date`; the ledger with back-fill from old stamps; `platform declare` | Fixture with `tern-manifest` as a separate repo whose history is rewritten once: `recorded` survives, `by-date` is `proposed`, a declaration wins | A1, A4 |
| B1 | B | embarch-atlas | Contract first: `sw:` address kind, `platform{}` and `sw[]` in graph schema 4, `SECTION_KIND` entries, `graph.v4` fixture extended, `diff.json` platform block schema | Schema validation of the extended `pl1` fixture; a schema-3 reader test still passes | A4, A6 |
| B2 | B | embarch-atlas | `join` writes `platform{}`, `sw[]`, module `sw` links, the MCU panel row; `bindings.json`; MAP headline, blocks and section; `src:` line | Golden MAP.md for Tern-2 in the three states (exact, differs, mixed) | B1 |
| B3 | B | embarch-atlas | `platform` and `binding` lookups, CLI and MCP; timeline (C9) from history | Timeline of the three-commit fixture: two runs; lookup text golden files; MCP tool count test moves to forty-six | B2 |
| B4 | B | embarch-atlas | `bindingdiff.py` and the diff's leading platform block: projects, patches, used files changed, binding differences, findings in four bins | Two fake Zephyr tags where `vref-settle-us` moves to a child binding and one property becomes required: both reported, the move marked; a finding whose evidence file changed lands in `platform` | B2, A6 |
| B5 | B | embarch-ui | The MCU panel row, the platform panel, the timeline strip, the platform-moved banner, drawn only from backend fields | The UI's fixture graph with the three states; a snapshot per state | B1 |
| B6 | B | embarch-doc | `embarch-atlas/design.md` and `map.md`: the platform section, the tool count, the stamp | `scripts/check-docs.py` green | B3 |
| C1 | C | embarch-atlas | `decode.toml` and `decode.py`: rows keyed by Zephyr version range and fork, each with a probe; `shellcmds.py` and the kernel-object readers of `flow.py` moved onto it; `decode-unproven` | Two fixture ELFs with the two shell layouts the code names today: each picks its row by probe when the version is withheld | B1 |
| C2 | C | embarch-atlas | Rules 20, 22, 23, 24 in the registry (class per Q5); the explained build failure in `update` | The moved-property fixture: `dt-property-undeclared` with `now_in`; a deprecated property raises a warning on a build that passes | B4 |
| C3 | C | embarch-atlas | `platform preview` and `diff --isolate`; `platform/<key12>/` as a served patch | Preview of the fixture's next tag reports the moved property before building; the cross build puts one seeded finding in `platform` and one in `firmware` | C2, A5 |
| C4 | C | embarch-ui | The dashed candidate on the timeline and the preview's findings as a selectable configuration | Fixture snapshot | C3, B5 |
| C5 | C | embarch-atlas | `platform lock --write` and basis `lock`, `platform-lock-stale` (only if Q3 says yes) | Lock written, commit amended in the fixture, basis reads `lock` | A7 |

A3 is the gate: nothing after A3 starts until a thin workspace builds on the fixture or the fallback layout does.

## 7. Open questions

Each is also in `questions.md`.

**Q1. Should store entries be worktrees of an atlas-owned mirror, or worktrees of the engineer's own clones as the
proposal's part A said?** Recommended: **the atlas-owned mirror**, borrowing objects from the engineer's clone through
an alternates file. It writes nothing in the engineer's clones, it is the same mechanism the missing-revision fetch
already needs, and it lets one tree serve many commits. The alternative, `git worktree add` in the engineer's clones, is
simpler and is what was first proposed, but it registers atlas worktrees inside their `.git` and their
`git worktree prune` can break a build.

**Q2. For a product whose manifest is in its own repo, how should the atlas pair an older firmware commit with a
manifest commit?** Recommended: **record the pair at every build from now on, propose by author date for older commits,
and let the engineer confirm a range with one command**; until confirmed the atlas is `unverified`, never `exact`.
Alternatives: trust the date silently (wrong when the manifest history was rewritten), or refuse to build older commits
of such a product.

**Q3. Should the atlas offer to write a lock file the engineer commits (`embarch/platform.lock`)?** Recommended: **yes,
as an opt-in built last**, offered by `init`, off by default. It is the only thing that makes a branch-pinned project
and a separate manifest repo exact for future commits. The cost is one more file in a client's repo.

**Q4. May the atlas fetch from the network on its own during a hook-driven bump?** Recommended: **no: fetch only when
`atlas.toml` says `[platform] fetch = true` or the command carries `--fetch`**; otherwise the build is `mixed` and names
the missing revision and the command that fetches it. The owner's answer allowed fetching into the atlas's cache; this
asks whether a background hook may do it unasked.

**Q5. Should platform findings get a ninth rule class, `platform`, or join an existing one?** Recommended: **a ninth
class**. They are about the build's inputs, not the hardware, the documents or the map, and a `drc` reader wants them
under one heading. The alternative is `firmware-vs-hardware` for the devicetree-property rules and `documentation` for
the rest, which hides `platform-mixed` among unrelated rows.

**Q6. When the workspace differs from the commit's lock only by an uncommitted edit the engineer made inside Zephyr or
a module, which platform should the atlas of HEAD describe?** Recommended: **the commit's lock, built from the store,
with a `status` line naming the edited files**. The atlas then describes what the commit pins, and the engineer's
experiment is visible and not baked into a stamp. The alternative is to build what is on disk and mark the atlas
`mixed`, which is today's behaviour with a label.

**Q7. Is one extra build acceptable for `diff --isolate` (firmware B on platform A), and should the hook ever run it?**
Recommended: **by hand only**. It turns "which findings changed because of the bump" from an attribution by evidence
files into a measurement, for the time of one build.

**Q8. Should the module store and mirrors be per product (inside the atlas folder) or per machine (shared by every
product on the desk)?** Recommended: **per machine, under the user's cache directory**, holding upstream trees only; a
tree with a product's patches applied is keyed by the patch hashes and so is never shared by accident. Two products on
one Zephyr release then share its tree. The alternative keeps each product self-contained at the price of duplicate
trees.
