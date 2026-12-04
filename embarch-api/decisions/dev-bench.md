# embarch-api decisions: The dev-bench pipeline

**Status:** active, 2026-09-02.

Why the bench is not a `[[projects]]` entry, and why its board stopped being a constant.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md).

### 32 — A dedicated pipeline outside `[[projects]]`
*Rejected: adding dev-bench as an ordinary Zephyr-discovery project entry*, which would have cost zero new code. Declined on the repo owner's explicit call: `[[projects]]` is for **DUT firmware a firmware engineer or an agent configures per repo**, and mixing in EmbArch's own fixed test rig conflates two different kinds of thing. So a separate config table, and three tools mirroring build/flash/build-and-flash **minus every selection param** — the same "no project param when the concept genuinely isn't project-shaped" precedent already set elsewhere.

The resolution turns that config into the **exact same shape** a real project's resolution produces, so the build and flash machinery is reused verbatim with zero new code paths.

**Two real, previously-undetected gaps found the first time this ran against real hardware, neither specific to dev-bench.** `base_address` had never actually been exposed by this crate's flash tools — a known open item from the moment Core gained it, closed only once a real `bin` build needed it through this path. And **`probe_serial` was designed in Core, never threaded through from this side, and — found the same session — never actually implemented in Core either**, despite that doc claiming otherwise. The first real need for it, since exercising a DUT's probe and the bench's simultaneously was new.

### 45 — "There is exactly one dev-bench board" was a premise, and it has been falsified twice
Decision 32 was right that the bench is not a DUT anyone configures per repo. But it drew a second conclusion from that — *therefore* its board, chip, format and offset are facts the suite already knows, so they belong in Rust as constants rather than config. The bench has since been an nRF54L15DK, then an ESP32-C5 when the DK broke, then an nRF54L15DK again.

**The two boards agree about none of the four, plus a fifth nobody had noticed was a variable at all:**

| | nRF54L15DK | ESP32-C5-DevKitC |
|---|---|---|
| board | `nrf54l15dk/nrf54l15/cpuapp` | `esp32c5_devkitc/esp32c5/hpcore` |
| chip | `nRF54L15` | `esp32c5` |
| format | `hex` | `bin` |
| base address | — (a hex carries its own) | `0x2000` |
| artifact path | `build/app/zephyr/zephyr.hex` | `build/zephyr/zephyr.bin` |

**The artifact path is the one a change that only made "board" configurable would have missed.** It differs because **NCS turns sysbuild on by default and vanilla Zephyr does not**, which puts the image a directory deeper. That is not a property of the board, the chip, or the format — it is a property of which SDK the workspace pulls, and no rule over the other four predicts it. Read off a real build rather than reasoned about.

So all five move to config, and **none is defaulted**. A default would have to pick one of the two boards, and picking wrong means building the wrong image and handing it to Core to flash through the wrong debug interface at the wrong chip — the class of silent-wrong-answer this suite refuses elsewhere on principle. **A missing field is a startup error naming it, which is cheap; a wrong default is not.**

**What stays a constant, legitimately:** the app directory name, which is dev-bench's own repo layout and identical for every vendor family, not a property of any board. And the build lock key stays fixed: *which* board it is now varies, but the bench is still one at a time.

### 68 — `dev_bench_hello` reuses `serial_timeout`, not `status_timeout`, and says why in the doc comment
Filed here rather than in `decisions/client-crate.md` because the question is specific to the dev-bench route, not the client crate's general shape.

`embarch-core-client`'s convention reuses one of five named budgets per call site with a doc comment stating why. `status_timeout` is reused at 13 call sites across 13 distinct functions (`status` itself plus 12 more) — a local-file read or an OS-cached USB descriptor, no hardware in the critical path, in every one of the 12. `dev_bench_hello` had inherited `status_timeout` by the same inertia, but its justification does not hold: the route opens the bench's serial link, runs the `Hello`/`HelloAck` handshake, and only then reads the boot log the bench flushes after that ack (`embarch-core` decision 37), before closing the link. That is link setup plus a live exchange with a board — the same shape of cost `serial_log` already budgets for on the same physical link — so the route now reuses `serial_timeout` (15 s) instead.

**Assumed, not measured**, same as every other timeout on this link: no handshake duration has ever been timed on any bench. One timed authenticated `curl` of `/dev-bench/hello` on the primary bench would size this and `serial_log`'s budget at once. Left owed here on purpose — this unit is host-side only.

### 131 — `dev_bench_link` passes a CDC control port's USB identity, VID and PID in hexadecimal
`embarch-core` decision 124 made `POST /dev-bench/link` take `control_port {vid, pid, serial?, interface?}` and `clear_control_port`, so a bench whose control link is a native USB CDC port (dev-bench decision 62) is found by that identity and not by the SEGGER VID. The tool and the subcommand sent neither, which left an agent calling Core by hand. Both now carry them, through one function (`src/dev_bench_link.rs`) that the tool and the subcommand both call, as the parity rule requires.

**VID and PID are hexadecimal, with or without `0x`.** *Rejected: accepting hex or decimal and guessing which.* `4660` is a valid decimal and a valid hex number for different ports, so a guess would enroll the wrong device and say nothing. Hex is what `lsusb`, `declare_bootload_ports` and Core's own `VID:PID` parser already use. A value that is not 16-bit hex is refused before any request.

**The shapes differ only in spelling.** The tool takes `control_port: {vid, pid, serial?, interface?}` and `clear_control_port`; the subcommand takes `--control-vid`, `--control-pid`, `--control-serial`, `--control-interface` and `--clear-control-port` (`--interface` was already the link's own); `clear_serial` and `clear_interface` (`--clear-serial`, `--clear-interface`) forget a declared link serial or interface (`embarch-core` decision 171, EMB-641). The client's `set_dev_bench_link_facts` refuses locally what Core refuses with a 400: none of the six given, or a fact both set and cleared; `set_dev_bench_link` keeps its four-argument shape, without the two new clears, because `embarch-ui` calls it. A tool description tells the agent to propose the identity and wait for the person's confirmation, as `enroll_probe` does; it does not pick a port itself ([decisions](hardware-selection.md) 87).

### 160 — The bench builds each board into `build/<board>/`, and `artifact_path` is read inside it
One vendor workspace serves several boards (an nRF54L15 DK and an nRF52840 DK both build in the Nordic one), and west refuses a `build/` made for another board, so changing `[dev_bench] board` meant deleting the folder by hand and losing the other board's build. `build-dev-bench` and `build_dev_bench` now pass `-d build/<board>`, the board with every character outside letters, digits, `_` and `-` turned into `_` (`nrf54l15dk/nrf54l15/cpuapp` becomes `build/nrf54l15dk_nrf54l15_cpuapp`), the way a project build gets a folder per variant. Each board keeps its last build.

**`artifact_path` keeps its meaning, the image's place under `build/`, and is read inside the board's folder:** `build/app/zephyr/zephyr.hex` is flashed from `build/<board>/app/zephyr/zephyr.hex`, so no config file changes. A value that does not start with `build/` is a resolve error naming the rule, not a path that silently misses the build.

*Rejected: a `--pristine` option on the verb and the tool.* It makes the switch succeed by wiping the other board's build every time, and costs a full rebuild on each switch. *Rejected: a `[dev_bench]` field for the folder,* since it is derivable from `board`. Measured: nothing; the folder name and the artifact path are asserted by unit tests on the command, no real `west` ran.

### 161 — A sysbuild dev-bench build is flashed one image per domain, in `domains.yaml`'s order, and a failure stops the run
An NCS sysbuild build with MCUboot writes two hex files, not a merged one, so `flash-dev-bench` on `artifact_path = build/merged.hex` found nothing and the first flash of a bootloader board took two hand calls. When `build/<board>/domains.yaml` exists and no `firmware_path` is given, `flash-dev-bench` and `flash_dev_bench` now send Core one `/flash` per domain, in the file's `flash_order`, or the order `domains` lists them when it has none. A real NCS build's file lists `app` before `mcuboot` under `domains` and gives `flash_order: [mcuboot, app]` (read from the dev-bench workspace's build, 2026-12-03), so the list order alone would flash the app first. A `flash_order` name with no domain is refused. Each domain's image is `<domain build_dir>/zephyr/zephyr.signed.<format>` when that exists, else `zephyr.<format>`. With no `domains.yaml` the one configured artifact is flashed as before, and an explicit `firmware_path` is always that one file. The lookup is `zephyr::sysbuild_images`, built on the same `domains.yaml` parse decision 81 uses for `bootload`'s signed image.

**Refused before anything is flashed:** a domain with neither file is an error naming `domains.yaml`, the domain and both paths. **A failed image stops the run:** the next is not attempted, and the error names the image that failed and the ones already flashed. *Rejected: carrying on,* since an app flashed over a missing bootloader is a board that does not boot and says nothing. **`erase` applies to the first image only,** because erasing again for the second would wipe the first. `build_and_flash_dev_bench` shares the same flash step, so it flashes every domain too (it takes no `erase`). Project flashes (`flash`, `build_and_flash`) are untouched. Later updates stay on SMP.

**Assumed, not measured:** that flashing in `flash_order` boots the board, and that the unsigned `zephyr.<format>` of a non-app domain is what is wanted. Both are read from fixtures; no real sysbuild build was flashed. Core's `/flash` was not changed: one request per image.

