# embarch-core decisions: A bench oscilloscope's triggers, channels and run state

**Status:** active, 2026-12-28.

Decisions 176 to 178 extend [decision 175](scope.md)'s scope route with the setup a bench session needed to catch a slow edge buried in plug-in spikes. [embarch-api decision 168](../../embarch-api/decisions/instruments.md) is the tools.

Index: [../decisions.md](../decisions.md). Current truth: [../spec.md](../spec.md). Route: [../interfaces/instruments.md](../interfaces/instruments.md).

### 176 — `arm` takes slope and pulse triggers and each channel's attenuation, coupling and bandwidth limit, every value checked against the programming guide's range

**A charger's common-mode spikes fired every edge trigger before the ~25 ms VBUS ramp they preceded (2026-12-28),** and the probe ratio could only be set on the front panel. So `trigger.type` is `edge` (default: decision 175's body parses unchanged), `slope` (`polarity`, `when` greater/less/within on the time from `level_b_v` to `level_a_v`, `lower_s`/`upper_s`, A above B: a slow ramp passes a bound no spike can) or `pulse` (`polarity`, `when` on the width, `level_v`); every type takes `holdoff_s` and `noise_reject`, only edge takes `coupling`, as RIGOL's MSO5000 programming guide gives it. A channel adds `attenuation`, `coupling` and `bw_limit` (off, 20M: the guide gives 100M and 200M only to wider models), and a field left out is left alone. A stray or missing field is `400` naming what the type takes; so is a value outside the guide's range (holdoff 8 ns to 10 s, times 800 ps to 10 s, its 27 probe ratios, a scale 500 µV to 10 V times the ratio, a level ±5 divisions), the last two only when the request sets that scale. Limits the scope moves for itself go upper then lower, and A, B, A. Rejected: a tagged enum per type (the old body would no longer parse).

### 177 — `arm` runs the scope until it leaves STOP, then sends `:SINGle`, and a STOP after that is a trigger that already fired

**Decision 175 waited for WAIT or RUN, so a trigger that fired before the first poll read as not armed.** Counting STOP as fired needs a STOP that cannot be the one from before `:SINGle`, which a scope that has not restarted its acquisition still reports. So `arm` sets NORMAL sweep, sends `:RUN`, polls until the status leaves STOP (a running NORMAL sweep never reads STOP), then sends `:SINGle`: WAIT, RUN, TD and STOP are all armed, and STOP alone answers `triggered: true`; TD may be the NORMAL run's own trigger. NORMAL, not the current sweep: a scope left in SINGLE takes `:RUN` as one more capture. A scope that stays STOP is `armed: false` and is never sent `:SINGle`. Rejected: STOP after `:SINGle` alone (a stale STOP reads as fired); a fixed delay (a guess at the restart time).

### 178 — `run` and `stop` actions, and `identify` reads how each channel is scaled

**`run`** sets channels as `arm` does, `:TRIGger:SWEep AUTO|NORMal`, `:RUN`, and waits for the status to leave STOP: how a session watches a steady level with `measure` or `screenshot`. **`stop`** sends `:STOP` and waits for STOP. Both answer `200` with `running`/`stopped` false at the timeout, as `arm` does. **`identify`** adds the trigger mode, the sweep and each channel's display, attenuation, scale, offset, coupling and bandwidth limit, because a reading is wrong by the probe ratio when the channel is not set to the probe. **`query` stays exactly as strict:** every setting goes through `arm`, `run` or `stop`, and each reads back through queries its allowlist already admits.

**Not verified:** tested over the scripted SCPI link, whose scope keeps each setting and answers its query. The polarity commands are not in the guide. The bench read-back is in the changelog fragment that closes this.
