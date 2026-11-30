# bench-box/hardware/network-link: Is the box on Ethernet only, or is Wi-Fi allowed?

**Status:** draft, 2026-11-29.

| Field | Value |
|---|---|
| Id | `bench-box/hardware/network-link` |
| State | decided |
| Depends on | `network/crosses`, `permissions/root` |
| Unblocks | — |
| Recommended | F |

Which links carry the box's pipeline and its link to the model. The pipeline is LAN first and internet after (round 3); the model is in the cloud, so reasoning waits when the link drops (rounds 1 and 5); two signed logs replicate whenever the other side is reachable ([network/crosses](../../../network/crosses/card.md)); and the host has no login and changes only by an approved image ([permissions/root](../../../permissions/root/card.md)). A BLE DUT and the dev-bench board share 2.4 GHz with Wi-Fi. The leaf: [README.md](README.md); the Open item it answers: [02-hardware.md](../../02-hardware.md#open) item 5.

## The options

The leaf's A, C and D keep their letters; F is the innovative brief's. The leaf's **B, Wi-Fi allowed at the engineer's choice** (innovation 1, buildability 3), is left off as C without the order; its **E, Ethernet plus a cellular modem** (innovation 2, buildability 2), is left off: a part, a SIM and a contract for the internet half, which comes after the LAN.

| Option | What it is | For | Against | Innovation | Buildability |
|---|---|---|---|---|---|
| **A. Ethernet only** | The T480's RJ-45 port (an Intel I219, [Lenovo PSREF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF), read from a search summary) and DHCP; the host image leaves the radio off (inference: the driver not loaded) | A cable; nothing to configure on a host with no login; no radio beside a BLE study | A lab network the box may not join leaves it with no way to return evidence; a pulled cable stops replication until it is back | 1 | 5 |
| **C. Ethernet first, Wi-Fi as a fallback** | Wi-Fi when the cable drops | Stays reachable without the cable | Wi-Fi credentials must reach a host with no login, changed only by an approved image, so a provisioning path is new code; failover needs tunnel keepalives so the workstation finds the box at its new address (WireGuard follows a peer that sends first, from forum and mailing-list sources); 2.4 GHz beside a BLE DUT | 2 | 3 |
| **D. Wi-Fi only at 5 GHz, never 2.4 GHz while a BLE study runs** | A band lock | Keeps the box's own radio out of the DUT's band | C's provisioning plus a band rule | 3 | 3 |
| **F. Any link carries the logs, and the box's radio is part of the bench** | Nothing crosses as a request and every object is signed and hash-named, so **no link carries trust**: the box replicates over whatever reaches the other side, Ethernet by default, Wi-Fi when the cable is out, a phone's USB tether, or **a USB stick carried by hand holding a git bundle of the log**. The box's own radios are declared in the bench and recorded with every run (off, 5 GHz, 2.4 GHz), and 2.4 GHz is refused while a BLE study runs | A bench in a lab the box may not join still takes work and returns evidence by a carried stick, with plans running and reasoning waiting; a git bundle moves objects between machines with no direct connection, incrementally ([git-bundle](https://git-scm.com/docs/git-bundle.html)), so the stick needs no new format; a BLE result says what the box's own radio was doing, and Nordic's coexistence sample shows a Wi-Fi radio beside BLE changes BLE throughput ([nRF Connect SDK sample](https://developer.nordicsemi.com/nRF_Connect_SDK/doc-legacy/2.3.0/nrf/samples/wifi/sr_coex/README.html)) | A box whose only link is a carried stick cannot reach the model, so who sorts moves to the engineer's side or waits; a stick is an import path, to be taken only by signature and known type, with nothing on it run (the rules are undesigned); Wi-Fi credentials on the host, outside the agent's reach | 4 | 3 |

**Where the ratings come from.** Innovation is the innovative brief's and buildability the buildable brief's; **the buildable brief did not rate F, and the judge does.** F is 3: A's link with one more field in each run's record now; Wi-Fi provisioning and a stick import are new host code, and both wait on replication. The briefs agree that Ethernet is the default and that 2.4 GHz beside a BLE study is a disturbance; they differ on whether other links are refused or admitted with a record.

## The innovative case

Under replicated signed logs, a link is only a transport, and a carried file is one. Ethernet stays the default; F turns every other link into an allowance with a record. Lab networks are often ones a new box may not join (inference); with F the box still runs there, its plans running and its reasoning waiting, and the evidence comes back on a stick. The radio half is direct: the box's own radio is a variable of the bench, so it belongs in every run's record, and 2.4 GHz is refused while a BLE study runs.

## The buildable case

The LAN comes first and the T480 has a wired port, so Ethernet costs a cable. Every Wi-Fi option needs a per-site secret on a host nobody logs into, which means a provisioning path through pairing or the image that the first box does not have; and a box at 2.4 GHz beside a BLE DUT and the dev-bench board adds a disturbance no study accounts for. The host image leaves the radio off. A fallback stays open: once provisioning exists, a second link is a routing change, and the signed logs already turn a dropped link into delay, not loss.

## Recommendation

**F** (recommended), **reached through A**: the first box is on Ethernet only, with its radio off, and records "radio: off" with every run from the start; Wi-Fi, a tether and a carried stick are admitted as allowances once replication and a provisioning path exist, with 2.4 GHz refused during a BLE study. It is the most innovative option the buildable case cannot sink: that case's objections are to Wi-Fi on the first box, a per-site secret on a sealed host and a radio beside BLE, and F keeps the first box on Ethernet and turns the second objection into a rule. **What choosing it costs:** a radio field in every run's record; a provisioning path for Wi-Fi as a signed object the sealed host applies; import rules for a carried stick; and an answer for who sorts when a box's only link is a stick.

## Decision

Owner, 2026-11-29: **F, reached through A.** No link carries trust, so the logs replicate over whatever reaches the other side: Ethernet, Wi-Fi, a phone's tether, or a USB stick carried by hand; the box's radios are declared in the bench and recorded with every run, and 2.4 GHz is refused during a BLE study. The first box is on Ethernet only with its radio off, recording "radio: off" with every run.

## Open

1. **Who sorts for a box whose only link is a carried stick**, since its agent cannot reach the model.
2. **The import rules for a carried stick**: signature, known object types, nothing run.
3. **Which transport the pipeline uses on the LAN and how the box is found** ([network/01](../../../network/01-remote-pipeline.md#open) item 2), and **whether the model link goes through the relay** ([network/04](../../../network/04-model-link.md#open) item 6).
