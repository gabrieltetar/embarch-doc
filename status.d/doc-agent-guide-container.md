**Target:** suite/agent-guide.md — a new §1.2 "In the agent's container", directly after §1.1 and its closing `CLAUDE.md` example block (end of file); §1.1's lists unchanged
**Was:** the guide ends after §1.1 and describes only a Claude Code session in the engineer's own account
**Now:** insert the text between the two `=====` lines below verbatim (sources: `embarch-umbrella` decisions 62, 63, 64, 66, 67).

=====
### 1.2 In the agent's container

An LLM agent that runs in its container holds a different set of things from §1.1's session. The container is rendered by `embarch init --container` and run by `embarch agent up` ([decisions 62 to 67](../embarch-umbrella/decisions/agent-container.md)). **Unverified:** no container has been started yet; every mount below is what the design renders, not what a run showed.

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

**How your work reaches the person.** By commits: you push to `person` (`/exchange.git`) and the person fetches. By `embarch-api` to Core: the clone's `embarch/` is a link to `/outbox/embarch`, and the server is registered to read `/work/<repo folder>/embarch/embarch.toml` ([decision 66](../embarch-umbrella/decisions/agent-clone.md)). Files the person adds under their `embarch/` reach your outbox on the next start; a file you edited is never overwritten, and a deletion or change the person makes to it does not reach you.

**Build and run only inside.** Code you write runs on the host only when the person checks it out and builds it there. Nothing from the person's repo runs in your start: no hook, no `west update`, no build.
=====
