# boot-image/build-site: Are the box's images built on the box, on the workstation, or in CI and downloaded signed?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `boot-image/build-site` |
| State | decided |
| Depends on | `kernel/base`, `network/crosses`, `permissions/root`, `boot-image/layers` |
| Unblocks | `boot-image/identity`, `boot-image/updates/trigger`, `boot-image/updates/offline`, `boot-image/updates/rollback`, `boot-image/workstation` |
| Recommended | F |

Where the host and guest images are built from their definition. [kernel/base](../../kernel/base/card.md) made EmbArchOS a repository whose images are outputs of a pinned definition, an update a commit the person signs, and the first proof a stock host and guest; this card decides which machine turns the definition into bytes, and so whose hands touch what the person signs. The leaf: [README.md](README.md); the Open item it answers: [01-image.md](../01-image.md#open) item 3.

## The options

The leaf's B and E keep their letters. **Both briefs added an option and both called it F**: the innovative brief's keeps F here, and the buildable brief's becomes G. Left off: the leaf's **A, on the box** (innovation 3, buildability 2): the host would run an image builder as root on the sealed side, or the guest would build the host's image and the agent's root would touch the bytes the person signs; **C, on the workstation** (2, 3): a multi-gigabyte object over the pipeline, which `network/crosses` leaves open (its Open item 4), built under the account the agent runs as today ([hil/12](../../../hil/12-prevention.md#a-persons-act-what-a-ui-card-can-prove-and-what-it-cannot), inference); **D, both compared** (4, 2): it needs bit-identical images, and `kernel/base` records that pinned is not reproducible, so the hashes would not agree today.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **B. In CI** | EmbArch's CI builds and signs both images, as it does suite releases; the box downloads them and checks them offline | The suite already decided Sigstore keyless signing from GitHub Actions and has an offline `verify-release` ([release-signing proposal](../../../../embarch-release-signing-proposal.md)); a public-repo runner has 4 CPUs, 16 GB and 14 GB of SSD ([GitHub-hosted runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners), as the buildable brief read it); the box's CPU stays on firmware builds, the host never runs an image builder | Every guest change waits for a CI build; an agent's proposed diff reaches the person untested | 2 | 4 |
| **E. Split by image** | The host downloaded whole and signed; the guest built on the box from its definition | Each image built where its owner is: the trust anchor in CI, the agent's world beside the agent | Two build paths; the guest build needs package sources reachable from the box; build time on a T480 unmeasured | 3 | 3 |
| **F. The box tests the agent's proposals before the person sees them** | As E, and the box also builds a **candidate** guest from every diff the agent proposes, boots it as a branch ([layers](../layers/card.md) F), runs the smoke plan and the plans whose results the diff should touch, and attaches the comparison to the proposal. A candidate's results are never evidence about the main world; each names its own node | The person signs a measured change, not a guess: "this diff adds a newer CMake; the smoke plan and last night's plans pass on it, results unchanged"; a candidate is one more branch of the agent's world, so building it asks no one | Package sources on the box; a candidate build and its plans take box time in quiet windows; the comparison is new code across the image build, the runner and the proposal | 4 | 2 |
| **G. None for the first box** | No image is built: a stock Debian installer for the host and a stock Debian cloud image for the guest ([Debian cloud images](https://cloud.debian.org/images/cloud/)), set up by a script kept in the definition repository, which becomes the definition's first draft | Stock everything; it is `kernel/base`'s decided first stage | Nothing about the box is pinned beyond the script's commit and the Debian release | 1 | 5 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 2**: E's two paths (3) plus a candidate build, a branch boot and a plan comparison, with image build time on a T480 unmeasured. **The innovative brief did not rate G, and the judge gives it 1**: a stock install is what any bench computer runs. The briefs agree that the host's image belongs in CI; they differ on where the guest is built and on whether the first box builds anything.

## The innovative case

`kernel/base` decided that the agent's guest changes are a diff it can propose, and named the cost: review work for the person. F makes that review cheaper by having the box do the work first. The host is the trust anchor and stays where the suite's releases are already built, CI, signed and checked offline. A candidate guest is one more branch of the agent's world and has no consequence outside it, so the box may build and try one without asking. No bench computer tests a change to its own environment before asking for it.

## The buildable case

The first box builds nothing: a stock Debian 13 install and a stock cloud image, configured by a script in the definition repository, which is what `kernel/base` decided. When the definition exists, CI builds both images from the commit the person signs, with the signing the suite already uses, and the box checks them offline as `embarch verify-release` checks a suite release. The box needs no package sources of its own, and the host never runs an image builder. Building on the box means an egress rule from the host to package sources and 15 to 60 minutes of CPU per image (inference).

## Recommendation

**F** (recommended), **with both signed images built in CI, reached through G**: the first box builds no image; when the definition exists, CI builds and signs the host and guest images (B); and the box builds and tests a candidate guest from each diff the agent proposes, before the person sees it. **The judge moves F's signed guest to CI** (inference): an evidence build boots from the signed guest image ([build-cache](../snapshots/build-cache/card.md) F), so that image should not be built where the agent is root; a candidate needs no signature, so building it on the box costs nothing in trust, and the innovative brief itself lets the guest half start in CI. It is the most innovative option the buildable case cannot sink: that case's objections are to the host building itself and to an agent touching bytes the person signs, and this form does neither. **What choosing it costs:** two build paths, CI for signed images and the box for candidates; package sources reachable from the box, or carried to it; box time for candidate builds and their plans, in windows with no plan running; and a comparison attached to each proposal.

## Decision

Owner, 2026-11-29: **F, with both signed images built in CI, reached through G.** The first box builds no image: a stock Debian host and a stock Debian cloud image for the guest, set up by a script that becomes the definition's first draft. Once the definition exists, CI builds and signs the host and guest images, and the box builds and smoke-tests a candidate guest from each diff the agent proposes, attaching the comparison before the person sees it.

## Open

1. **Package sources for a candidate build on an offline box**: it builds only from what it holds ([updates/offline](../updates/offline/card.md)); snapshot.debian.org serves the archive as of any date ([snapshot.debian.org](https://snapshot.debian.org/)), which also pins them.
2. **Image build time** on a T480 and on a CI runner. Unmeasured.
3. **The tool that defines the images** ([kernel/base](../../kernel/base/card.md) Open item 2).
4. **How the hosted suite is installed and updated on a sealed host**, which no leaf holds ([questions.md](../../workflow/passes/2026-11-29-boot-image/questions.md#open) item 1(a)).
5. **Whether D, two builds compared, becomes possible** once the images are reproducible; it stays open and nothing else changes.
