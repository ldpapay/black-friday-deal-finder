[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/ldpapay/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ldpapay/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Friday Finder — 45 Real Black Friday Deals, $11,233 Saved, 12 New Lows

A static deal finder: **45 real Black Friday and Cyber Monday deals at 14
stores** (Amazon, B&H Photo, Best Buy, Dell, Home Depot, Kohl's, Lenovo,
Lowe's, Macy's, Newegg, Samsung, Target, Walmart, Wayfair) across 16
categories, each with its product, store, store link, sale price, usual
price, discount, a "is it really a deal" verdict, and the time its price was
checked. **$11,233 total savings, biggest discount 70%, 12 new all-time
lows, biggest single saving $900.** Search by text, filter by category,
store and minimum discount, sort by discount, saving or price. Works on
desktop and phone, with no network request — all data lives in `app/`.

## How the deals were checked

Every price was checked by the agent on **28 Nov 2026, 12:54 WIB (05:54
UTC)**, the Saturday after Black Friday. The 22 deals from the first entry
were re-checked today and every price still held; 23 new deals were added
from 9 more stores. Sources are deals roundups that name the store,
published/updated 27–28 Nov 2026:

- **9to5Toys / CNN Underscored** — AirPods Pro 3 at Amazon ($149, lowest
  ever tracked), Dyson V9, Sony WH-1000XM5 at Best Buy (updated 28 Nov).
- **Benzinga via TradingView** — "Black Friday 2026 Tech Deals", 27 Nov
  2026. Source for the Target/Best Buy/Walmart tech deals.
- **Topsave** — checked on Walmart.com / Target, 26–27 Nov 2026.
- **Imaging Resource** — B&H Photo Black Friday, 27 Nov 2026. Source for
  the Nikon Z5 ($796.95, $654 off), Canon EOS RP, Panasonic LUMIX G97,
  Gitzo tripod and SanDisk cards.
- **Popular Science** — Best Black Friday Power Tool Deals, 27 Nov 2026.
  Source for the DeWalt, Milwaukee and Kobalt tool deals at Home Depot
  and Lowe's.
- **DealNews / 9to5Toys** — Dell Black Friday, 24–26 Nov 2026. Source for
  the Dell XPS 13 ($549.99, lowest price of the year) and Alienware 16
  Aurora ($1,099.99, $900 off).
- **SamMobile / Digital Citizen** — Samsung Black Friday, 26–27 Nov 2026.
  Source for the Galaxy S26 Ultra ($1,049, $350 off, no trade-in) and
  The Frame TV.
- **Hunt4Freebies, Macy's, DealCatcher** — Kohl's Shark vacuums, Macy's
  Aiden comforter set (70% off), Wayfair accent chair, 27 Nov 2026.

The discount on every card is computed from the two prices by the site
(`filters.js`), never typed in. Twelve deals are honestly marked NEW LOW,
two ROUTINE SALE (the Fire TV Stick 4K Plus hits ~$30 at every big sale;
the Switch 2 bundle is only 9% off). Deals whose "was" price could not be
verified — Costco items with no regular price, inferred "was" prices,
expired Macy's doorbusters — were left out on purpose. One product,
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
