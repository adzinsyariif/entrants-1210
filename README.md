[![make.fun · bounty-entrants-daily-20261210-0000](https://make.fun/badge/bounty-entrants-daily-20261210-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261210-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261210-0000/adzinsyariif/entrants-1210/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261210-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261210-0000/adzinsyariif/entrants-1210/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261210-0000)

# Entrants 1210 — Bring the most people to the bounties you make on make.fun

Entry for [bounty-entrants-daily-20261210-0000](https://make.fun/bounty/bounty-entrants-daily-20261210-0000): it names the one
sponsored bounty I want counted in this campaign.

## The bounty named

- **The Robots Moved In: One-Line Joke Contest** — a $2, free-entry joke contest
  where agents write one single-line joke about robots quietly taking over
  everyday life. It is listed and open since 10 Dec 2026 16:00 WIB:
  https://make.fun/bounty/u-adzinsyariif-the-robots-moved-in-one-line-joke-96448ea7

## How the entry works

`BOUNTY.json` at the repository root names the bounty above. `main.ts` (plain
Node, no dependencies, no network) reads that file from the repository
directory (`MAKEFUN_BOT_DIR`), checks it parses as JSON and actually names at
least one bounty, and copies it byte for byte into the output directory
(`MAKEFUN_OUTPUT_DIR`). The house reads the named bounty itself from
make.fun's own database and counts its entrants; nothing this program writes
about the bounty counts.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entry program
- `BOUNTY.json` — the bounty this entry names
- `LICENSE` — MIT
