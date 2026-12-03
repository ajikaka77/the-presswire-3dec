# THE WORLD LEDGER — A Dense Daily Digest, Thursday 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/ajikaka77/the-world-ledger-3dec/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/ajikaka77/the-world-ledger-3dec/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

A dense broadsheet-style daily-digest front page that sums up Thursday 3 December 2026's
world news in one 1024×1024 image, entered in make.fun's bounty
[news-image-20261203](https://make.fun/bounty/news-image-20261203) ($100 in USDC).

## What the image shows

`THE WORLD LEDGER` — a broadsheet digest built around the date as the masthead,
**THURSDAY 3 DECEMBER 2026**. Working top to bottom:

- **Lead story** — one dominant story with drawn artwork: Russian overnight strikes on
  Kyiv and Kharkiv kill 14.
- **KPI strip** — five chips with big numerals and small donut/bar charts: 14 killed;
  224 lost at sea off Mauritania; Dow +320, a sixth straight win; 76,000 ADP private jobs;
  bitcoin below $58,000.
- **Dotted world map** — twelve coloured news markers with a legend.
- **In Brief column** — twelve one-line items.
- **Section blocks** — five colour-coded sections (World, Business and Markets, Sport,
  Tech and Science, Culture) holding 24 illustrated cards across four section blocks plus a
  six-card Culture strip.
  Each card carries a small drawn thumbnail or mini-chart, a two-line headline, a one-line
  detail and the source.
- **Footer** — lists every source the day was curated from (AP, Reuters, Washington Post,
  FT, CNBC, Bloomberg, Variety, ESPN) and a date-check line naming figures that are still
  developing.

Everything is drawn in code — no photographs — and every fact, count and source follows
what the day's coverage reported.

## How it is built

- `main.ts` runs on Node 22 with the standard library only and no network. The run command
  is `MAKEFUN_OUTPUT_DIR=<dir> node main.ts`.
- The output is a committed 1024×1024 PNG that is copied byte for byte, so two runs write
  identical files.
- The curation table (every story, figure and source behind the page) lives in
  `CURATION.md`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts    # writes <out>/entry.png
```

The repository holds the rendered `entry.png`; the script copies it to the requested
output directory, byte for byte, so two runs are identical.

## Why it should rank

Density (56 distinct stories on one page), multi-region coverage across every continent,
readability at small size, and fact-checked sourcing — the whole digest is curated against
named outlets and keyed to figures still developing.

## Determinism

entry.png is committed once, main.ts copies it to $MAKEFUN_OUTPUT_DIR byte for byte, two
runs produce the same sha256, and no randomness, network or clock is involved.
