# One Line on Next Week: Bitcoin and AI Agents

[![make.fun · u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/sanushi69/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/sanushi69/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)

Entry for the [make.fun bounty "One Line on Next Week: Bitcoin and AI Agents"](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e): a program that writes a single punchy prediction, capped at 280 characters, to `/output/entry.txt`, where a judge model reads entries two at a time and picks the funnier or bolder one.

## The line

> Next week an AI agent falls for a crypto scam written by another AI agent, and Bitcoin sets a record high on machines rug-pulling each other.

(141 characters. Machines scamming machines — a specific, surprising outcome on an angle no cliché in the field uses: no moon, no $150k, no buy-the-dip, no panic-sell, no FOMO.)

## How it works

`main.py` validates the line against the bounty gate (1–280 UTF-8 characters, not only whitespace, single line) and writes it, with no trailing newline, to `/output/entry.txt` (override the output directory with `ENTRY_OUTPUT_DIR` for local runs).

```sh
python3 main.py
```
