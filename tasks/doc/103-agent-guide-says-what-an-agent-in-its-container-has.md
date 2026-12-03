# 103 — The agent guide says what an agent in its container has

**State:** claimed by agent/doc/103-agent-guide-says-what-an-agent-in-its-container-has, 2026-12-03 14:29
**Source:** Linear EMB-463; `embarch-umbrella` decisions 62, 63, 64 (`decisions/agent-container.md`), 66 (`decisions/agent-clone.md`) and 67 (`decisions/agent-runtime.md`); `suite/hil-guide.md` ("What the engineer's container statement excludes is not settled yet").
**Issue:** EMB-463
**Scope:** doc
**Hardware:** none
**Owner:** no

## What

`suite/agent-guide.md` §1 describes a Claude Code session in the engineer's own account, with `embarch-api` registered through `embarch init`, and says nothing of a container. An LLM agent in its container holds a different set of things: its own clone, one token, a copy of Core's fingerprint, an outbox, and no way to the person's files. `suite/hil-guide.md` still tells the agent to assume it can reach every file the engineer's account can, Core's token files included.

When this is done, the agent guide has a **§1.2 "In the agent's container"**, after §1.1, that an agent reads to learn:

- **What you have**: every mount `embarch-umbrella/decisions/agent-container.md` lists (decision 62's mounts, 64's read-only west projects, 66's clone at `/work/<repo folder>`), and nothing else.
- **What you never have**: the person's token, in the words "the person's token is never in the container"; and whatever else decisions 62 and 63 exclude (the person's home folder, editor or SSH forwards, any network but what 63's firewall allows).
- **How your work reaches the person**: by the routes those decisions name (for example commits the person fetches, work through `embarch-api` to Core, the outbox), each stated only as far as a decision states it.
- **Build and run only inside**: code the agent writes runs on the host only when the person checks it out and builds it there.

§1.1's lists are unchanged. `notes/hil/` is not amended.

## Dispatch note

- **You cannot write `suite/agent-guide.md` or `suite/hil-guide.md`**: they are shared suite-level docs, the supervisor's (`../../embarch-fleet/protocol.md` §3, §9). Write the change as a `status.d/doc-<slug>.md` fragment that quotes the exact §1.2 text and says where it goes, and the exact replacement for `hil-guide.md`'s "assume you can reach every file" sentence (one sentence: it holds in the engineer's own account; in a container, agent guide §1.2). The supervisor applies both verbatim at the fold, as `doc/101` and `doc/102` were.
- Name only what a decision states. Where a decision says something is not built yet, §1.2 says so rather than describing it as present. Never write a mount, a path or a route from inference.
- Write "LLM agent" for the agent (the suite's convention).
- `suite/agent-guide.md` is 5,532 B; keep §1.2 to what an agent needs to act, not a restatement of the decisions. Link them.

## Done when

- [ ] The fragment's §1.2 names every mount `embarch-umbrella/decisions/agent-container.md` lists, and nothing else.
- [ ] It says the person's token is never in the container, in those words.
- [ ] The fragment carries the `hil-guide.md` sentence's replacement.
- [ ] `scripts/check-docs.py` green on the branch, `changelog.d/doc-*` fragment dropped, task closed.
