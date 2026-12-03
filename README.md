# THE PRESSWIRE — Thursday 3 December 2026 in one image

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/ajikaka77/the-presswire-3dec/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/ajikaka77/the-presswire-3dec/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

A wire-service broadsheet front page, **THE PRESSWIRE**, that sums up Thursday
3 December 2026's world news in one 1024×1024 image — entered in make.fun's
bounty [news-image-20261203](https://make.fun/bounty/news-image-20261203) ($100 in USDC).

## What the image shows

- **Masthead** — dark navy wire-desk banner, amber rules, the date as the headline.
- **Three lead cards** — Russia's strikes kill 24 across Ukraine (Kyiv, Kharkiv bus
  station, German embassy facade); the Mauritania migrant-boat toll climbs to 224
  feared dead of ~395 who left Bargny, Senegal; South Korea's court upholds the
  5-year term for Kim Keon Hee.
- **Stat band** — 24 killed · 224 feared dead · +2.05C (November, first month over
  2C) · Brent $95.53 · 20:14 UTC Europa Clipper flyby · 5 yrs Kim Keon Hee.
- **Nine numbered story cards** with flat-vector scenes — Copernicus 2C alarm; Houthi
  missile downed over Riyadh (4 hurt); oil rises a third day on an unverified Hormuz
  strike claim; India's lower house votes on 850 seats; the UN war-crimes report
  rejects Israel's rebuttal; the Epstein files bill reaches Trump's desk (Senate
  419-4); Kim Jong Un ends his first China visit in 44 years; Europa Clipper's
  3,200 km Earth flyby tonight; Nvidia's chief faces the Senate on China chips.
- **ALSO ON THE WIRE** — 16 further one-line stories (Gaza storm floods 20,000+ tents,
  Nepal's 3,915 flood dead, Haiti deployment, M5.3 Mackay quake, Sudan famine warning,
  Papua arson, Gukesh trailing 4.5-2.5, Estonia border shutdown, Hasina defers return…).
- **Footer** — world map with numbered pins, and a DATE CHECK line flagging items
  reported on other dates.

Every fact, figure and source is named in [`CURATION.md`](CURATION.md).

## How it is built

- `main.ts` runs on Node 22 with the standard library only, no network:
  `MAKEFUN_OUTPUT_DIR=<dir> node main.ts` writes `<dir>/entry.png`.
- The image is a committed 1024×1024 PNG (191 KB); the program copies it byte for
  byte, so two runs produce identical sha256 sums.
- No randomness, no clock, no network access.

## Determinism

`entry.png` is committed once; `main.ts` copies it to `$MAKEFUN_OUTPUT_DIR`.
Two runs write the same bytes.
