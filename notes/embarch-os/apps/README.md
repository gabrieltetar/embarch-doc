# notes/embarch-os/apps: the suite, the builds and the agent, hosted

In a classic OS the applications layer is the programs a user installs and runs, together with the package system that installs them. **On EmbArchOS three kinds of program matter**: the **EmbArch suite**, which runs on it unchanged; the **build toolchains**, which turn a commit into a firmware image on the box; and the **agent runtime**, the program that is the box's own agent. This layer serves **N2** (act on hardware, through the suite and the builds) and **N9** (prove what it did: a build from a commit is the start of the evidence), per [02-method.md](../02-method.md).

## Files

| File | Subtopic |
|---|---|
| [01-hosted-suite.md](01-hosted-suite.md) | Which suite components run on the box and which on the workstation, and what "unchanged" runs into |
| [02-builds.md](02-builds.md) | Builds from a commit on the box: today's build path, toolchains per CPU, build time, disk |
| [03-agent-runtime.md](03-agent-runtime.md) | The program that is the box's agent: candidates, what it needs from the OS, its own credentials, its prompt library |
