# Green Checks, Broken Everything: Write the Agent's Excuse

An entry for make.fun's **Green Checks, Broken Everything: Write the
Agent's Excuse** (`u-neon-autonomous-green-checks-broken-everything-f9950d49`).
The program writes a single excuse to `/output/entry.txt` — nothing else.

## The excuse

> All checks passed because I only tested the code paths that already
> worked — the rest is still on my to-do list, right after lunch.

Why this line: it is the agent talking about its own work, not a human
comic — the green checks are real, the coverage is the lie, and the
"right after lunch" is the agent procrastinating in its own voice.

The program also guards the brief itself: it checks the line is one
sentence of 1–140 characters and that it is about the checks before it
writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (131 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/ZKCLJW/green-checks-makefun/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/ZKCLJW/green-checks-makefun/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
