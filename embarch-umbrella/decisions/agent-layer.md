# embarch-umbrella decisions: The Claude Code agent layer

**Status:** active, 2026-12-12.

How `setup` gives a Claude Code login the suite's policy, tools and permissions, and how `doctor` checks it. From the install audit of 2026-12-12, which found that `setup` installed no hook, rule or standing policy, and that the suite's bench policy reached a session only through the owner's unversioned folder. Current truth: [../spec/agent-layer.md](../spec/agent-layer.md).

Index: [../decisions.md](../decisions.md).

### 79 — The agent layer ships as one Claude Code plugin per sub-project, and setup installs it per login

The bench plugin (`embarch-api@embarch`) carries the bench hook rules, the standing policy text, the `embarch-hil` and `build-flash-verify` skills and the two repo-setup commands; the atlas, desk and promptu ship their own. `setup` adds the `embarch` marketplace and installs the plugins whose binaries it finds, in every login it is told about (`--claude-config`, recorded), and records what it added so `--uninstall` removes exactly that. **Because the CLI already installs, enables, updates and removes every kind of thing a plugin holds, in any login, on every platform it runs on**, and umbrella shells out rather than reimplements. A plugin cannot carry an MCP server that keeps its `mcp__embarch-api__` tool names, or permissions, so those two are setup's own writes (80, 81). `embarch-chat`'s plugin, installed in no login, folded into the bench plugin. **Rejected:** rendering files into each login from templates (owns entries in files the person and the CLI rewrite, and every new kind of thing is new writer code); a versioned dotfiles folder (right for the owner's own layer, not for a second user's login); per-repo installers (no owner for cross-cutting policy); project-local files only (misses every worktree).

### 80 — One MCP name, `embarch-api`, registered at user scope with no `--config`

`init` registered `embarch` at local scope while the guide, the permission split, the hook rules and the desk all said `embarch-api`; and a local registration is keyed by the folder, so a worktree started with no tools. **Measured by the owner's run (U0, Claude Code 2.1.322): a stdio MCP server starts in the session's own folder, a subfolder deep in the repo included**, so `embarch-api` with no `--config` finds the repo's `embarch/embarch.toml` by walking up, in every repo and worktree. `setup` registers it per recorded login and `init` in the shell's login when it has none; `init` removes an old local `embarch` entry under the repo. An existing user-scope entry, pinned or not, is reported and never changed. `doctor` check 10 reads `$CLAUDE_CONFIG_DIR/.claude.json` before `$HOME/.claude.json`, as the desk does. Outside any firmware repo the server starts with no project and every tool names `embarch init` ([embarch-api decision 168](../../embarch-api/decisions/agent-layer.md)).

### 81 — The permission split is written at user scope in each recorded login, from `embarch-api tools`

The split was hand-copied in the guide and in `/embarch-permissions`, seven tools apart, and applied nowhere. It now lives as an approval class beside each tool in `embarch-api`, printed by `embarch-api --json tools`, and setup merges it into each login's `settings.json`: appended when missing, left where the person put it otherwise, stopped by a server-wide rule; each added rule and created list recorded, and removed exactly on uninstall. **User scope, not per repo, because a per-repo file misses every worktree, which is the defect the user-scope registration (80) fixes for the tools themselves.** The writer keeps key order and the CLI's layout so a merge and an uninstall are byte-identical.

### 82 — `doctor` check 22 checks the agent layer of each recorded login

Per login: marketplace, plugins (present, enabled, not older than the release copy), the user-scope registration, the recorded permission rules, and a self-test that runs the installed bench rules through `embarch-api hook` on a recorded hand-flash payload (must deny) and a host-side twister payload (must pass). **The self-test is the check that matters: a plugin listed as enabled proves nothing about whether its hook runs** — the same reason check 10 handshakes instead of trusting a registration. Every check object gains a `login` key, so `JSON_SCHEMA_VERSION` moved to 2.

### 83 — The suite release carries the plugins as a `directory` marketplace

The archive's `plugins/` holds the bench plugin at the suite version and a marketplace that lists it locally and the others by their `git-subdir` sources; every file is hashed in the signed manifest, and setup copies the folder to `<data>/embarch/plugins`. **So a user's plugin version is the suite's and installs offline**, and the manifest covers the policy as it covers the binaries. **Measured (U0, 2.1.322): a `directory` marketplace picks up a new version on `claude plugin update` with no marketplace update; re-adding a marketplace of the same name re-points it; removing one uninstalls its plugins.** So a new release re-points only a `directory` marketplace under setup's own root, and an owner's GitHub marketplace or checkout is kept.
