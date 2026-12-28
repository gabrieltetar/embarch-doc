# embarch-core decisions: A bench oscilloscope

**Status:** active, 2026-12-27.

Decision 172: Core drives a declared USB-TMC bench oscilloscope ([embarch-topology decision 53](../../embarch-topology/decisions/instruments.md)) through one lease-gated route, over the machine's VISA library. [embarch-api decision 165](../../embarch-api/decisions/instruments.md) is the tools.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md). Route: [../interfaces/instruments.md](../interfaces/instruments.md).

### 172 — A usbtmc scope is one route, `POST /instruments/{name}/scope/{action}`, over VISA, open per call, never under `hw_lock`

**The owner asked for a session to drive the bench scope through Core under the lease (2026-12-27)**, in place of a throwaway VISA script run beside it. So unlike decision 104's serial instrument, a scope has direct routes: a scope is watched while the DUT is driven, and arming it, waiting on its trigger and reading its screen are what a session does between a reset and a console read. Decision 104's refusal of `POST /instruments/{name}/exchange` is unchanged, and a host study's `Instrument` step naming a usbtmc instrument is `400` at submission: that step writes a serial line.

**One parameterised route, seven actions:** `identify`, `measure`, `arm`, `wait`, `waveform`, `screenshot`, `query`. The action is a path segment, so the call log's `params` names it and each action keeps its own request type; one route rather than seven keeps the shared tables (`LEASE_GATED`, the route sweep, the agent's routes) at one row each. An unknown action is `404` naming the seven.

**The transport is the machine's VISA library, loaded at the first call (`visa64.dll`, `viOpenDefaultRM`, `viFindRsrc`, `viOpen`, `viRead`, `viWrite`, `viSetAttribute`, `viClose`).** The first scope's USB-TMC interface is bound to the IVI `Usbtmc` kernel driver that a VISA install brings, not to WinUSB, so raw USB-TMC over `nusb` would have needed the driver rebound by hand on every bench that already runs VISA. Loading the library dynamically links nothing at build time: a Core with no VISA installed answers `501` naming the missing library, and a Core not on Windows answers `501` too. Rejected: rebinding to WinUSB for raw USB-TMC (a driver change on the person's machine, and it breaks their own VISA tools); linking `visa64.lib` (a build-time dependency every Core build would carry).

**The instrument is found by its declared `UsbPortId` among `USB?*INSTR` resources**, parsed from VISA's resource strings (`USB0::0x1AB1::0x0515::<serial>[::<interface>]::INSTR`); none matching is `409` listing what is enumerated, two matching is `409` naming both. A resource another program holds (`VI_ERROR_RSRC_BUSY`, `VI_ERROR_RSRC_LOCKED`) is retried every 250 ms for 10 s, then `503`.

**Open, act, close, per call, under a per-scope claim and not `hw_lock`.** `hw_lock` serialises the DUT's probe and ports; a 30 s `wait` under it would refuse the reset that is meant to make the scope trigger. A second call to the same scope while one runs is `409` naming the action in progress. Closing after each call leaves the scope free for the person's own tools between calls, as decision 104 closes a serial port.

**The scope's own SCPI is in Core, not in the declaration.** The commands are a bench scope's (`*IDN?`, `:TRIGger:STATus?`, `:MEASure:ITEM?`, `:WAVeform:*`, `:DISPlay:DATA?`, the edge trigger and `:SINGle`), the reference behaviour the earlier script had. `arm` sets channels, timebase and an edge trigger, sends `:SINGle` and polls the trigger status every 100 ms until `WAIT` or `RUN`; `wait` polls until `STOP`. Both answer `200` with `armed`/`triggered` false at their timeout (max 300 s): a trigger that did not come is a result. `measure` returns the raw reply and `value`, `null` for the scope's `9.9E37`. `waveform` reads each channel's screen points (`NORMal`, `BYTE`), scales them by that channel's `:WAVeform:PREamble?` (`(sample − yorigin − yref) × yinc`, `(i − xref) × xinc + xorigin`) and answers a CSV with one time column. `screenshot` answers `image/png`, a 24-bit BMP converted. `query` sends one line whose header ends in `?` and holds no `;`, so it changes no setting; `block: true` reads a block and answers it base64.

**An IEEE 488.2 definite-length block is read until its declared length has arrived, across reads and across end-of-message flags**, and a terminator left after a whole block is drained so it cannot become the next reply. A block that stops short is an error naming how many of its bytes came.

**Errors:** `400` a body the action does not take, or an instrument that is not usbtmc; `404` an undeclared instrument or unknown action; `409` not enumerated, ambiguous, or busy with another scope call; `501` no VISA library; `502` the scope did not answer as expected (a VISA timeout, a malformed preamble or block), naming the action and the resource; `503` held by another program past 10 s.

**Not verified:** tested over a scripted SCPI link and a scripted VISA status layer. On a bench Core build, the library loaded and `viFindRsrc` answered with the scope unplugged; the read-only calls on the real scope are recorded in the changelog fragment that closes this.
