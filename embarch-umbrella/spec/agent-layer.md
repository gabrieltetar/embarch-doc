# embarch-umbrella: spec — the Claude Code agent layer

**Status:** active, 2026-12-12.

Current truth: [../spec.md](../spec.md). Why: [decisions 79 to 83](../decisions/agent-layer.md). The bench plugin and the hook engine: [embarch-api spec](../../embarch-api/spec.md).

## What setup gives a login

`embarch setup` gives every Claude Code login it is told about the suite's agent layer, and `embarch setup --agent-layer-only` does just that step. A login is a `CLAUDE_CONFIG_DIR`: `--claude-config DIR`, repeatable, recorded in `umbrella.toml` as `[[agent_logins]]`. A later run with no flag covers the recorded logins; with none given or recorded it is `$CLAUDE_CONFIG_DIR`, else the CLI's default login, run with `CLAUDE_CONFIG_DIR` removed rather than set to `~/.claude`.

Per login, through `claude plugin …` and `claude mcp …` with that login's `CLAUDE_CONFIG_DIR`:

1. **The `embarch` marketplace.** The release's own copy, `<data>/embarch/plugins`, a `directory` marketplace (83), else `gabrieltetar/embarch-umbrella` on GitHub. A marketplace already known under that name is kept, unless it is a `directory` source under setup's own install root, which a new release re-points. Setup never removes it to re-point it: removing a marketplace uninstalls its plugins [measured, Claude Code 2.1.322].
2. **The suite plugins whose binaries it finds:** `embarch-api@embarch` (the bench plugin) when `embarch-api` is found, `embarch-desk@embarch`, `embarch-atlas@embarch` and `embarch-promptu@embarch` when theirs are. A missing plugin is installed (and so enabled), one installed but off in this login is enabled, an installed one is updated.
3. **The `embarch-api` MCP server at user scope, with no `--config`** (80), naming the installed binary. One already registered is left as it is, and one that pins `--config` is reported.
4. **The permission split** from `embarch-api --json tools`, merged into the login's `settings.json` (81).

What a login already holds is read from Claude Code's own files (`plugins/known_marketplaces.json`, `plugins/installed_plugins.json`, `settings.json`, `.claude.json`), so `--dry-run` runs no `claude` at all.

## Recorded, and removed exactly

Each `[[agent_logins]]` entry records what setup added there: `plugins_installed`, `marketplace_added`, `mcp_registered`, `permissions_added`, `permissions_created`. `setup --uninstall` (or `--uninstall --agent-layer-only`) removes per login, in order: the permission rules and any list it created, the plugins it installed, the registration it added, then the marketplace it added. Anything that was there before setup was never recorded, and stays.

## The permission split

A missing rule is appended to `permissions.allow` or `permissions.ask`. A rule already in allow, ask or deny stays where the person put it, reported when its list differs from the split. A server-wide rule (`mcp__embarch-api` or `mcp__embarch-api__*`) stops the merge for that login. A rule deleted outright is restored by the next run: setup owns the split, and a person's own class for a tool is kept by putting it in another list. The writer keeps key order and Claude Code's layout, so a merge and an uninstall leave the person's file byte for byte. Claude Code itself rewrites `permissions` in the order allow, deny, ask whenever it writes `settings.json` [measured, 2.1.322]. The atlas's split is not written: it has no table to read yet.

## doctor check 22

One check per recorded login, with the login in the JSON's new `login` key ([interfaces/doctor-chain.md](../interfaces/doctor-chain.md)): the marketplace known; each suite plugin setup installed, and the bench plugin always, present, enabled and not older than the release copy; `embarch-api` at user scope; the self-test, a hand-flash PreToolUse payload denied and a host-side twister payload passed by `embarch-api hook` over the installed plugin's rules; the recorded permission rules in place. Fail: `marketplace-unknown`, `plugin-missing`, `plugin-disabled`, `mcp-missing`, `engine-broken`. Warn: `plugin-stale`, `permissions-missing`, `engine-not-run`, and `no-login-recorded` when setup has set up none. Pass: `agent-layer-ok`. The fix is `embarch setup --agent-layer-only --claude-config <login>`.

## The release's plugins

The suite archive carries `plugins/`: the bench plugin at the suite version and a `directory` marketplace listing it as `./embarch-api` beside the GitHub marketplace's other plugins, every file hashed in the signed manifest (83). `setup` copies it to `<data>/embarch/plugins`; `--uninstall` removes it. A `directory` marketplace picks up a new version on `claude plugin update` with no marketplace update first [measured, 2.1.322].
