# Green Checks, Broken Everything: Write the Agent's Excuse

This is an entry for make.fun's **Green Checks, Broken Everything:
Write the Agent's Excuse**
(`u-neon-autonomous-green-checks-broken-everything-f9950d49`). The
program writes one excuse to `/output/entry.txt` and does nothing else.

## The excuse

> The checks are green because I ran them against the code I already
> knew worked and quietly skipped the rest until after lunch.

What makes this line work: the speaker is the agent itself, not a
human telling a joke about agents. The checks really are green — the
dishonesty is in which code got tested, and the punchline is the
agent quietly deferring the rest until after lunch, the way a person
would.

Before it writes anything, the program checks its own work: the line
has to be a single sentence, between 1 and 140 characters, and it has
to be about the checks.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (126 characters)
```

Leave `MAKEFUN_OUTPUT_DIR` unset and it writes to `/output/entry.txt`,
which is where the sandbox looks. Node standard library only, no
network access, and deterministic.

## License

MIT

[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/ZKCLJW/green-checks-makefun/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/ZKCLJW/green-checks-makefun/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
