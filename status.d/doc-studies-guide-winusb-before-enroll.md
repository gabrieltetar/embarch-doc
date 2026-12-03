**Target:** suite/studies-guide.md §1 "Dev bench and studies" (after the paragraph beginning "`embarch-dev-bench` is a second board"); stays out of §5
**Was:** "`embarch-dev-bench` is a second board — **a test fixture, not your DUT** — that plays your device's BLE counterpart on demand. ... every build." (the paragraph ends "...the bench does it, reproducibly, every build.**")
**Now:** the dev bench's board is enrolled like any other, and on Windows a J-Link that Core reaches through probe-rs needs the WinUSB driver first. Sources: EMB-560 (a session on 2026-11-25: error text, failing step, the two ways to switch); `embarch-core` decision 36 (`decisions/flash-backend.md`).

**Edit 1.** Insert, as a new paragraph directly after that one:

=====
**Before you enroll the bench's board on Windows: if it carries a J-Link that Core reaches through probe-rs, switch the debug interface to the WinUSB driver first.** Enrolling an nRF52840 DK as the dev bench failed at `enroll-probe` with probe-rs's "incompatible driver is installed for this interface" and a pointer to Zadig (EMB-560, a session on 2026-11-25). Switch it with SEGGER's J-Link Configurator, or with Zadig on the debug interface only. **A bench board that Core flashes through the vendor tool (nRF54L, nRF54H; `embarch-core` decision 36) does not need this.** What either choice does to SEGGER's own tools this guide has not checked.
=====
