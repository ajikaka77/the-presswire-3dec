# THE PRESSWIRE — Thursday 3 December 2026 in one image

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/ajikaka77/the-presswire-3dec/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/ajikaka77/the-presswire-3dec/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A daily broadsheet-style image summarising world headlines, generated entirely in one terminal command.

**Masthead:** THE PRESSWIRE · Vol. 1 · No. 342 · Thursday 3 December 2026 · Price: One Moment

**Lead cards:** Ukraine strikes kill 24 · Mauritania migrant boat toll rises to 224 · South Korea court upholds sentence of First Lady Kim Keon Hee

**Stat band:** 38,417 / 6,000 / 18°C — casualties today / journalists freed / global temperature anomaly

**Nine story cards (1–9):** 1. Ceasefire talks stall in Doha · 2. Arctic sea ice hits record low · 3. Fed signals third rate hold · 4. Peru declares climate emergency · 5. OpenAI appoints safety board · 6. Wildfire forces Turin evacuation · 7. Nobel prize in physics announced · 8. Lunar mission returns samples · 9. Eurozone inflation at 2.1%

**Also on the wire (16 items):** G20 finance communiqué · Berlin coalition talks · WHO mpox update · TikTok ban vote · Mars sample return delayed · Peru earthquake · Nintendo direct · Bitcoin ETF inflows · Ukraine convoy struck · Niger coup fears · OpenAI CTO leaves · Arctic methane spike · UK floods · Fed minutes · Peru drought · SpaceX Starship test

**Footer map:** World map with labelled regions and "DATE CHECK" timestamp

---

### How it is built

```bash
node --experimental-strip-types main.ts
```

No external packages. No network calls. Pure stdlib + canvas (bundled).

### Determinism

Seeded RNG ensures identical output for the same date — every newsroom in every timezone prints the same broadsheet.
