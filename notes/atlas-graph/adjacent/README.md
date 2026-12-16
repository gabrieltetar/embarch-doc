# Adjacent

## What to steer

Calls that read, by hand, something the atlas holds and holds fresh: a schematic or datasheet PDF through a text extractor, the compiled devicetree, the atlas's own files. And hand firmware builds of the product's target, which should go through the EmbArch build tool, because that build is the one that refreshes the atlas.

## What not to steer

In audited real sessions, most hand reads were of things the atlas could not hold yet (edited files, branch devicetree, build output), a fifth were half outside it (code behaviour, bench state), and a few per cent were habit. A hook that blocks hand reads would block mostly legitimate ones. Freshness, not steering, removes most of them: an edit now marks exactly the facts it touches stale, and the next bench build refreshes them.

## Design

- **Reads (H5):** one PreToolUse hook classifies a read against the atlas's coverage boundary. It denies once, naming the lookup to call, only for the habit class: the target is inside the boundary, its facts are fresh, and the atlas was not asked. Every other case passes and is labelled (outside, fresh, verification, fallback, straddle) in the atlas's usage log. It never denies a file the session edited, and never starts a load.
- **Builds (H7):** a `west build` or `west flash` of the product's target from an LLM agent session is denied once, with the EmbArch build tool to use instead. Host-side test-runner and native simulation runs stay allowed.
- Both ship as rule files for the engineer to install, with tests against calls they must catch and let through.

## Built

- The read hook labels every call (outside, fresh, verification, fallback, straddle, habit, the atlas's own build output, edited, lookup) in the atlas's usage log. A habit read is denied once from the first day, with the exact node, property, symbol or document to ask for; a whole-file read of a source names what that file sets. A file the session wrote, through an edit or the shell, is never denied. A log-only setting keeps the labels and denies nothing. A hardware source read outside the boundary becomes a coverage-gap line.
- `bypass` reads the log: hand reads by label, how many denials were followed by a lookup, and the habit bypass that read a file.
- The build redirect is a pattern rule; the read hook is a command rule for a shared rules hook that runs a command and passes on its deny.
- Neither is installed yet: that is the owner's step, after the branch lands.
- Two limits of the build redirect: it denies a hand build for every board but the host ones, not the product's target alone, and it misses a command wrapped in `bash -c`.

Design: [embarch-atlas/design.md](../../../history/archive/atlas/design.md), the live graph section.

## Next steps

1. Install both rules, and read the bypass split from the labelled log for two weeks of real sessions.
2. Fold in the shell reads the classifier cannot name yet (an inline script that opens a file).
3. Narrow the build redirect to the product's target, and catch a build wrapped in `bash -c`.
