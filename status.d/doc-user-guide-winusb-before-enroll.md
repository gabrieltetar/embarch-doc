**Target:** suite/user-guide.md §3 (the "A debug probe your board supports" requirement bullet) and §8 (the "No probes found" row); two edits, apply each verbatim
**Was:** §3 bullet "**A debug probe your board supports** — J-Link, ST-Link, CMSIS-DAP and FTDI all work, as does an on-board debugger like a DK's."; §8 row "**No probes found** | Not plugged in, or the OS has not enumerated it. ..."
**Now:** a J-Link that Core reaches through probe-rs, on Windows, needs its debug interface switched to the WinUSB driver before enrollment, or `enroll-probe` fails with probe-rs's driver error. Sources: EMB-560 (a session on 2026-11-25, which supplies the error text, the failing step and the two ways to switch); `embarch-core` decision 36 (`decisions/flash-backend.md`: the nRF54L and nRF54H families go to a vendor tool, every other part through probe-rs).

**Edit 1: §3.** After the bullet "**A debug probe your board supports** — ...an on-board debugger like a DK's.", add a new bullet:

=====
- **On Windows, a J-Link that Core reaches through probe-rs must be on the WinUSB driver before you enroll it.** Enrolling an nRF52840 DK as the dev bench failed at `enroll-probe` with probe-rs's "incompatible driver is installed for this interface" and a pointer to Zadig (EMB-560, a session on 2026-11-25). Core flashes every part through probe-rs except nRF54L and nRF54H, which go to a vendor tool (`embarch-core` decision 36), so **those two families do not need this step**. Switch the debug interface with SEGGER's J-Link Configurator, or with Zadig on the debug interface only. **What either choice does to SEGGER's own tools (J-Link Commander, a `west flash` that uses J-Link) this guide has not checked.**
=====

**Edit 2: §8.** Add a row after "**No probes found**":

=====
| **`enroll-probe` fails with "incompatible driver is installed for this interface"** | **On Windows, probe-rs wants the J-Link's debug interface on the WinUSB driver.** Switch it with SEGGER's J-Link Configurator, or with Zadig on the debug interface only, then enroll again (§3 has the boards this applies to). The guide has not checked what either choice does to SEGGER's own tools |
=====
