# bench-box/hardware/network-link: Ethernet or Wi-Fi

**Is the box on Ethernet only, or is Wi-Fi allowed?**

## What the owner's decisions already fix

- **The box has its own remote pipeline, on the LAN first and over the internet after** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The model is in the cloud; when the internet drops, plans run and reasoning waits** ([round 1](../../../01-interview.md#round-1-method-scope-layout-model), [round 5](../../../01-interview.md#round-5-the-box-on-its-own)).
- **Two signed logs, each side copying the other's whenever it can reach it** ([network/crosses](../../../network/crosses/card.md)), so a link that drops costs delay, not loss (inference).

## The facts that bear on it

- **The T480 has an RJ-45 Ethernet port and Wi-Fi** ([Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), [listing](https://invgate.com/itdb/thinkpad-t480); read from search summaries; on the first box, an Intel I219-LM linked at 1 Gb/s and an Intel 8265: [bench-box/t480-measured.md](../../t480-measured.md#the-machine)); **a Raspberry Pi 5 has Gigabit Ethernet and dual-band Wi-Fi** ([product brief](https://cdn.sparkfun.com/assets/9/9/0/d/e/raspberry-pi-5-product-brief.pdf)).
- **Wi-Fi at 2.4 GHz and Bluetooth LE share a band**; Nordic ships a coexistence sample that measures BLE throughput with Wi-Fi running beside it, and finds the antenna arrangement matters ([nRF Connect SDK sample](https://developer.nordicsemi.com/nRF_Connect_SDK/doc-legacy/2.3.0/nrf/samples/wifi/sr_coex/README.html)). Inference: a box on 2.4 GHz Wi-Fi beside a BLE DUT and the dev-bench board could disturb a BLE study.
- **Ethernet is recommended in the note** for the pipeline and the model link ([02-hardware.md](../../02-hardware.md#ports)).
- **Which transport the pipeline uses on the LAN, and how the box is found**, is open ([network/01-remote-pipeline.md](../../../network/01-remote-pipeline.md#open) item 2).
- **Whether the model link goes through the pipeline's relay or straight to the provider** is open ([network/04-model-link.md](../../../network/04-model-link.md#open) item 6).

## The options

- **A. Ethernet only.**
- **B. Wi-Fi allowed**, either link at the engineer's choice.
- **C. Ethernet first, Wi-Fi as a fallback** when the cable drops.
- **D. Wi-Fi only at 5 GHz**, never at 2.4 GHz while a BLE study runs.
- **E. Ethernet, plus a cellular modem** for the internet half when the site's internet is down (inference: an extra part).

## Links

- Source note: [bench-box/02-hardware.md](../../02-hardware.md#open), Open item 5.

The decision card: [card.md](card.md).
