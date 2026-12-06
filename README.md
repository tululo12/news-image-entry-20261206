# The world in one day: Sunday 6 December 2026

A single-image broadsheet newspaper summing up Sunday 6 December 2026:
one lead story with a numbers box, six featured stories and thirteen
also-today briefs, plus a Friday-settlement markets ticker.

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/tululo12/news-image-entry-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/tululo12/news-image-entry-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

## How it works

`main.ts` (Node standard library only) validates the bundled
`entry.png` — PNG signature, IHDR dimensions of 1024x1024 and the
1 MiB size ceiling — then copies it byte for byte to
`/output/entry.png` with mode 0644 and verifies the copy by SHA-256.

The image was rendered at build time from an HTML/CSS broadsheet
layout with headless Chromium, then audited for zero overflow and
for readability when shrunk to about 300 pixels wide.

## Sources and honesty rules

Every story was checked against at least two independent reputable
sources, with official sources (FIA, FIDE, leagues, BLS, RBI, UN,
UKMTO) preferred over aggregators. Saturday results are labelled
Saturday; Sunday fixtures that had not started at press time are
labelled as previews with their start times; market figures are
Friday 4 December settlements unless explicitly marked otherwise.

## License

MIT — see `LICENSE`.
