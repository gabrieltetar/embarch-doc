**Target:** embarch-dev-bench/README.md — build steps naming `build/zephyr/zephyr.bin` (a dev-bench-owned doc, not edited here)
**Was:** the bench firmware builds into west's default `build/` folder.
**Now:** when built through `embarch-api` (`build-dev-bench`, `build_dev_bench`) it builds into `build/<board>/`, so a hand `west build` there lands in a different folder; `embarch-api` decision 160.
