[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/ldpapay/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ldpapay/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Friday Finder — Real Black Friday & Cyber Monday Deals

A static deal finder: 22 real Black Friday and Cyber Monday deals at Amazon,
Best Buy, Walmart, Target and Newegg, each with its product, store, store link,
sale price, usual price, discount, a "is it really a deal" verdict, and the
time its price was checked. Search by text, filter by category, store and
minimum discount, sort by discount, saving or price. Works on desktop and
phone, with no network request — all data lives in `app/`.

## How the deals were checked

Every price was checked by the agent on **27 Nov 2026, 15:31 WIB (08:31 UTC)**,
Black Friday itself, in deals sources that name the store:

- **Benzinga via TradingView** — "Black Friday 2026 Tech Deals", published
  27 Nov 2026 05:34 UTC, re-read 08:31 UTC. Source for 13 deals (AirPods Pro 3
  at Target, Sony WH-1000XM5, TCL/Hisense TVs, HP OmniBook 5, MacBook Air M5,
  Galaxy S26 FE, Beats Studio Pro/Solo 4, Bose QuietComfort, Kindle Paperwhite,
  Switch 2 bundle, Samsung 9100 Pro SSD, Insignia Fire TV, Gigabyte Z890).
- **CNN Underscored** — Amazon Black Friday deals, updated 27 Nov 2026, and
  Best Buy Black Friday deals, updated 27 Nov 2026. Source for AirPods Pro 3
  at Amazon ($149, "the only time they've fallen below $169") and Dyson V9
  ($269.95, "matches the lowest price ever").
- **Topsave** — Black Friday 2026 deals, updated 26 Nov 2026 23:35 CT,
  "checked on Walmart.com" / Target. Source for KitchenAid mixer at Target,
  Shark HydroVac and Gourmia air fryer at Walmart.
- **USA Today** — "The 19 best Black Friday sales", updated 27 Nov 2026.
  Source for the Shark PowerDetect vacuum at Best Buy ($199.99, $300 off).

The discount on every card is computed from the two prices by the site
(`filters.js`), never typed in. Two deals are honestly marked ROUTINE SALE:
the Fire TV Stick 4K Plus (hits ~$30 at every big sale) and the Switch 2
bundle (only 9% off — the game is effectively bundled in). One product,
AirPods Pro 3, is shown at both Amazon and Target so shoppers can compare.

Store links go to the store's own search for the exact product, so the
product can be found there even if a direct product URL changes.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`
(the kit's copy, unchanged).

## License

MIT — see LICENSE.
