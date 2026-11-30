# boot-image/updates/version-skew: the workstation and the box on different suite versions

**What does the box do when the suite version on the workstation and the one on the box differ?**

## What the owner's decisions already fix

- **The suite runs unchanged and keeps its own release and install path** ([round 2](../../../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **The engineer's agent hands the box's agent work** ([round 4](../../../01-interview.md#round-4-the-fork)).
- **Nothing crosses as a request**: two signed logs, each side appending its own objects; the one exception is the live window that opens `embarch-ui` to one paired device ([network/crosses](../../../network/crosses/card.md)).
- **Every result names the OS commit beside the firmware commit** ([kernel/base](../../../kernel/base/card.md)).

## The facts that bear on it

- **Skew between Core and `embarch-api` is a warning, not a refusal**, kept so on purpose while the suite iterates fast (umbrella decision 24); **a schema mismatch between them is a failure**: `embarch-api` refuses to submit a Study across it (decision 33) ([schema-skew decisions](../../../../../embarch-umbrella/decisions/schema-skew.md)).
- Under `network/crosses` E the box runs only object types it knows, signed by keys it paired ([network/crosses](../../../network/crosses/card.md)).
- Recommended: **the workstation and the box agree on a suite version before work is handed over** ([03-updates.md](../../03-updates.md#ideas)); the inference there: the box might tell the workstation's agent when they differ ([03-updates.md](../../03-updates.md#workstation)).
- Placement, all inference: `embarch-api` and `embarch-ui` may run on both roles ([apps/01-hosted-suite.md](../../../apps/01-hosted-suite.md#bench-box-where-each-component-runs)).

## The options

- **A. Nothing, by design.** The two sides exchange typed objects, and each refuses a type it does not know.
- **B. Warn and go on.** The box tells the workstation's agent, as `embarch doctor` warns today.
- **C. Refuse the hand-off** until the versions match.
- **D. The task names its version.** A hand-off names the suite and OS versions it was written against; the box runs it on a match, or answers with what it runs.
- **E. Converge.** The box proposes the update that matches, for the person to sign, or names the release the workstation should install.

## Source

[03-updates.md](../../03-updates.md#open), Open item 6: what the box does when the suite version on the workstation and on the box differ.

The decision card: [card.md](card.md).
