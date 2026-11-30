# bench-box/role/duts-per-box: how many DUTs one box serves

**How many DUTs does one bench box serve: one, or several on the same bench?**

## What the owner's decisions already fix

- **The owner's bench first, inside EmbArch's boundary of one engineer, one Core, one machine** ([round 3](../../../01-interview.md#round-3-human-view-agent-view-trust-audience), [goals](../../../../goals/00-goals.md#built-for)); the design outgrows that boundary only once the owner decides to scale.
- **One chip in the case is the bench's gate**, sitting in the path of every bench USB port ([drivers/pins](../../../drivers/pins/card.md)).
- "One box per bench, the box's name being the bench's name" is a recommended idea, not answered ([01-role.md](../../01-role.md#ideas)).

## The facts that bear on it

- **Topology's scope is one DUT and one dev-bench per machine**; roles are an extensible table, but no multi-DUT logic is built ([embarch-topology decision 10](../../../../../embarch-topology/decisions/scope.md)).
- **An enrolment's role is `dut` or `dev-bench` and nothing else**; a bench board enrols with no role, under a name ([Core topology routes](../../../../../embarch-core/interfaces/topology.md)).
- **One `hw_lock` serialises all hardware access**, and a live lease gates every hardware route ([embarch-core/spec.md](../../../../../embarch-core/spec.md) §2): one Core drives one thing at a time.
- **A HIL bench holds zero or one DUT; the same DUT unit moves from bench to bench, and one Test run can span several benches** ([hil/03-test.md](../../../../hil/03-test.md#benches), [hil/README.md](../../../../hil/README.md)).
- **Selecting a saved bench and making it live is a person's step** in the Topology view or the CLI ([hil/03-test.md](../../../../hil/03-test.md#benches)).
- **Under Linux twice, Core runs on the host** ([kernel/family](../../../kernel/family/card.md)); a second Core would be a second host service (inference).

## The options

- **A. One DUT per box.**
- **B. Several DUTs wired, one live at a time**: switching DUTs is making another saved bench live; the gate's USB switches could connect one DUT's probe at a time (inference).
- **C. Several DUTs, one Core per DUT on the box's host**, each with its own port, store and lease; it widens "one Core".
- **D. Several DUTs under one Core**, once Core's role table grows past one `dut`; a suite change.
- **E. One DUT per box, several boxes per engineer**, the engineer handing work to whichever box holds the right DUT.

## Links

- Source note: [bench-box/01-role.md](../../01-role.md#open), Open item 5.

The decision card: [card.md](card.md).
