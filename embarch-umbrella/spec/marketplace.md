# embarch-umbrella: spec — the plugin marketplace

**Status:** active, 2026-12-12.

Split verbatim out of [../spec.md](../spec.md) on 2026-11-21 under [DOC-COMPACTION.md](../../DOC-COMPACTION.md) §2 (`tasks/umbrella/101`). Current truth: [../spec.md](../spec.md). Why: [../decisions.md](../decisions.md).

This repo also holds the suite's Claude Code plugin marketplace, `.claude-plugin/marketplace.json`, named `embarch`: `embarch-api` (the bench plugin), `embarch-atlas`, `embarch-desk` and `embarch-promptu`, each a `git-subdir` source (`url` + `path: plugin`), so each plugin installs from its own repo's pushed `plugin/` — a `github` source with `path` installed the whole repo instead [measured on Claude Code 2.1.287, 2026-10-29] ([`embarch-promptu` decision 20](../../embarch-promptu/decisions/what.md)). It moved here from `embarch-desk` on 2026-10-29. `embarch-chat`'s plugin left it when its two commands and its skill moved into the bench plugin (79).

The suite release carries its own copy, a `directory` marketplace of the same name with the bench plugin inside it at the suite version and the others as their `git-subdir` sources (83). `setup` adds whichever one applies to each login it is told about and installs the plugins whose binaries it finds: [agent-layer.md](agent-layer.md).
