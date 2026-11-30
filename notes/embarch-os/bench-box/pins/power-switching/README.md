# bench-box/pins/power-switching: switching the DUT's power

**Is switching the DUT's power in scope for the box, and if so, through what?**

## What the owner's decisions already fix

- **Touching hardware is a consequence and asks** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience)).
- **The gate chip sits in the path of every bench USB port, with a current-limited switch on VBUS**, and opens the bench only under a grant the person signed; the first firmware holds the gate open ([drivers/pins](../../../drivers/pins/card.md)).
- **Every hardware act goes through Core**, under the lease and in the record ([README vocabulary](../../../README.md#vocabulary), [drivers/pins](../../../drivers/pins/card.md)).

## The facts that bear on it

- **A HIL test's precondition may be `power_cycle`** ([hil/03-test.md](../../../../hil/03-test.md#one-test)); **hardware safety is an authoring concern, with no envelope enforced at runtime** ([hil/03-test.md](../../../../hil/03-test.md#benches)).
- **The TPS2051C is a 0.5 A USB power switch with an active-high enable and a fault output** ([TI](https://www.ti.com/product/TPS2051C)); a DUT drawing more than its rating needs another switch (inference).
- **A bench instrument in Core can carry safe-off lines** ([embarch-topology/spec.md](../../../../../embarch-topology/spec.md)); a programmable supply speaking SCPI is one (inference). **Whether Core sends `safe_off` today is unsettled** between two Core docs ([drivers/pins](../../../drivers/pins/card.md), Open item 1).
- **`uhubctl` switches power per port on the few hubs that support it**; some hubs cut data and keep VBUS ([uhubctl](https://github.com/mvp/uhubctl)). Driven by the host, it sits outside Core's lease (inference).
- **How a DUT behaves when its probe loses power mid-write is unmeasured** ([permissions/root](../../../permissions/root/card.md), Open item 5).
- **"Power-cycle a DUT that hangs hard" needs a load switch rated for the DUT** (inference, [03-instrument-pins.md](../../03-instrument-pins.md#what-the-pins-do)).

## The options

- **A. Out of scope**: a hung DUT is reset by pin or probe, or by a person.
- **B. The gate's VBUS switch on the DUT's USB port**, for a DUT powered over USB.
- **C. A load switch on the chip's board**, rated for the DUT and driven by a pin.
- **D. A programmable bench supply declared as an SCPI instrument** in Core.
- **E. A hub with per-port power switching**, driven by the host.

## Links

- Source note: [bench-box/03-instrument-pins.md](../../03-instrument-pins.md#open), Open item 5.

The decision card: [card.md](card.md).
