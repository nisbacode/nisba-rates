# nisba-rates

The daily check behind the Islamic savings accounts table on [nisba.co.uk/savings-accounts](https://www.nisba.co.uk/savings-accounts).

## What it does

Every morning at about 6 to 7am UK time, GitHub runs `scraper/scrape.py`. It:

1. Opens each bank's own pages (Al Rayan, BLME, Gatehouse, Habib Bank Zurich) and Raisin (for Al Rayan, QIB and KFH accounts sold there), plus Prosper (for Al Rayan and BLME accounts sold there).
2. Reads the current rate for every account listed in `accounts.json`.
3. Checks each figure makes sense. If a rate can't be found, looks wrong, or jumps by more than 1.5 points overnight, it keeps the last confirmed figure and marks that account as not confirmed today.
4. Writes everything to `docs/rates.json`, which the website reads live on every visit.
5. If anything needs a human, opens a GitHub issue called **Savings rates need a look** (you get an email). The issue closes itself once everything reads fine again. New accounts that appear on Raisin are listed there too.

The website file is here:
`https://raw.githubusercontent.com/nisbacode/nisba-rates/main/docs/rates.json`

## Common jobs

**Add an account:** copy a similar entry in `accounts.json`, give it a new `id`, and fill in the details. The `source` block says where to read it:

| kind | how it finds the rate |
|---|---|
| `gatehouse` | `match` is a pattern for the product name on gatehousebank.com/personal/savings |
| `alrayan` | `page` is the listing page, `match` a pattern for the account name |
| `blme_premier` | uses `term_months` to pick the row from the Premier Deposit table |
| `blme_notice` | reads the "Gross AER" figure on the notice account page |
| `habib_sirat` | uses `term_months` to pick the HBZ Sirat eDeposit term |
| `raisin` | `bank_slug` and `product` are from the Raisin URL, e.g. raisin.co.uk/bank/qib/**QIB001**. Raisin links are turned into the Nisba affiliate deep link automatically by the scraper |
| `prosper` | `page` is the Prosper product page, e.g. prosper.co.uk/savings/blme-9-month-fixed-term-deposit. Reads the AER after "What is the interest rate?". New Al Rayan, BLME, QIB, Gatehouse, KFH or Habib products on the Prosper listing are noted in the report |

**Remove an account:** delete its entry from `accounts.json`.

**Run it now:** Actions tab, "Daily rate check", Run workflow.

**See what the scraper read:** open a run in the Actions tab and download the `debug` file at the bottom.

Rates are for information only and are not personalised financial advice.

## The website tool

The comparison table on the savings page is `site/savings-tool.html`. After editing it, run `python site/build.py` and commit both files. Kajabi holds a small loader (Site theme, Savings Accounts page, section "Savings comparison (native)") that pulls `site/savings-tool.js` from jsDelivr pinned to a commit, e.g. `https://cdn.jsdelivr.net/gh/nisbacode/nisba-rates@<commit>/site/savings-tool.js`. Update the commit in that loader to publish a new version of the tool. The rates themselves need no Kajabi change: the tool reads `docs/rates.json` live every visit.

## Fund prices

`funds/funds.json` lists the 51 funds on nisba.co.uk/funds. The "Daily fund check" workflow (about 6:20am UK) works out performance for each fund and writes `docs/funds.json`, which the funds page reads live:

- **33 ETFs and ETCs**: daily prices from Alpha Vantage (secret `ALPHA_VANTAGE_API_KEY`, premium plan). MWIX uses its USD twin MWIM.
- **16 funds** (HSBC, Schroders, Baillie Gifford, Franklin, BNP Paribas, Oasis Crescent, Mayar, plus DJIW, HBKU, HSKG, HSKD and XASB): prices from FT.com, kept in `funds/ft_prices.json`. A Claude scheduled task ("Nisba FT fund price check", 7:52am UK, runs through Ahmad's Chrome) reads the latest prices with `funds/ft_fetch.js`, merges them with `funds/ft_merge.py`, pushes, and reruns the workflow.

**Distributing funds:** FT prices are raw closes, so a distributing fund's price drops on each ex-date. Each such fund in `funds/funds.json` has a `distributions` list, e.g. `{"ex_date": "2026-11-02", "amount": 0.117, "currency": "USD"}` (amount per share, in the same currency as the price). `update_funds.py` reinvests each payout at the ex-date price to turn the FT prices into a total return series. Alpha Vantage funds already use the adjusted close and need no list. When a fund pays out, add the new entry from the provider's site (Franklin Templeton fund page "Dividends", DWS/Xtrackers fund page "Dividends", HSBC monthly factsheet "Last paid dividend"). If one is missed, the fund check report lists it under "Data quality": any single-day move above 0.8% on an Income or Dis/Qdis/Mdis/1D share class with no distribution recorded for that day. To clear a flag: add the payout if it was one; delete the date from `funds/ft_prices.json` if FT's price is wrong (compare with the provider's NAV); or, if the move was real, add `{"date": "YYYY-MM-DD", "note": "why"}` to that fund's `checked_moves` list in `funds/funds.json`.

**Common end date:** all returns run to the same date, the latest date most funds have a price for, so 1m and the other periods cover the same window for every fund. A fund priced a few days earlier carries its last price forward to that date; prices after it wait for the next run. Each fund's `as_of` is that common date and `price_date` is its own latest price.

**Factsheets:** each fund in `funds/funds.json` has a `factsheet` field, which the page shows as a "Factsheet" link. Most point at the provider's own "latest factsheet" PDF (HSBC, iShares, Schroders, HANetf, Baillie Gifford, DWS), which updates in place each month. Where the provider has no stable PDF link the field points at the provider's fund page or factsheet listing instead (Invesco, WisdomTree, Wahed, BNP Paribas, Oasis Crescent, Mayar, the Franklin Ultra Short fund). The two Franklin Global Sukuk PDFs are dated downloads, so check them if Franklin changes its site. To change a link, edit `funds/funds.json`; it flows into `docs/funds.json` on the next daily run.

**Monthly factsheet link check:** the "Monthly factsheet link check" workflow (1st of the month, about 5:40am UTC, and whenever `funds/funds.json` changes) opens every distinct factsheet link in a real browser with `funds/check_factsheets.py`. A PDF must name the fund and carry an "as at" date no more than 3 months old; a provider page must be about that fund (the Franklin fund page is allowed to be a JavaScript shell). Each failing link is tried twice. It writes `funds/factsheet-check.json` and `funds/factsheet-report.md`, opens a GitHub issue called **Fund factsheet links need a look** if anything fails (closed automatically once all is well), and a Claude scheduled task ("Monthly factsheet link check", 10:13am UK on the 1st) reads the report and messages Ahmad. The check cannot be run from a Claude cloud session because provider sites need a real browser and the session's web fetch needs an approval nobody is there to give. **Run it now:** Actions tab, "Monthly factsheet link check", Run workflow. **Test the parsing offline:** `python funds/check_factsheets.py --selftest`.

## Correlations

The table on [nisba.co.uk/correlations](https://www.nisba.co.uk/correlations) reads `docs/correlations.json` live. The "Daily fund check" workflow recalculates it once a month (the first run after a month ends) from the same daily prices it already downloads, using `funds/correlations.py`: weekly returns in pounds over the two years to the last month end. Each pair uses the weeks both funds have prices for, and needs at least 26 shared weeks.

**Change the funds shown:** edit the `FUNDS` list at the top of `funds/correlations.py` (tickers must exist in `funds/funds.json` with an Alpha Vantage code).

**Recalculate now:** Actions tab, "Daily fund check", Run workflow, and type `yes` in the correlations box.

The page tool is `site/correlations-tool.html`, built to `site/correlations-tool.js` by `python site/build.py correlations-tool`. Kajabi holds the loader (Site theme, Correlations page, "Custom Code" section) pinned to a commit, the same way as the savings tool.
