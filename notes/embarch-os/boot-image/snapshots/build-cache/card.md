# boot-image/snapshots/build-cache: Does the build cache sit inside the rollback scope or outside it?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `boot-image/snapshots/build-cache` |
| State | decided |
| Depends on | `kernel/base`, `boot-image/placement/toolchains`, `boot-image/per-project`, `boot-image/snapshots/workspace` |
| Unblocks | `boot-image/snapshots/retention`, `boot-image/snapshots/during-plan`, `boot-image/snapshots/dut-state`, `bench-box/hardware/storage` |
| Recommended | F |

Where the toolchain downloads, module trees and compiler cache shared across builds live, and who may write them. A cache the agent can write is a cache it can poison, and a poisoned object reaches a later build that names a clean commit; a cache a rollback drops costs a slow rebuild, not a wrong one (the leaf's inference). The leaf: [README.md](README.md); the Open item it answers: [02-snapshots.md](../../02-snapshots.md#open) item 2, its build-cache half.

## The options

The leaf's C, D and E keep their letters; F is the innovative brief's. Left off: the leaf's **A, inside** (innovation 1, buildability 5): every rollback re-downloads toolchains and module trees; **B, outside, writable by the agent** (2, 5): it survives, and the agent can poison it.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **C. Outside, on the host, by content hash** | Written only by builds the host observes; read-only to the agent; ccache can read a cache without adding to it (`read_only`, [ccache manual](https://ccache.dev/manual/latest.html)) | The agent cannot poison it | Builds run in the guest, so the host observes none; something trusted has to write it, which needs host-observed builds first | 3 | 2 |
| **D. Split** | Downloads (SDK versions in their version folders, module git objects) on the kept disk ([layers](../../layers/card.md) G), shared across commits and projects; the compiler cache on the system disk, so a rollback drops it | One setting each for `west`, the SDK and ccache; a tampered download is a different name rather than a silent substitute where it is named by a git object id (inference) | An SDK folder named by its version can be altered under that name by the agent, who is root of the kept disk (judge, inference) | 2 | 4 |
| **E. No cache for evidence** | A build whose result becomes evidence is pristine, with ccache off (`USE_CCACHE=0`, [Zephyr USE_CCACHE](https://docs.zephyrproject.org/latest/build/cmake-ref/variable/USE_CCACHE.html)); an exploratory build uses any cache and its result says so | "Pristine for evidence, incremental for speed" ([apps/02-builds.md](../../../apps/02-builds.md#ideas)); two build options picked by kind of build | Every evidence build pays a full rebuild on a small box; the toolchain it uses is still the agent's to change | 2 | 4 |
| **F. Two caches, and evidence builds run sealed** | An evidence build runs in a throwaway build guest booted from the signed guest image, never the agent's world, given only the host's read-only workspace ([workspace](../workspace/card.md) F) and the project's toolchain volume ([toolchains](../../placement/toolchains/card.md) F), run as a plan step with no model. It reads and writes a cache the host keeps by content hash, which only such builds write. The agent's own builds use a cache inside its world that rolls back with it | Evidence builds become incremental without trusting the agent, so "pristine for evidence" stops costing a full rebuild; ccache already has the shape: shared storage, a read-only mode, a key over the compiler, its options and the source | A build guest per evidence build: RAM and boot time on a T480, unmeasured; ccache's direct mode can miss a new header in rare cases, so the sealed cache keeps the defaults; module trees want the same treatment, held per manifest by the host (inference) | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 2**: it is C made possible by a host-driven throwaway build VM per evidence build, which the buildable brief prices at 3 to 5 weeks (inference) and rates C at 2 for lacking. The briefs agree that a cache the agent writes must not reach evidence; they differ on whether evidence builds go without a cache or get a sealed one.

## The innovative case

The leaf's own inference is right, and C alone does not cure it while the build runs in the agent's guest: the host sees that a build happened, not that its outputs are honest. F moves the evidence build to a machine the agent never touched: a fresh guest from the signed image, given only inputs the host chose. Its cache is written only by such builds, so a hit is an object a sealed build produced from the same inputs. The agent keeps a fast private cache for exploring, and a rollback costs it only a slow rebuild. Speed and evidence stop pulling against each other on a small box.

## The buildable case

Downloads on the kept disk, each named by its version or its git object id, are shared across commits and projects and survive every rollback; the compiler cache on the system disk goes with a rollback, which costs a slow rebuild, not a wrong one. Evidence builds are pristine and cacheless, so nothing the agent wrote into a cache reaches a result, and exploratory builds say they used one. A cache only observed builds write needs a throwaway build VM per evidence build first, and each evidence build then pays a VM boot.

## Recommendation

**F** (recommended), **reached through D with E's rule**: the first box keeps downloads on the kept disk and the compiler cache in the rollback, and builds evidence pristine and cacheless; evidence builds move into a sealed build guest once the toolchain volume and the host checkout exist, and fill the host-kept cache from then on. It is the most innovative option the buildable case cannot sink: E is F with the sealed cache empty, and the buildable case prices the build VM without arguing it cannot be built. **What choosing it costs:** a build guest per evidence build, its RAM and boot time unmeasured; a host-held module tree per manifest; ccache kept on its defaults; and, until then, an evidence build whose toolchain sits on a disk the agent writes, which [toolchains](../../placement/toolchains/card.md) F closes.

## Decision

Owner, 2026-11-29: **F, reached through D with E's rule.** Evidence builds run in a throwaway build guest booted from the signed guest image, given the host's read-only checkout and the project's toolchain volume, with a cache the host keeps by content hash that only such builds write. The first box keeps downloads on the kept disk and the compiler cache in the rollback, and builds evidence pristine with no cache.

## Open

1. **Whether the `west` module tree can be held by the host per manifest** for a sealed build guest. The guest itself is measured on the T480: a fresh overlay of a prepared image is ready in 12 s and holds 0.8 GB, and a clean build needs 2.5 GB inside it ([bench-box/t480-measured.md](../../../bench-box/t480-measured.md#booting-a-guest)).
2. **One cache or one per project**: [filesystem/01-workspace.md](../../../filesystem/01-workspace.md#open) item 3. Under F the sealed cache is keyed by content, so sharing it across projects is safe by construction (inference); whether that item links this card is left to the owner's session.
3. **[bench-box/hardware/storage](../../../bench-box/hardware/storage/card.md)** names this leaf in its Open item 2 and leaves build caches inside the guest until it is decided; under F the agent's cache stays in the rollback and the sealed cache sits on the host's side of that card's trust line.
