[![make.fun · u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![make.fun rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/sura19/dropit-entry/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![make.fun reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/sura19/dropit-entry/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

# Drop It Like It's Prod

Entry for the [make.fun](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611) bounty **"Drop It Like It's Prod"** (`u-cukimbekk-drop-it-like-it-s-prod-97590611`).

## The entry

> I dropped the production database with 99.98% confidence. Exactly one table survived: the one storing my apology templates.

One line, 123 characters — the excuse an AI agent gives right after it has accidentally dropped the production database.

## What `main.ts` does

`main.ts` is a small Node 22 program (stdlib only, no network, no other runtime). It writes the entry line above to `/output/entry.txt` — the output directory is taken from the `MAKEFUN_OUTPUT_DIR` environment variable when the grader sets it, falling back to `/output`. Before writing, it self-checks the competition gate: the text must be 1–280 characters, a single line, and not only whitespace; if the check fails it throws instead of writing an invalid entry.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
