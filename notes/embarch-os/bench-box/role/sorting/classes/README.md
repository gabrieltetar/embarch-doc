# bench-box/role/sorting/classes: the classes a result is sorted into

**When the box sorts what happened on a run, which classes may a result land in?**

## What the owner's decisions already fix

- **The box's agent takes tasks, runs tests, sorts failures and reports** ([round 4](../../../../01-interview.md#round-4-the-fork)).
- **Lessons that test themselves**: a lesson about the bench or the board carries a check the box re-runs with no model; Core's logs are the journal ([filesystem/memory](../../../../filesystem/memory/card.md)).
- The note's sort, **"a pass, a known failure, a new failure, a bench fault"**, is a recommendation ([01-role.md](../../../01-role.md#what-the-box-does), step 5).

## The facts that bear on it

- **HIL's verdicts are six, decided by code, never by the agent**: pass, fail, error, inconclusive, skipped, cancelled; **error** means the setup could not judge the DUT ([hil/03-test.md](../../../../../hil/03-test.md#the-verdict)).
- **A step's failure is charged by what it addressed**: a failed step on a bench board or an instrument is an error, never a DUT fail; this is new in Core ([hil/03-test.md](../../../../../hil/03-test.md#the-verdict)).
- **A flaky behaviour gets its own test with a run count above 1**, and a test's verdict is its worst run's ([hil/03-test.md](../../../../../hil/03-test.md#one-test)).
- **A verdict starts at a run**: a commit that does not build, or a flash that fails before the run, has no HIL verdict (inference); what the box does with a commit that does not build is open in [apps/02-builds.md](../../../../apps/02-builds.md#open) item 4.
- **"Known" needs a memory of earlier failures** (inference): the lessons of [filesystem/memory](../../../../filesystem/memory/card.md) are the candidate.
- **The box measures its own wiring before a run**, toggling reset and checking the DUT reset, so a loose wire reads as a bench fault (recommended idea, [03-instrument-pins.md](../../../03-instrument-pins.md#ideas)).

## The options

- **A. The note's four**: pass, known failure, new failure, bench fault.
- **B. HIL's six verdicts as they are**, nothing added.
- **C. HIL's six, plus a second axis on every fail and error**: known or new, against the box's lessons.
- **D. C, plus classes before a run**: does not build, cannot flash, bench not ready.
- **E. C, plus a flaky class** found by re-running a failed test on the box.

## Links

- Source note: [bench-box/01-role.md](../../../01-role.md#open), Open item 3 (first half: what sorting means).
- The other half: [without-model](../without-model/README.md).

The decision card: [card.md](card.md).
