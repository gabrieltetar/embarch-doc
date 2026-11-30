# bench-box/pins: the instrument pins at the bench

The decisions split from [03-instrument-pins.md](../03-instrument-pins.md#open)'s Open list, one per leaf. How the pins reach Core is decided at [drivers/pins](../../drivers/pins/card.md).

| Leaf | The question |
|---|---|
| [first-set](first-set/README.md) | Which DUT lines does the first pin chip drive and read? |
| [levels](levels/README.md) | How do the pin chip's lines match the DUT's logic voltage? |
| [power-switching](power-switching/README.md) | Is switching the DUT's power in scope, and if so, through what? |
| [dev-bench-overlap](dev-bench-overlap/README.md) | Do the box's pins take over simple line stimulus from the dev-bench board? |
