# boot-image/identity: How is an image's identity shown to a person: a hash, the OS commit, a version name, or words?

**Status:** draft, 2026-12-01.

| Field | Value |
|---|---|
| Id | `boot-image/identity` |
| State | decided |
| Depends on | `kernel/base`, `network/crosses`, `ui/surface`, `permissions/root`, `boot-image/build-site` |
| Unblocks | `boot-image/updates/rollback`, `boot-image/updates/version-skew` |
| Recommended | F |

How a person tells which image a box ran. Every result already names the OS commit and records the image hash ([kernel/base](../../kernel/base/card.md)); this card decides what a person reads and compares, on the box's face, the task page and every report, and who vouches for it on a sealed host with no login. The leaf: [README.md](README.md); the Open item it answers: [01-image.md](../01-image.md#open) item 6.

## The options

The leaf's C, D and E keep their letters; F is the innovative brief's. The leaf's **A, the image hash** (innovation 1, buildability 5), and **B, the OS commit** (2, 5), are left off as options because every option below keeps both in every record; they are what a machine compares, not what a person reads.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **C. A version name** | A date or release number carried as `IMAGE_VERSION` in `os-release` ([os-release](https://www.freedesktop.org/software/systemd/man/latest/os-release.html)), mapped to the commit and the hash in the record | How the suite already names releases (`suite-v0.1.0`); a field made for images | The name is the box's own word about itself | 1 | 5 |
| **D. Words from the hash** | A few words derived from the image hash that a person reads aloud and compares | A person compares words more reliably than a 64-character hash (inference); voice comparison of a fingerprint applied to the machine behind a result | No stock tool renders an arbitrary hash as words (`ssh-keygen -B` works on key files only, [ssh-keygen](https://man.openbsd.org/ssh-keygen.1)); the words are a truncated hash, so they catch a mistake, not a forger; a word list fixed for good once results cite it | 3 | 4 |
| **E. One per reader** | A version name for the person; the OS commit and the image hash in every result, both on the report | C plus a task runner that writes the commit and hash into every result it signs; Core's signed record already carries the suite half (`suite_version`, `manifest_sha256`, [installed-release](../../../../embarch-core/interfaces/installed-release.md)); on the first box, the name is the Debian release plus the setup script's commit | Two known forms side by side; still the box's word | 2 | 4 |
| **F. Words the box's hardware vouches for** | The words come from what the host's TPM measured at boot. The expected boot measurement of each signed host image is computed when it is built; the box's TPM quotes the measurement it took; the person's paired device checks the quote and shows the words, beside the version name, the OS commit and the hash. The guest's identity is the node it ran in ([layers](../layers/card.md)) | A person confirms, by reading a few words, that the box behind a result booted the image those words name, on the hardware's word rather than the box's. systemd-stub measures a unified kernel image into PCR 11, otherwise unused, so the value can be precomputed and signed when the image is built ([systemd-stub](https://www.freedesktop.org/software/systemd/man/latest/systemd-stub.html), [systemd-measure](https://www.freedesktop.org/software/systemd/man/latest/systemd-measure.html)); the T480 has a discrete TPM 2.0 (Lenovo PSREF, read from a search summary) | An attestation key recorded at pairing, a quote route and a verifier on the person's device, weeks (inference); the host must boot a unified kernel image, which the stock first box does not (inference); a box with no TPM stays at D | 4 | 2 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's. **The buildable brief did not rate F, and the judge does: 2**: the measurement and its signature are stock systemd tools, but a verifier for a TPM quote on the person's phone is unproven. **The briefs size the words differently**: the innovative brief uses the PGP word list, 8 bits a word, four to six words (the list's facts read from a search summary); the buildable brief counts an 11-bit list, four words carrying 44 bits (arithmetic). Both say the same thing: the words are for the eye, and the signature, a manifest's or a quote's, does the security.

## The innovative case

On a sealed host with no login, everything a person knows about what the box runs is what the box tells them; F replaces the box's word with the TPM's. The expected value is computed and signed where [build-site](../build-site/card.md) already signs the host image. The words do the human part and the quote's signature does the security part. "Which box ran this" becomes a sentence a person can say, and the hardware stands behind it; F keeps C's name beside the words, the name being what a person types and the words what a person compares.

## The buildable case

The person sees a version name, the way the suite already names its releases and the way the release-signing proposal has a report read "Core: suite-v0.2.0, release verified": a name looked up in a verified manifest, not taken on the box's word ([release-signing proposal](../../../../embarch-release-signing-proposal.md)). Every result carries the OS commit and the image hash, which `kernel/base` decided anyway. Words can be drawn from the same hash on any screen later, a day or two of work (inference), so leaving them for later costs nothing.

## Recommendation

**F** (recommended), **reached through E, then D**: the first box shows a version name, with the OS commit and the image hash in every result; words from the image hash follow on the box's face, the task page and the report; the TPM quote replaces the hash as their source once the host boots a signed unified kernel image and pairing records the attestation key. It is the most innovative option the buildable case cannot sink: that case argues for leaving the words for later, which the staging does, and raises no reason the quote cannot be built. **What choosing it costs:** an attestation key at pairing, a quote route and a verifier on the person's device; a host built as a unified kernel image; a word list and count fixed for good once results cite them; a note wherever the words are shown that they are a truncated hash; and boxes without a TPM left at D.

## Decision

Owner, 2026-11-29: **F, reached through E, then D.** An image's identity is shown as words the box's hardware vouches for: the TPM's boot measurement, quoted and checked on the person's paired device, beside the version name, the OS commit and the hash. The first box shows a version name, with the OS commit and the image hash in every result; words from the image hash come next.

## Open

1. **Whether the person's phone can check a TPM quote**, and how the attestation key is recorded at pairing.
2. **Which word list, and how many words.**
3. **The PGP word list's size and structure**, read from search summaries. The T480's TPM is measured: a discrete Infineon TPM 2.0, enabled ([bench-box/t480-measured.md](../../bench-box/t480-measured.md#the-machine)).
