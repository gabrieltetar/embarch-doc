# EmbArch: architecture sketch

**Status:** active, 2026-12-03. Who links whom across the suite, and which crates touch hardware. Moved verbatim from [embarch.md](../embarch.md) §4 (`tasks/suite/066`) to bring that file out of its size reserve; only its three relative links changed, each gaining `../`.

```
Claude Code                    human, direct:                  human, in a browser:
(embarch-chat library)         `embarch-api <subcommand> ...`  http://127.0.0.1:4890
      |                                   |                             |
      | MCP (stdio)                       |                             |
      v                                   v                             v
                  embarch-api                                    embarch-ui
                        \                                           /
                         \___ embarch-core-client (HTTP+Bearer) ___/
                                          |
                                          v
                              embarch-core --probe-rs/serialport--> hardware
                                          |
                                          | serial (COBS-framed postcard)
                                          v
                                 embarch-dev-bench firmware
                          (BLE central/peripheral; power sampling deferred)

                                         the one signal that skips the bench:
   DUT firmware (embarch-outpost compiled in) --UART, TX-only--> USB bridge --> embarch-core
                                          "dev-bench bypass" — a declared route, not a workaround

setup and verification, off to the side and out of the runtime path entirely:

`embarch setup|init|doctor|status|up|deploy-core`  ->  writes embarch-api's config, installs
   (embarch-umbrella)                                  Core's OS service, registers the MCP
                                                       server, diagnoses the whole chain
```

**`embarch-api` and `embarch-ui` are peers, not layers**: the UI is Core's second HTTP+Bearer client, not a front end on the API. It enrols probes, declares signals and posts studies directly ([embarch-ui/spec.md](../embarch-ui/spec.md)), with no `embarch-api` in the path and, deliberately, no `probe-rs` or `serialport` in its tree. Both reach Core through one crate, **`embarch-core-client`**, so that path has one implementation rather than two that drift; it lives *inside* the `embarch-api` repo, a packaging fact and not a dependency on the API binary.

**Umbrella is not a runtime hop, by design**: it sets the stack up and diagnoses it, then gets out of the way — **a working machine keeps working if the `embarch` binary is deleted.** It is *not* the process an MCP client spawns. Its `doctor` calls Core through `embarch-core-client`, but only to diagnose one; nothing hardware-facing runs through it.

**`embarch-chat` is not a separate hop either** — its panel runs Claude Code itself, and its library is skills and commands an agent loads directly.

**Edges the sketch leaves out**, checked against the code (EMB-304). Only the atlas's is on the path to hardware, through Core:

| From → to | How | Hard or soft |
|---|---|---|
| api → desk | HTTP: the session's desk as default project | soft: reads the desk's `desks.json` |
| ui → desk | the Desk tab's `/api/desk/*` proxy | soft: that tab only |
| atlas → api CLI | a subprocess: live register reads, Core's state | hard for the live tools |
| chat → desk | HTTP with the desk's token | soft: sent once the desk is back |
| chat → ui | its launcher runs `systemctl --user` on `embarch-ui.service` | soft: the launcher only |
| desk → promptu | runs `promptu` for the Promptu panel | soft: a 503 naming it |

**Two crates touch hardware, and their split is the invariant — not one process, and not the API.** [`embarch-topology`](../embarch-topology/spec.md)'s `hardware` feature decides *which* device: it enumerates probes and ports and checks a board's recorded identity, opening a probe only to read it and never a port. `embarch-core` opens the rest, every probe session (through topology's `attach`) and every serial port, once topology has matched it ([decision 8](../embarch-topology/decisions.md)); `embarch-smp` opens nothing. The topology CLI links the same feature standalone, so a human sees exactly Core's validation, and refuses enrol and validate while a Core is reachable or registered (decision 28). Umbrella's `doctor` reads `/sys/bus/usb/devices`, opening nothing.

**This replaced "topology is the only code that touches `probe-rs` or a port"**, which Core's own opens falsified. One validation, one opener per kind of access, many callers.
