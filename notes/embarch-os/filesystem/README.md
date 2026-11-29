# notes/embarch-os/filesystem: a workspace at a commit, memory, evidence

In a classic OS this layer is the filesystem: one tree of files, owned by users, that holds everything from source code to logs. **In EmbArchOS it splits by what each file is for**: a **workspace** that holds one commit's source and build, disposable like the rest of the agent's layer; **memory**, what the box agent knows from one session to the next (open, owner round 5); and **evidence**, every result tied to the commit and the bench that produced it, which no rollback may undo. It serves **N4** (remember across sessions) and **N9** (prove what it did), from [02-method.md](../02-method.md#step-1-what-the-agent-needs).

## Files

| File | Subtopic |
|---|---|
| [01-workspace.md](01-workspace.md) | The box builds from a commit: a clean tree per commit, the build cache, uncommitted work |
| [02-memory.md](02-memory.md) | **Open**: what the box agent remembers: a bench journal, its own memory files, or both |
| [03-evidence.md](03-evidence.md) | Every result traced to a commit and a bench, and what the HIL trust model already asks of it |
