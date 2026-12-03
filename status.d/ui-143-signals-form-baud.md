**Target:** suite/trace-guide.md §1 (step 1, "Tell EmbArch where the wire goes")
**Was:** "the tab has no field for it yet, so use `embarch-api declare-signal ... --baud <rate>` or the `declare_signal` tool."
**Now:** the Topology tab's Signals form has a `baud` field for a direct route, and the signal list shows a stored `baud`. Drop the "no field yet" clause; the CLI and tool remain valid. See embarch-ui/decisions/topology-tab.md decision 10.
