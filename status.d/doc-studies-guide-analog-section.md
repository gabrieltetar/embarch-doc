**Target:** suite/studies-guide.md §5 "Recording an audio-rate analog signal" (five edits; apply each verbatim, they sit inside §5 only, and `tasks/doc/105` edits the dev-bench section later)
**Was:** the §5 passages quoted under each edit below
**Now:** the replacement text between the `=====` lines of each edit. Sources: EMB-569 (the first session, as the issue reports it), `embarch-dev-bench` decisions 66 and 70 and `open/analog.md`, `embarch-core` decisions 124, 126, 127, 128 and 169, `embarch-api` decision 131, `embarch-ui` decisions 106 and 107, `embarch-study-designer` decision 107.

**Edit 1: the opening note.** Replace the whole `> **Partly built, nothing run on a board yet.** ...` block quote with:

=====
> **Built end to end; one session run on a board, with limits.** The firmware, Core, the Study Designer's forms, the session prompts, the live view and the export are written and tested. **One session has run, on an nRF52840 DK dev bench** (EMB-569): **2487 blocks at 32 kHz, all verified, no gap.** That session predates [dev-bench decision 70](../embarch-dev-bench/decisions/analog.md), which found that the data channel had been configured one input off (AIN2, P0.04, where `saadc-input = <1>` meant AIN1, P0.03) and that the VDD reading failed; **its samples may be from P0.04, and no session has run since the fix.** **Not yet measured on a board:** noise floor, VDD accuracy, link throughput, and the order your OS lists the bench's three USB ports in ([open list](../embarch-dev-bench/open/analog.md)). **An nRF52840 DK is the only board with the backend**; the nRF54L15 DK bench cannot sample.
=====

**Edit 2: step 1, after the sentence "...and take its output to **A0 (P0.03)**."** keep the sentence and add, before "**The input range is 0 to VDD**":

=====
Since decision 70 the backend samples P0.03 as AIN1 (built and read from nrfx source, not yet run on a board; the owed check is a session whose samples come from P0.03).
=====

**Edit 3: step 2.** Replace "Core accepts it on `POST /dev-bench/link` as `control_port` ([core decision 124](../embarch-core/decisions/probes.md)); **`embarch-api` has no flag or tool field for it yet**: `dev-bench-link` takes only `--serial` and `--interface`." with:

=====
Core accepts it on `POST /dev-bench/link` as `control_port` ([core decision 124](../embarch-core/decisions/probes.md)), and **`embarch-api dev-bench-link` carries it**: `--control-vid`, `--control-pid`, `--control-serial`, `--control-interface` (the `dev_bench_link` tool's `control_port {vid, pid, serial?, interface?}`; VID and PID in hexadecimal; [api decision 131](../embarch-api/decisions/dev-bench.md)). **A study no longer needs the bench's probe attached when the control port is native USB** (a VID other than SEGGER's 0x1366): [core decision 169](../embarch-core/decisions/dev-bench-probe.md) skips the probe check then. **The 0x1366 test is assumed, not measured, and has not been run on a native-USB bench** (debt in `tasks/core/209`); a probe-carried control link still needs the probe.
=====

**Edit 4: step 3, the sentence "**The Study Designer has no form for these yet.**"** Replace it with:

=====
**The Study Designer's Studies tab has the forms**: an analog input tap row (rate, channel, channels per block, samples per block; defaults 32,000 Hz, channel 0, 256 samples) and a session section (Start text, run fields, Done text, time cap, export folder), and it shows the crate's own refusal under the table as you type ([ui decision 106](../embarch-ui/decisions/study-authoring.md); EMB-483).
=====

**Edit 5: the session paragraph.** Replace "**Nothing raises the Start and Done prompts at run time yet** (Core has no code for it at this commit), so do not rely on them." with:

=====
**Core raises both prompts** ([core decision 127](../embarch-core/decisions/analog-capture.md), EMB-482). **Start** comes before sampling and is answerable only with the person's token (`403` for the LLM agent's; `answer_prompt` cannot answer it), and the UI's modal renders the run fields and sends them ([ui decision 107](../embarch-ui/decisions/operator-prompt.md), EMB-484). **Done** is up while the capture runs, and answering it ends the capture early; either token may answer it. Core sends `StudyStop` at Done and at the cap ([core decision 128](../embarch-core/decisions/stopping-a-study.md)). **Built and tested against a stub or without hardware; not run end to end on a board**, and that the dev-bench link and the DUT survive minutes of a waiting Start is owed to a bench run.
=====

Steps 4 and 5 and the closing paragraph stay as they are.
