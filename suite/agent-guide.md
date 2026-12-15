# EmbArch: driving it from Claude Code

**Status:** active, 2026-11-23. For a firmware engineer letting an LLM coding agent drive EmbArch. Continues [user-guide.md](user-guide.md), which gets EmbArch working in the first place; this was its §7 until 2026-10-29.

## 1. Using it from Claude Code

`embarch setup` registered the `embarch-api` MCP server once for your Claude Code login, at user scope, with no config path: it starts in the folder your session opens and reads the nearest `embarch/embarch.toml` at or above it, so every repo `embarch init` set up, and every worktree of one, has the tools ([umbrella decision 80](../embarch-umbrella/decisions/agent-layer.md)). **Nothing was written into the repo for your teammates to trip over.** Outside a firmware repo the server starts with no project, and every tool answers that the folder is not an EmbArch repo and to run `embarch init`. `setup` also installed the bench plugin, whose hook rules stop the agent running a flash, probe or debug tool by hand and whose session-start text states the policy; `embarch doctor` check 22 tests both per login.

**You do not call them by name.** You say what you want:

- *"Build this and flash it to the board."*
- *"Flash it, then show me the serial log for the first 5 seconds after reset."*
- *"This won't compile — build it and fix the errors."* ← **the one that pays for the whole setup**, because the agent sees the real compiler output and iterates without you relaying it.

**For hardware work, read the HIL guide first.** `embarch-api guide hil` prints what every mode shares (what you are trusted with and never do, choosing Live, Study or Test, what comes before any hardware), and `embarch-api guide hil study` prints the Study walkthrough, from writing a study to publishing it. The same text is [hil-guide.md](hil-guide.md). Live and Test are not written yet.

### 1.1 Which operations should need your approval

**Reading and building are safe and frequent, and so are a Live session's reads and resets under the bench lease; flashing a board, or rewriting what EmbArch remembers about one, should be a decision you make.** **The split lives beside the tools: `embarch-api tools` prints every tool's class** (`--json`: name, `allow` or `ask`, and its rule, `mcp__embarch-api__<tool>`), and a tool cannot ship without one ([api decision 167](../embarch-api/decisions/agent-layer.md)). **`embarch setup` writes it at user scope in each login it set up**, appending what is missing and leaving a rule you placed where you put it; `/embarch-permissions` writes the same split into one repo's `.claude/settings.local.json`.

- **allow** — reads, host-side builds that touch no hardware, resets, the lease calls a Live session takes with a purpose (a prompt on each would make every session ask), the Test tools that read, plan, propose or prepare, stopping a study, and an export of a finished one
- **ask** — flashing and bootloading, and what writes what EmbArch has recorded or answers for you, `discard_study` included, which deletes a run's captures

The atlas's MCP server is registered as `embarch-atlas` (`mcp__embarch-atlas__<tool>`):

- **allow** — its static lookups (`applies`, `code`, `config`, `decode`, `doc_section`, `doc_toc`, `dt_node`, `find_fact`, `find_text`, `footprint`, `mismatch_report`, `net_find`, `net_trace`, `part_card`, `parts`, `pin_trace`, `rc_timing`, `register`, `schematic_text`, `shell_commands`, `stacks`, `states`, `transitions`) and, on a Live board, `core_state`, `live_stacks`, `reg_read`, `shell` and `shell_run`
- **ask** — `reg_read_bank` (writes a page select) and `reg_read_clear` (reads a register whose read clears a flag or pops a FIFO)

**`run_study` is the one to be deliberate about**: with `reflash` it builds and flashes from your working tree *as it currently stands*, on both boards. **Live reads and resets are free because a lease gates them and Core refuses them while a study or test runs**; `validate`, `mem_read` and `core_state` are reads. **`answer_prompt` relays *your* answer to a host study waiting on a person**, and a lab supply or load is driven only by a host study's `Instrument` step, run with `run_host_study`: both ask, so the person stays the one deciding. `bundle` writes only a folder and a zip from a finished build; `publish` writes a signed deliverable, so it asks. **`run_test` and `resume_test` prepare a Test run and never start one** (`resume_test` from an interrupted run's pending tests): the go is the engineer's, on Core's card, so both are free; `test_add` relays a manual verdict for the record, so it asks, though it never counts toward a requirement. `cancel_study` is free because stopping is the safe direction and a prompt would only delay it. The person's own terminal commands (`embarch-api person ...` and `--as-person`, api decisions 141 and 143) are not MCP tools and are not on this page. **A tool `embarch-api tools` does not list is newer than the binary on your `PATH`**: treat it as ask.

If your `CLAUDE.md` tells the agent never to build firmware on its own — **a sensible rule when a stray `west build` can blow away a build tree** — note the exemption explicitly, or the agent will keep asking:

```markdown
Never build firmware or flash devices autonomously — ask me to run it.
  Exception: builds routed through EmbArch's `build` tool, which uses its own
  build directory and can't disturb my interactive build tree.
```

### 1.2 In the agent's container

An LLM agent that runs in its container holds a different set of things from §1.1's session. The container is rendered by `embarch init --container` and run by `embarch agent up` ([decisions 62 to 64](../embarch-umbrella/decisions/agent-container.md), [66](../embarch-umbrella/decisions/agent-clone.md), [67](../embarch-umbrella/decisions/agent-runtime.md)). **Unverified:** no container has been started yet; every mount below is what the design renders, not what a run showed.

**What you have**, and nothing else:

- `/etc/embarch-agent`, read-only: the definition the person approved.
- `/exchange.git`, read-write: the one door out.
- `/outbox`, read-write: your writable copy of `embarch/`.
- `/home/agent/.claude`, read-write: the agent CLI's own state.
- `/person/repo`, read-only: the person's repo, for reading.
- `/work`, read-write, a volume the container owns: your clone is `/work/<repo folder>` (the west manifest path), with `person` as its only remote.
- `/work/<project>`, read-only: each west project, as an input.
- `/run/embarch/token`, read-only: the one token you hold, the agent token.
- `/run/embarch/dev-token`, read-only: the development Core's agent token, present only when the plan names one.
- `/opt/embarch/bin`, read-only: the canonical bin dir, where `embarch-api` is.

**What you never have.** The person's token is never in the container. Nor do you have the person's home folder, an editor's or SSH's forwarded session, a container-runtime socket, or any network but what the firewall allows: Core's address and port, DNS, and the model API's hosts, and nothing else on Core's host ([decision 63](../embarch-umbrella/decisions/agent-container.md)).

**How your work reaches the person.** By commits: you push to `person` (`/exchange.git`) and the person fetches. By `embarch-api` to Core: the clone's `embarch/` is a link to `/outbox/embarch`, and the server is registered to read `/work/<repo folder>/embarch/embarch.toml` ([decision 66](../embarch-umbrella/decisions/agent-clone.md)). Files the person adds under their `embarch/`, except its top-level `embarch.toml` and `build/`, reach your outbox on the next start; a file you edited is never overwritten, and a deletion or change the person makes to it does not reach you.

**Build and run only inside.** Code you write runs on the host only when the person checks it out and builds it there. Nothing from the person's repo runs in your start: no hook, no `west update`, no build.
