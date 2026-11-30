# bench-box/role/project-knowledge: what the box knows of the engineer's project

**Does the box need the engineer's project layout, EmbArch's `embarch/embarch.toml`, or only a commit and a test plan?**

## What the owner's decisions already fix

- **The box builds firmware itself, from a commit** ([round 4](../../../01-interview.md#round-4-the-fork)).
- **The suite runs on the box unchanged** ([round 2](../../../01-interview.md#round-2-base-suite-unit-of-work-builds)).
- **The box may host development**, so the engineer's repository may be on it anyway ([round 8](../../../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).

## The facts that bear on it

- **`embarch-api` finds its config by `--config`, then `EMBARCH_API_CONFIG`, then a search upward from the working directory for `embarch/embarch.toml`**; the conventional file sits in the firmware repo's working tree, one per repo, scaffolded by `embarch init` ([embarch-api config](../../../../../embarch-api/interfaces/config.md)). **By default it is not in the commit**: `init` keeps `embarch/` out of git through `.git/info/exclude`, and committing it is a deliberate later step ([umbrella decision 12](../../../../../embarch-umbrella/decisions/integration.md); found by both briefs).
- **That file holds `[core]`** (Core's address and tokens, duplicated into every repo's file) **and `[[projects]]`** (source path, build command, chip, artifact path, or a `zephyr-west` live scan) ([same doc](../../../../../embarch-api/interfaces/config.md)).
- **Where a commit does carry the file, its `[core]` names the engineer's own Core**; on the box it has to reach the box's Core instead (inference). An explicit `--config` or the environment variable always wins over the file found by search ([same doc](../../../../../embarch-api/interfaces/config.md)).
- **Core knows no projects or toolchains**: it takes a bare chip, firmware path and format per call ([embarch-core/spec.md](../../../../../embarch-core/spec.md) §1).
- **A selected HIL suite copies its saved benches into the repo's `embarch/topologies/`**, and custom suites live in the firmware repo ([hil/03-test.md](../../../../hil/03-test.md#benches)).
- **A hand-off carries a commit and what to run** (recommended, [workstation/02](../../../workstation/02-handing-work-to-the-box.md#what-a-hand-off-carries)).

## The options

- **A. The box reads `embarch/embarch.toml` from the commit**, replacing only `[core]` with its own.
- **B. The box never reads it**: the hand-off carries the build recipe (command, chip, artifact path).
- **C. The box keeps its own config per project**, set up once by the person, and a hand-off names the project.
- **D. The box takes the commit's whole `embarch/` folder**: the config, the saved benches, the studies and tests; only `[core]` and the bench's identities are the box's own.

## Links

- Source note: [bench-box/01-role.md](../../01-role.md#open), Open item 6.

The decision card: [card.md](card.md).
