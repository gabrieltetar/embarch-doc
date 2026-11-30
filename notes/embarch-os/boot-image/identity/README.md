# boot-image/identity: how a person tells images apart

**How is an image's identity shown to a person: as a hash, as the OS commit, as a version name, or as words a person can read aloud?**

## What the owner's decisions already fix

- **Every result names the OS commit beside the firmware commit**, and since images are pinned rather than bit-identical, **each result records the image hash beside the commit** ([kernel/base](../../kernel/base/card.md)).
- **The person's devices draw the two logs** and the box's face hangs off the gate chip ([ui/surface](../../ui/surface/card.md)).
- **The digest gives every value with its age** ([shell/view](../../shell/view/card.md)).

## The facts that bear on it

- `os-release` has `IMAGE_ID`, identifying an OS image, and `IMAGE_VERSION`, telling versions of one image apart, meant for systems built and shipped as whole images ([os-release](https://www.freedesktop.org/software/systemd/man/latest/os-release.html)).
- **The suite already names releases by version** (`suite-v0.1.0`), and the release-signing proposal has a report read "Core: suite-v0.2.0, release verified" by looking up the running binary's hash in a verified manifest ([release-signing proposal](../../../../embarch-release-signing-proposal.md)); Core serves its own `binary_sha256` on `/status` ([umbrella decision 56](../../../../embarch-umbrella/decisions/schema-skew.md)).
- Core shows a person its key's fingerprint at install, for comparing by eye ([hil/12](../../../hil/12-prevention.md#the-root-of-trust-core-under-its-own-account)).
- The note's idea: **the image hash goes into every result**, beside the commit and the bench ([01-image.md](../01-image.md#ideas)).
- **Inference**: a person compares a short name or a few words more reliably than a 64-character hash.

## The options

- **A. The image hash.**
- **B. The OS commit**, short, with the image hash kept in the record.
- **C. A version name** (a date or a release number, carried as `IMAGE_VERSION`), mapped to the commit and the hash in the record.
- **D. Words from the hash**: a few words derived from the image hash that a person can read aloud and compare.
- **E. One per reader**: a version name for the person, the commit and the hash in every result, both on the report.

## Source

[01-image.md](../01-image.md#open), Open item 6: how the image's identity is shown to a person.

The decision card: [card.md](card.md).
