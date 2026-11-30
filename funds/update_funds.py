"""Refresh fund performance from Alpha Vantage and write docs/funds.json.

Nisba has a premium Alpha Vantage key, so every fund is refreshed every run
using full daily price history (adjusted for distributions), plus one USD/GBP
call. DAILY_FUND_CALLS caps calls per run as a safety limit.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
import sys
import time
from pathlib import Path

import requests

import correlations

ROOT = Path(__file__).resolve().parent.parent
SEED = ROOT / "funds" / "funds.json"
FT_PRICES = ROOT / "funds" / "ft_prices.json"
OUT = ROOT / "docs" / "funds.json"
REPORT = ROOT / "funds-report.md"

KEY = os.environ.get("ALPHA_VANTAGE_API_KEY", "").strip()
DAILY_FUND_CALLS = int(os.environ.get("DAILY_FUND_CALLS", "100"))
PAUSE = 1.5  # seconds between calls; premium plans allow 75 a minute
STALE_DAYS = 7


class AVError(RuntimeError):
    pass


def av(params: dict) -> dict:
    params = {**params, "apikey": KEY}
    r = requests.get("https://www.alphavantage.co/query", params=params, timeout=40)
    r.raise_for_status()
    j = r.json()
    for k in ("Note", "Information", "Error Message"):
        if k in j:
            raise AVError(f"{k}: {j[k][:200]}")
    return j


def price_series(symbol: str) -> list[tuple[dt.date, float]]:
    """Daily closes, newest first, adjusted for distributions where available."""
    try:
        j = av({"function": "TIME_SERIES_DAILY_ADJUSTED", "symbol": symbol, "outputsize": "full"})
        data = j["Time Series (Daily)"]
        field = "5. adjusted close"
    except (AVError, KeyError):
        time.sleep(PAUSE)
        j = av({"function": "TIME_SERIES_DAILY", "symbol": symbol, "outputsize": "full"})
        data = j["Time Series (Daily)"]
        field = "4. close"
    rows = [(dt.date.fromisoformat(d), float(v[field])) for d, v in data.items()]
    rows.sort(reverse=True)
    if not rows:
        raise AVError("no data")
    return rows


def fx_series() -> list[tuple[dt.date, float]]:
    """GBP per 1 USD, daily, newest first."""
    j = av({"function": "FX_DAILY", "from_symbol": "USD", "to_symbol": "GBP", "outputsize": "full"})
    data = j["Time Series FX (Daily)"]
    rows = [(dt.date.fromisoformat(d), float(v["4. close"])) for d, v in data.items()]
    rows.sort(reverse=True)
    return rows


def value_on_or_before(rows, day):
    for d, v in rows:  # newest first
        if d <= day:
            return d, v
    return None, None


INCOME_CLASS = re.compile(r"\b[QMS]?dis(t|tributing)?\b|\b1D\b|\bInc\b", re.IGNORECASE)
BIG_MOVE = 0.8  # % single-day move on an income share class that needs a recorded payout


def is_income_class(f: dict) -> bool:
    return f.get("accumulation_income") == "Income" or bool(INCOME_CLASS.search(f.get("name", "")))


def total_return(rows, distributions):
    """Turn raw closing prices (newest first) into a total return series.

    On each ex-date the payout is reinvested at that day's price, so the units
    held grow by amount / price. If the store has no price on the ex-date (FT
    history is patchy for older windows) the first price after it is used.
    Payouts before the first price in the series are ignored.
    """
    if not distributions:
        return rows
    pending = sorted((dt.date.fromisoformat(d["ex_date"]), float(d["amount"])) for d in distributions)
    first = rows[-1][0]
    pending = [(d, a) for d, a in pending if d > first]
    units, out = 1.0, []
    for d, v in reversed(rows):  # oldest first
        while pending and pending[0][0] <= d:
            units *= 1 + pending.pop(0)[1] / v
        out.append((d, v * units))
    out.reverse()
    return out


def unexplained_moves(f: dict, rows) -> list[str]:
    """Single-day moves above BIG_MOVE % on an income class with no payout recorded for that day."""
    if not is_income_class(f):
        return []
    ex = {dt.date.fromisoformat(d["ex_date"]) for d in f.get("distributions", [])}
    # Moves someone has checked and found genuine (not a payout), listed in funds.json.
    checked = {dt.date.fromisoformat(c["date"]) for c in f.get("checked_moves", [])}
    found = []
    old = list(reversed(rows))
    for (d0, v0), (d1, v1) in zip(old, old[1:]):
        if (d1 - d0).days > 5 or not v0:
            continue  # a gap in the stored history, not one day's move
        move = (v1 / v0 - 1) * 100
        if abs(move) > BIG_MOVE and d1 not in checked and not any(d0 < e <= d1 for e in ex):
            found.append(f"- {f['name']} ({f['ticker']}): price moved {move:+.2f}% on {d1} "
                         f"({v0} to {v1}) with no distribution recorded. If it was a payout, add it to "
                         "distributions in funds.json. If the FT price is wrong, delete that date from "
                         "funds/ft_prices.json. If the move is genuine, add it to checked_moves.")
    return found


def common_end_date(ends: list[dt.date]):
    """The latest date that more than half of the funds have a price for."""
    if not ends:
        return None
    for d in sorted(set(ends), reverse=True):
        if sum(1 for e in ends if e >= d) * 2 > len(ends):
            return d
    return None


def up_to(rows, end):
    """Rows (newest first) on or before end; unchanged if end is None or nothing would be left."""
    if end is None:
        return rows
    cut = [r for r in rows if r[0] <= end]
    return cut or rows


def performance(rows, fx=None, end=None) -> dict:
    """Returns in % for standard periods. fx converts a USD series into GBP terms.

    end, if given, is the date the returns run to (a common date for every fund);
    the fund's last price on or before it counts as its value on that date.
    """
    rows = up_to(rows, end)
    end_d, end_v = rows[0]
    if end is not None and end > end_d:
        end_d = end
    targets = {
        "1d": rows[1][0] if len(rows) > 1 else end_d,
        "1w": end_d - dt.timedelta(days=7),
        "1m": end_d - dt.timedelta(days=30),
        "6m": end_d - dt.timedelta(days=182),
        "ytd": dt.date(end_d.year - 1, 12, 31),
        "1y": end_d - dt.timedelta(days=365),
    }
    out = {}
    for k, day in targets.items():
        d0, v0 = value_on_or_before(rows, day)
        if v0 is None or v0 == 0 or (day - d0).days > 7:
            out[k] = None
            continue
        r = end_v / v0
        if fx is not None:
            _, f1 = value_on_or_before(fx, end_d)
            _, f0 = value_on_or_before(fx, d0)
            if not f0 or not f1:
                out[k] = None
                continue
            r *= f1 / f0
        out[k] = round((r - 1) * 100, 2)
    return out


def history_gbp(rows, fx=None, weeks=53):
    """About a year of weekly values in pounds (USD funds converted), oldest first, as [date, value]."""
    end = rows[0][0]
    out = []
    for w in range(weeks - 1, -1, -1):
        d, v = value_on_or_before(rows, end - dt.timedelta(days=7 * w))
        if d is None or (out and out[-1][0] == d.isoformat()):
            continue
        if fx is not None:
            _, f = value_on_or_before(fx, d)
            if not f:
                continue
            v = v * f
        out.append([d.isoformat(), round(v, 4)])
    return out


def main() -> int:
    seed = json.loads(SEED.read_text())["funds"]
    prev = {}
    if OUT.exists():
        try:
            prev = {f["ticker"]: f for f in json.loads(OUT.read_text())["funds"]}
        except Exception:  # noqa: BLE001
            prev = {}
    now = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
    today = now.date()
    problems, notes = [], []

    if not KEY:
        REPORT.write_text("ALPHA_VANTAGE_API_KEY secret is missing, so fund prices could not be refreshed.\n")
        print(REPORT.read_text())
        return 1

    # Oldest data first, never-fetched first of all.
    av_funds = [f for f in seed if f.get("alpha_vantage_ticker")]
    av_funds.sort(key=lambda f: prev.get(f["ticker"], {}).get("updated_at") or "")
    batch = av_funds[:DAILY_FUND_CALLS]

    fx = None
    try:
        fx = fx_series()
    except Exception as e:  # noqa: BLE001
        problems.append(f"- USD/GBP exchange rate: {e}")

    av_rows = {}  # ticker -> daily rows, newest first
    daily_rows = {}  # ticker -> (daily rows, currency), kept for the monthly correlations
    for f in batch:
        time.sleep(PAUSE)
        sym = f["alpha_vantage_ticker"].replace("\ufeff", "").strip()
        try:
            rows = price_series(sym)
            av_rows[f["ticker"]] = rows
            daily_rows[f["ticker"]] = (rows, f["currency"])
        except AVError as e:
            if "Note" in str(e) or "rate limit" in str(e).lower() or "25 requests" in str(e):
                problems.append(f"- Alpha Vantage daily limit reached after {len(av_rows)} funds; the rest roll over to tomorrow.")
                break
            problems.append(f"- {f['name']} ({sym}): {e}")
        except Exception as e:  # noqa: BLE001
            problems.append(f"- {f['name']} ({sym}): {e}")

    ft_series = {}
    if FT_PRICES.exists():
        ft_series = json.loads(FT_PRICES.read_text()).get("prices", {})

    # FT prices are raw closes, so a distributing fund's price drops on each ex-date.
    # Recorded payouts are reinvested to give a total return series; any big
    # one-day move on an income class with no payout recorded is reported.
    ft_rows = {}  # ticker -> total return rows, newest first
    quality = []
    for f in seed:
        if not f.get("ft"):
            continue
        series = ft_series.get(f["ticker"]) or []
        rows = sorted(((dt.date.fromisoformat(d), float(v)) for d, v in series), reverse=True)
        if len(rows) < 2:
            continue
        quality += unexplained_moves(f, rows)
        dists = []
        for d in f.get("distributions") or []:
            if d.get("currency", f["currency"]) != f["currency"]:
                problems.append(f"- {f['name']}: distribution on {d['ex_date']} is in {d.get('currency')}, "
                                f"but prices are in {f['currency']}; left out of the returns")
            else:
                dists.append(d)
        ft_rows[f["ticker"]] = total_return(rows, dists)

    # Every fund's returns run to the same date, so 1m etc. cover the same window.
    latest = {t: r[0][0] for t, r in {**av_rows, **ft_rows}.items()}
    end = common_end_date(list(latest.values()))
    if end:
        later = sorted(t for t, d in latest.items() if d > end)
        notes.append(f"- Returns for every fund run to {end}, the latest date most funds have a price for"
                     + (f" (later prices held back for {', '.join(later)})." if later else "."))

    def figures(f, rows, usd_without_fx_hist=False):
        """Performance, pounds performance and history for one fund's rows, to the common end date."""
        own = up_to(rows, end)
        # A fund priced a few days before the common date carries its last price forward;
        # one that is further behind keeps its own date (it is flagged as stale anyway).
        stop = end if end and (end - own[0][0]).days <= STALE_DAYS else own[0][0]
        usd = f["currency"] == "USD"
        perf = performance(own, end=stop)
        if usd:
            perf_gbp = performance(own, fx, end=stop) if fx else None
        elif f["currency"] == "GBP":
            perf_gbp = perf
        else:
            perf_gbp = None
        if usd and not fx:
            hist = history_gbp(own) if usd_without_fx_hist else None
        else:
            hist = history_gbp(own, fx if usd else None)
        return {"as_of": stop.isoformat(), "price_date": rows[0][0].isoformat(), "perf": perf,
                "perf_gbp": perf_gbp, "hist_gbp": hist, "updated_at": now.isoformat()}

    fresh = {}
    for f in batch:
        if f["ticker"] in av_rows:
            rec = figures(f, av_rows[f["ticker"]], usd_without_fx_hist=True)
            if rec["perf_gbp"] is None:
                rec["perf_gbp"] = {k: None for k in rec["perf"]}
            fresh[f["ticker"]] = rec

    out_funds = []
    for f in seed:
        rec = dict(f)
        old = prev.get(f["ticker"], {})
        new = fresh.get(f["ticker"])
        src = new or old
        for k in ("as_of", "price_date", "perf", "perf_gbp", "updated_at", "hist_gbp"):
            rec[k] = src.get(k)
        rec["data_source"] = "Alpha Vantage" if f.get("alpha_vantage_ticker") else None
        if f["ticker"] in ft_rows:
            # Prices read from FT.com each morning by the scheduled FT fund price check.
            rec.update(figures(f, ft_rows[f["ticker"]]))
            rec["data_source"] = "FT.com" + (" (with distributions reinvested)" if f.get("distributions") else "")
        if f.get("proxy"):
            # Another trading line of the same fund (e.g. the USD line of a GBP-quoted ETF).
            p = fresh.get(f["proxy"]) or prev.get(f["proxy"], {})
            rec["as_of"] = p.get("as_of")
            rec["price_date"] = p.get("price_date")
            rec["perf_gbp"] = p.get("perf_gbp")
            rec["perf"] = p.get("perf_gbp") if f["currency"] == "GBP" else p.get("perf")
            rec["updated_at"] = p.get("updated_at")
            rec["hist_gbp"] = p.get("hist_gbp")
            rec["data_source"] = f"Alpha Vantage (via {f['proxy']})"
        last = rec.get("price_date") or rec.get("as_of")
        if last:
            age = (today - dt.date.fromisoformat(last)).days
            rec["stale"] = age > STALE_DAYS
            if rec["stale"] and (f.get("alpha_vantage_ticker") or f.get("ft")):
                problems.append(f"- {f['name']}: latest price is from {last}")
        else:
            rec["stale"] = True
        out_funds.append(rec)

    payload = {
        "checked_at": now.isoformat(),
        "fund_count": len(out_funds),
        "with_data": sum(1 for f in out_funds if f["perf"]),
        "funds": out_funds,
    }
    OUT.write_text(json.dumps(payload, indent=1, ensure_ascii=False) + "\n")

    # Correlations for nisba.co.uk/correlations: recalculated once a month, when the window moves on.
    target = correlations.window_end(today).isoformat()
    if os.environ.get("FORCE_CORRELATIONS") or correlations.current_window_end() != target:
        try:
            correlations.write(correlations.build(daily_rows, fx, today, now.isoformat()))
            notes.append(f"- Correlations recalculated for the two years to {target}.")
        except Exception as e:  # noqa: BLE001
            problems.append(f"- Correlations table not updated: {e}")

    missing = [f["name"] for f in out_funds if not f.get("alpha_vantage_ticker") and not f.get("proxy") and not f.get("ft")]
    report = [f"Fund check {today}: refreshed {len(fresh)} of {len(av_funds)} Alpha Vantage funds today; "
              f"{payload['with_data']} of {len(out_funds)} funds have performance data.\n"]
    if problems:
        report += ["## Needs a look\n", *problems, ""]
    if quality:
        report += ["## Data quality: possible missed distributions\n",
                   f"Single-day moves above {BIG_MOVE}% on income share classes where funds/funds.json has no "
                   "distribution for that date. A missed payout shows as a loss in the returns until it is added.\n",
                   *quality, ""]
    if missing:
        notes.append(f"- {len(missing)} funds have no Alpha Vantage code and have no price source yet and show without performance.")
    if notes:
        report += ["## Notes\n", *notes, ""]
    REPORT.write_text("\n".join(report))
    print("\n".join(report))
    real = [p for p in problems if "daily limit" not in p]
    return 1 if real or quality else 0


if __name__ == "__main__":
    sys.exit(main())
