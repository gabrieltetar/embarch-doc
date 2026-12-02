# bench-box/role/project-knowledge: Does the box need the engineer's embarch/embarch.toml, or only a commit and a test plan?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `bench-box/role/project-knowledge` |
| State | decided |
| Depends on | `bench-box/first-proof/plan-format`, `network/crosses`, `kernel/base`, `kernel/family` |
| Unblocks | `bench-box/first-proof/report` |
| Recommended | E |

What the box knows of the engineer's project beyond a commit. `embarch-api` finds its config by `--config`, then an environment variable, then an upward search for `embarch/embarch.toml`, whose `[core]` names a Core with its tokens and whose `[[projects]]` say how to build ([embarch-api config](../../../../../embarch-api/interfaces/config.md)). **By default that folder is not in the commit**: `embarch init` keeps `embarch/` out of git through `.git/info/exclude` ([umbrella decision 12](../../../../../embarch-umbrella/decisions/integration.md)), a fact both briefs found and the leaf's options A and D did not allow for. The answer decides what a hand-off carries and what a result can name. The leaf: [README.md](README.md); the Open item it answers: [01-role.md](../../01-role.md#open) item 6.

## The options

The leaf's B, C and D keep their letters; E is the innovative brief's. The leaf's **A, the box reads `embarch/embarch.toml` from the commit and replaces only `[core]`** (innovation 2, buildability 2), is left off: by default the file is not in the commit, and replacing one section needs a merge the config loader does not do.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. The hand-off carries the build recipe** | Command, chip and artifact path in every task; the runner writes a temporary config | Nothing kept on the box | Every hand-off repeats the recipe, and a wrong recipe builds the wrong thing | 2 | 4 |
| **C. The box keeps its own config per project** | Set up once by the person; a hand-off names the project; the runner passes the file with `--config`, which wins over the search. Its `[[projects]]` entry uses `discovery = "zephyr-west"`, so chip, artifact and build command come from the commit's own build files, and its `[core]` names the host's Core with `base_url = "auto"` and the host's address, so `embarch-api` uploads the artifact's bytes rather than sending a path Core on the host cannot read ([embarch-api deployment](../../../../../embarch-api/spec/deployment.md) §4; inference, untried on a virtual machine) | Stock `--config`; nothing in the commit changes; the file `embarch init` would write on a box that hosts development anyway | Drifts from the workstation's copy without a sign; a study's limits and saved benches are not part of what a result names | 1 | 4 |
| **D. The box takes the commit's whole `embarch/` folder** | Config, saved benches, studies and tests; only `[core]` and the bench's identities are the box's own | The bench-side definitions travel with the code | The folder is excluded from git by default; an override for `[core]` is an include mechanism umbrella decision 11 rejected as new loader code, a suite change; saved benches carry no probe serials and are re-bound by the person's Make live | 3 | 2 |
| **E. A project snapshot by hash, beside the commit** | The hand-off names three things by hash: the firmware commit, **a tree object made from the project's `embarch/` folder at hand-off time** (config without `[core]`, saved benches, studies, tests), and the task. On the box only `[core]` and the bench identities are its own, written by the runner into the file it passes with `--config`. **Every result names the firmware commit, the `embarch/` tree, the OS commit and the bench** | A changed limit changes the verdict at the same firmware commit, so "every result traces back to source" needs the definitions too; HIL already keeps definitions by hash in Core ([hil/12-prevention.md](../../../../hil/12-prevention.md)), and E carries the same rule across the pipeline; it fits decision 12 rather than fighting it; it cannot drift, by construction | A snapshot step on the workstation (inference: git's own object commands, or a bundle of a separate store); `[core]` holds tokens and must be dropped before anything leaves the workstation; a team that commits `embarch/` has two possible sources, and the record must say which; the tree has to cross the route, and large objects are open ([network/crosses](../../../network/crosses/card.md) Open item 4) | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate E, and the judge does.** E is 3: new code on the workstation (the snapshot) and in the box's runner (unpack, write the config, pass `--config`), with C's untried `base_url = "auto"` path underneath. The briefs agree that the commit does not carry `embarch/`, that A and D rate 2 for buildability, and that `--config` is the override; they disagree on C, which the innovative brief rates 1 as a build server's per-project config and the buildable brief picks.

## The innovative case

"Every result traces back to source" (round 4) is half true if the study, its limits and the saved bench are not part of the source: a changed limit changes the verdict at the same firmware commit. E names them by hash beside the commit, so the hash the hand-off names and the hash Core runs are one, and a result can be re-run from four hashes. It respects the suite's own rule for repos owned by someone else, where `embarch/` stays out of the committed tree. C drifts from the workstation's copy without a sign; E cannot drift.

## The buildable case

`embarch-api` takes `--config` over everything else, so the runner passes the box's own file for the project the hand-off names, and nothing in the commit has to change. The `zephyr-west` discovery reads chip, artifact and command from the commit's build files on every call; studies and tests reach Core by hash through the task object, so the commit's `embarch/` folder is never needed. D needs teams to commit `embarch/`, which `embarch init` deliberately does not do, and a loader change to override `[core]`.

## Recommendation

**E** (recommended), **reached through C**: the first box keeps its own config per project and passes it with `--config`, which is exactly the file E's runner later writes; the snapshot replaces the hand-kept `[[projects]]`, and carries studies, tests and saved benches, once the hand-off can carry a tree. It is the most innovative option the buildable case cannot sink: that case's objections, a committed folder and a loader change, are D's, and E avoids both. **What choosing it costs:** a snapshot step on the workstation; `[core]` and its tokens stripped before anything leaves; a tree carried over the route; a record naming four hashes, where the OS commit is an image hash or "stock, unpinned" while the first proof runs a stock host ([kernel/base](../../../kernel/base/card.md)); and C's `base_url = "auto"` path tried on a virtual machine first.

## Decision

Owner, 2026-11-29: **E, reached through C.** A hand-off names by hash the firmware commit, a tree made from the project's `embarch/` folder at hand-off time (its config without `[core]`, saved benches, studies and tests) and the task; every result names those, and the OS commit. The first box keeps its own config per project and passes it with `--config`.

## Open

1. **Whether a flash from the guest uploads the artifact end to end**, untried without a board. The rest is tried on the T480: with `base_url = "auto"` and `host = "10.0.2.2"`, the guest's `embarch-api` finds the host's Core at its default loopback bind through QEMU's user networking and classes it remote, the class that uploads; a declared URL is classed same-machine ([t480-measured](../../t480-measured.md#core-from-a-guest), [kernel/family](../../../kernel/family/card.md) Open item 4).
2. **The boot-image pass's `boot-image/per-project` leaf**, not yet carded: what the box keeps per project.
3. **The same question is open in** [16-idea](../../../16-idea-builds-from-a-commit.md#open) item 1 and, in part, [workstation/02](../../../workstation/02-handing-work-to-the-box.md#open) item 3. Whether those link this card is left to the owner's session.
