# embarch-core decisions: The USB PD analyzer

**Status:** active, 2026-12-27.

Decision 172: Core reads a USB Power Delivery analyzer declared as an instrument with `protocol: usbpd-analyzer` ([embarch-topology decision 53](../../embarch-topology/decisions/instruments.md)): its version, one VBUS/IBUS/CC1/CC2 reading, and a background capture of its PD messages, events and scope samples. [embarch-api decision 165](../../embarch-api/decisions/instruments.md) is the tools.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md). Routes: [../interfaces/instruments.md](../interfaces/instruments.md).

### 172 — A PD analyzer is read through its own routes, over its USB bulk endpoints, without `hw_lock`

**The device.** The first analyzer is an EZ-PD Analyzer (CY4500 kit) on its stock firmware 0.7.0.2, enumerating as `04b4:f67e` bound to WinUSB, so no driver install. Core opens it with `nusb` (no C toolchain, the same crate on Linux and Windows) and claims interface 0: EP `0x02` bulk OUT carries 4-byte commands, `0x84` their replies, `0x81` 64-byte PD and event records, `0x83` 64-byte scope records. Commands: 4 version (4 bytes back), 17 volt/amp (8 bytes: VBUS, IBUS, CC1, CC2 as u16 LE), 16 start (bytes 4 to 7: bit 0 Rp monitor, bit 1 CC2, bit 2 scope, debounce `<< 16`), 3 stop. **The bootloader command (5) is never sent**: Core has no path to it.

**Why routes, when decision 104 closed the instrument exchange to every caller.** That exchange can switch a supply or a load, so it runs only inside a study. An analyzer is passive: it measures the line between a source and a sink, and the four commands Core sends change nothing on the bench. The owner asked for a session to read VBUS, IBUS, CC and the PD messages directly, under the lease (2026-12-27). So `POST /instruments/{name}/version`, `POST /instruments/{name}/reading` and `POST`/`DELETE /instruments/{name}/capture` are lease-gated and in the call log; `GET /instruments/{name}/capture` reads Core's memory only and is lease-open, as decision 92's capture read is. A non-analyzer instrument is `400` on every one.

**No `hw_lock`.** The analyzer is its own USB device, so flash, reset and exchanges need not wait on it, nor it on them; one process-wide registry keeps one capture per analyzer and a WinUSB open is exclusive anyway. An open that fails (another program holds it) is `409`; `open_wait_ms` (at most 30 s) retries it every 250 ms. A command with no reply within 1 s, or a reply of the wrong length, is retried once and is then `502`.

**The analyzer answers no command while it captures** (seen on the bench: command 17 got no reply during a capture). So during a capture the version is the one read just before the start command, and a reading is the capture's latest scope sample (`via_capture: true`, `sample_t_us`); with scope off it is `409`.

**A capture is a thread that owns the analyzer**: it arms four 4 KB IN transfers on each stream, sends start, drains both endpoints every 5 ms, and at any end (stop, `max_s` up to 600, `max_rows` up to 1,000,000, a USB error) sends stop and releases the device. Rows are JSON objects with `i` (row index, the offset space) and `rx_ms` (Core's arrival time since the start): `scope` (`t_us`, `vbus_mv`, `ibus_ma`, `cc1_mv`, `cc2_mv`, five per record), `event` (`vbus_up`, `vbus_down`, `rp_default`, `rp_1.5a`, `rp_3a`, `detach`), `pd` (status bits, SOP, the message header split, data objects, and Source_Capabilities, Sink_Capabilities, Request, EPR_Request, Revision and a VDM header decoded), and `raw` record hex on every `pd` and `event` row. A read takes `after`, `limit` (500, at most 5,000), `kind` and `scope_every`.

**Every transfer ends with the four bytes `aa ab ac ad`**; a transfer of those alone is the analyzer's 5 ms keep-alive. Records are the 64-byte chunks before it; bytes left over become a `note` row rather than being dropped.

**Scaling** is the analyzer's own: VBUS `raw × 3296 × 11 / 4096` mV, CC `raw × 3296 / 4096` mV, IBUS `(raw − 2048) × 100 / 36` mA, signed, direction unverified.

**What the bench confirmed and what it did not** (2026-12-27, one unit inline between a USB-C charger and a DUT with a contract already in place): the version, the volt/amp reply, the scope record (five samples about 1,002 µs apart, the 4-byte pad, the trailer), and two event records (`vbus_up` then `rp_3a` with CC2 monitored, `rp_default` with CC1). **No PD message crossed the line during any capture, so the PD record layout is the reference reader's, not measured**: `u32` serial number at 0, VBUS at 4, start and end at 8 and 12, a status word at 16 (bits 0 to 15 the message header, 16 to 19 the SOP, 26 to 27 the record kind, 29 EOP error, 30 CRC error, 31 OK), data from 20. The `t_us` unit is confirmed for scope records only; an event's start and end do not order like timestamps (`rp_3a` 25 to 4,550 after `vbus_up` at 30). Settle both with one capture across a replug.

*Rejected:* the instrument as a signal (decision 104's reason); routing the reading through the capture thread's link (the analyzer does not answer it); serving the capture rows as a byte stream like decision 92's, since an agent wants rows and kinds, not a text offset.
