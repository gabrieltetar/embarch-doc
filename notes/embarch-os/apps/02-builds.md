# apps: builds on the box

**Status:** draft, 2026-12-01.

The bench box builds firmware itself, from a commit, so that every test result traces back to source. This note covers **how today's build path fits the box**, and the toolchain, time and disk questions that a small box raises. The idea behind it is [16-idea-builds-from-a-commit.md](../16-idea-builds-from-a-commit.md); where the checkout lives is [../filesystem/01-workspace.md](../filesystem/01-workspace.md).

## Decided

- **The box builds from a commit** ([round 4](../01-interview.md#round-4-the-fork)). The option the owner picked sized the box at 8–16 GB of RAM.
- **A test's build is from a commit, though the box may also host the engineer's development** ([round 4](../01-interview.md#round-4-the-fork), revised in [round 8](../01-interview.md#round-8-the-keystone-cards-and-the-first-machines)).
- **The suite runs unchanged** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)), so the build runs through `embarch-api` as it does today.

## Today's build path

From [embarch-api/spec.md](../../../embarch-api/spec.md):

- `embarch-api` runs a **configured build command as an argv array**, never a shell string.
- **A fresh artifact is proven, never assumed**: the artifact must exist after the build, and be newer than the build's start.
- **A build runs the tree the session is in**, and the crate **never knowingly runs a git command that changes the tree**.
- `run_study` sends Core **claims** about what it built: the commit, the dirty state and the `west` version.

## Bench box

**Who checks the commit out** (inference): because the API never changes a tree, the checkout belongs to the OS's workspace layer. The OS checks the commit out into a clean workspace, and the API then builds "the tree as it stands". This fits the suite unchanged.

**Claims become facts** (inference): a box that did its own clean checkout of a named commit can state the commit and a clean tree as measured, not claimed. That is the start of the evidence chain ([../filesystem/03-evidence.md](../filesystem/03-evidence.md)).

**Toolchains**: a `west` workspace per project, the Zephyr SDK, and whatever the project's build command calls ([embarch-zephyr.md](../../../embarch-zephyr.md)). Flashing tools are Core's ([../drivers/01-hardware-access.md](../drivers/01-hardware-access.md)). **Whether each toolchain and vendor tool ships for the box's CPU, 64-bit x86 or 64-bit ARM, has not been checked**, and it decides the hardware ([../bench-box/02-hardware.md](../bench-box/02-hardware.md)).

**Build time**, measured on the first box ([t480-measured.md](../bench-box/t480-measured.md#building-in-a-guest)): a clean build of the dev-bench firmware takes 37–44 s in a guest, an incremental one under 3 s, twice the vCPUs saves only 2–3 s, and the guest costs about 1 s against a build on the host itself. How much slower a smaller box is than a desktop is still unmeasured.

**Disk**, measured on the first box: 3.9 GB for one project, of which the `west` workspace is 2.9 GB, the Zephyr SDK 0.8 GB, the Python environment 0.24 GB and the build 61 MB ([t480-measured.md](../bench-box/t480-measured.md#building-in-a-guest)).

## Workstation

Not designed yet: the box comes first ([round 4](../01-interview.md#round-4-the-fork)). The workstation keeps building for development, as today.

## Ideas

- **A warm workspace**: the box keeps each project's `west` workspace and its build cache between commits, and fetches only the new commit (recommended).
- **Pristine for evidence, incremental for speed**: a result that becomes evidence comes from a clean build; an exploratory run may reuse a cached one, and says so (recommended).
- **The same commit, the same image**: the box's image hash is compared with the workstation's for the same commit and configuration. A mismatch is a finding about the build, not about the firmware (inference).
- **Builds run while the bench is busy**: the next commit builds while the current one is under test, since the build needs the CPU and the test needs the bench ([../processes/03-resources.md](../processes/03-resources.md)) (inference).
- **Toolchains are part of the image**, versioned with it, so a result names the toolchain it was built with (inference; [../boot-image/01-image.md](../boot-image/01-image.md)).

## Open

1. Which CPU architecture the box uses, once the toolchain and vendor-tool support for each is checked.
2. Whether toolchains ship in the image or install per project.
3. Whether the commit arrives as a reference to fetch (the box needs access to the repo) or as a bundle pushed through the pipeline (it does not).
4. What the box does with a commit that does not build: report and stop, or hand it to its agent to diagnose.
5. Whether the box may build from an uncommitted change at all, for a quick check, and how a result from one is marked.
