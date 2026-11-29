# notes/embarch-os/shell: what the agent sees

**The classic part it replaces: the shell and `/proc`**, the places a person looks to learn what a computer is doing. On a conventional computer that state is spread over process lists, device folders, logs and tool output, all shaped for a person reading a screen. **In EmbArchOS the main reader is an LLM agent whose window of attention is a context window, paid for in tokens**, so this layer is about two things: what form the OS's state takes when the agent asks for it, and how the OS keeps output short enough to fit. It serves **N1, to see what is attached, running and changed in few tokens**, and feeds **N8, to spend within a budget** ([02-method.md](../02-method.md)).

How the agent's view is built is **open** (round 3, [01-interview.md](../01-interview.md#round-3-human-view-agent-view-trust-audience)). The person's view is not here: it is in [ui/](../ui/README.md).

## Files

| File | Subtopic |
|---|---|
| [01-agent-view.md](01-agent-view.md) | **Open**: the three forms the OS's state can take for the agent (one self-describing state with a change feed, everything as a file, tools only), and what each costs |
| [02-context-shaping.md](02-context-shaping.md) | The OS shaping its output for a context window: summary first, the full output kept and addressable, what changed since the agent's last turn, noise kept out |
