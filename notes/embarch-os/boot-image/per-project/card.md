# boot-image/per-project: Does one guest image serve every firmware project, or does each project get its own?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/per-project` |
| State | decided |
| Depends on | `kernel/base`, `boot-image/layers`, `boot-image/placement/toolchains` |
| Unblocks | `boot-image/snapshots/build-cache`, `bench-box/role/project-knowledge` |
| Recommended | D |

Whether the box's guest differs by firmware project, and if so what names the difference. Under [kernel/base](../../kernel/base/card.md) every result names the OS commit beside the firmware commit; this card decides whether those two commits together name the whole build environment of a project. The leaf: [README.md](README.md); the Open item it answers: [01-image.md](../01-image.md#open) item 4.

## The options

The leaf's letters are kept. The leaf's **B, one image per project** (innovation 2, buildability 3), is left off: N images to build and keep, a guest switch per task and the engineer's work split across guests; D's composed form is B's lighter version.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. One image for every project** | One guest image; what differs per project is its `west` workspace and its toolchain set, both named by the commit and kept outside the image ([toolchains](../placement/toolchains/card.md)) | Under the toolchains card the image carries only generic tools, the same for every project; one guest keeps all of a 32 GB T480 for the one build that runs at a time; nothing to build | Anything else a project needs (a Python package, a vendor tool) is installed by hand or by the agent, and named by nothing | 1 | 5 |
| **C. One shared image plus a layer per project** | A project overlay with its toolchains and module tree on top of the shared image | A known layering | A qcow2 overlay is written against one exact backing image, so every guest-image update invalidates every project layer (inference) | 2 | 3 |
| **D. The project defines its guest, composed** | The project carries a small fragment over the EmbArchOS guest definition: its toolchain pins and any extra packages. The box composes the project's world as a branch ([layers](../layers/card.md) F) of the one shared image plus that fragment, not as a separate image | The firmware commit, the OS commit and the fragment name the whole build environment; a project moved to a new box gets the same world; an environment change is reviewed with the code that needs it; under round 8 the engineer gets a world per project, opened like a branch | A definition tool not yet chosen ([kernel/base](../../kernel/base/card.md) Open item 2); a fragment format; composition time per project, unmeasured; the engineer switches worlds when switching projects | 4 | 2 |
| **E. One guest, a container per project inside it** | Podman inside the guest runs a project's published container image | Stock; a project that already publishes an image runs it there | Development containers, newly applied; each project has to name one, and Zephyr's image carries every architecture's toolchain ([docker-image](https://github.com/zephyrproject-rtos/docker-image)) | 2 | 4 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; every option shown was rated by both. **The briefs disagree on what D's buildability covers**: the buildable brief rated D as a guest built per project commit (2, 3 to 6 weeks once the definition tool exists, inference); the innovative brief argues for the composed form, a fragment over the shared image. The judge keeps 2, since composition still needs the definition tool. **One correction to the innovative case (judge):** once the toolchain lives outside the image ([toolchains](../placement/toolchains/card.md) D or F), two projects that pin different SDKs no longer break A; what D adds over A is everything else a project needs, named by a commit.

## The innovative case

"Builds from a commit" is decided for the firmware, and `kernel/base` made it true of the OS; D closes the gap between the two, which is what a project needs from the machine. A firmware repo already carries half of it (`west.yml`, `SDK_VERSION`), and development tools already accept an environment defined in the repo (`devcontainer.json`, [Development Container specification](https://containers.dev/implementors/spec/)). With D a box serves many projects without one project's extra packages leaking into another's builds, and a second box gets the same world from the same commits.

## The buildable case

Under the toolchains pick the guest image carries only generic tools, the same for every project, so one image serves them all and the note's reason for a per-project image, "it keeps the box small", is met by the cache: a project fetches only its own toolchains. A project that brings its own container image runs it with Podman in the same guest, so E needs no decision here. D asks every firmware repo for a definition, and teams the owner does not control may not take one; [bench-box/role/project-knowledge](../../bench-box/role/project-knowledge/card.md)'s buildable case raises the same objection to committing `embarch/` into a team's repo, which `embarch init` deliberately does not do.

## Recommendation

**D** (recommended), **composed over the shared image, reached through A with E allowed**: the first box runs one guest image for every project, and a project with its own container runs it inside; D's fragment arrives with the definition tool, and where the repo is someone else's, the fragment is carried by hash beside the project, as `project-knowledge` E carries the project's `embarch/` snapshot, rather than committed. It is the most innovative option the buildable case cannot sink: that case shows D is not needed for toolchains, which this card concedes, and objects to a committed file, which the carried fragment avoids; it does not show D cannot be built. **What choosing it costs:** the definition tool first; a fragment format; composition time the first time a project's world opens; disk for a branch per project; results that name the fragment's hash beside the two commits; and an engineer who switches worlds with projects.

## Decision

Owner, 2026-11-29: **D, composed over the shared image, reached through A with E allowed.** A project carries a small fragment over the shared guest definition (toolchain pins, extra packages), and the box composes the project's world as a branch of the one image. The first box runs one guest image for every project, and a project with its own container image may run it inside.

## Open

1. **Whether `devcontainer.json` can serve as the fragment.** Unchecked.
2. **Where the fragment lives** for a repo the owner does not control: committed, or carried by hash with the hand-off as in [bench-box/role/project-knowledge](../../bench-box/role/project-knowledge/card.md) E, whose Open item 2 names this leaf.
3. **Disk and build time per project**, unmeasured ([apps/02-builds.md](../../apps/02-builds.md#open) items 2 and 3).
