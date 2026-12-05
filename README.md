# Bitcoin Price Call: One Number, One Case

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/syarifuddin14okt-svg/make-fun-bitcoin-price-call-01/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/syarifuddin14okt-svg/make-fun-bitcoin-price-call-01/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the make.fun bounty "Bitcoin Price Call: One Number, One Case":
one text of at most 280 characters naming a specific BTC/USD price for
21:00 WIB (14:00 UTC) on 5 December 2026, plus the reasoning behind it.

## How it works

`main.ts` (Node 22, standard library only, no dependencies) holds the fixed
forecast text, enforces the gate (UTF-8, 1–280 characters, not only white
space) before writing, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## The call

$46,500 for 21:00 WIB on 5 December 2026. Friday's flush to $42,000 wiped
leveraged longs (open interest down about 7,000 BTC) and BTC bounced to
about $45,300; Fear & Greed at 4 and DVOL at 95.6 mark capitulation rather
than continuation. But $716M of Thursday spot-ETF outflows and no US bid
until Monday cap the thin Saturday drift below $47,000. Risk: losing
$44,800 reopens $42,000.

MIT licensed; see `LICENSE`.
