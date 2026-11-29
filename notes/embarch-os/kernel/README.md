# notes/embarch-os/kernel: the base the OS boots on

**Replaces the classic kernel, and is the one layer the agent never sees.** In a conventional OS the kernel owns the processor, memory and devices, and everything else is built on it. In EmbArchOS the LLM-native design lives in the layers above, where the agent works; the kernel only has to give those layers what they need: the bench's USB and serial devices, the box's own pins, snapshots, isolation and a fast boot. **Which base that is was left open by the owner** ([round 2](../01-interview.md#round-2-base-suite-unit-of-work-builds)). It serves N2 (act on hardware) and N3 (act on software without fear) from [02-method.md](../02-method.md#step-1-what-the-agent-needs).

## Files

| File | Subtopic |
|---|---|
| [01-base-options.md](01-base-options.md) | The candidate bases: a Linux kernel with a new userland, a purpose-built kernel, a stock distribution; left open |
| [02-what-the-box-needs.md](02-what-the-box-needs.md) | What any base must give the bench box, as the test each option is held to |
