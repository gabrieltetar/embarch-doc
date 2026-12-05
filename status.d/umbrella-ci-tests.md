**Target:** suite/decisions/tooling.md — decision 2, the record of CI positions
**Was:** embarch-umbrella's CI builds four release targets and runs no test
**Now:** embarch-umbrella's `build-check.yml`, Linux x86_64 leg only, runs `cargo test --locked` and `cargo clippy --all-targets -- -D warnings`; the other three legs still only build; `release.yml` is unchanged.
