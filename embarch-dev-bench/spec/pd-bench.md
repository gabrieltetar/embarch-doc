# embarch-dev-bench: the USB PD partner

**Status:** active, 2026-12-03. Moved verbatim from [spec §1](../spec.md). Why: [decisions/pd-bench.md](../decisions/pd-bench.md).

**A second app, `pd-bench/`, is a USB PD partner** (decisions 48, 49): a Zephyr USB-C port on a NUCLEO-G0B1RE, a sink on the X-NUCLEO-SNK1M1 or dual role on the X-NUCLEO-DRP1M1 (`-DSHIELD=x_nucleo_drp1m1`, 5 V source from its CN3 supply), scripted over its console shell with `signal_exchange`, enrolled as a bench board. It shares no code with `app/` and never speaks the wire. It builds from `workspaces/pd-bench/`: Zephyr v4.4.2 plus six USB-C patches applied by `west patch` (decision 58). `pd idle` puts every setting back, drops the contract and turns VBUS off; `pd hello` names the build (decision 68).
