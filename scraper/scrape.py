"""Daily check of UK Islamic savings rates.

Reads accounts.json, visits each bank's own pages, and writes docs/rates.json.
If a rate cannot be read, or looks wrong, the last good figure is kept and the
account is marked stale. A summary of anything that needs a human is written
to report.md, and the script exits with code 1 so the workflow can raise an
issue.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
import urllib.parse
import sys
import time
from pathlib import Path

import requests
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "accounts.json"
OUT = ROOT / "docs" / "rates.json"
REPORT = ROOT / "report.md"
NEW_REPORT = ROOT / "new.md"          # only written when there are new accounts we have not alerted on yet
NEW_SEEN = ROOT / "debug" / "new-seen.json"  # new accounts already alerted on, so the email goes once
DEBUG = ROOT / "debug"

MIN_RATE, MAX_RATE = 0.1, 10.0      # anything outside this is treated as a misread
MANUAL_MAX_AGE = 14                 # days before a hand-checked rate is flagged
MAX_JUMP = 1.5                      # a move bigger than this in one day is checked against similar accounts
OUT_OF_LINE = 0.75                  # points outside the range of similar accounts before we ask a human

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/129.0 Safari/537.36"
)
session = requests.Session()
session.headers.update({"User-Agent": UA, "Accept-Language": "en-GB,en;q=0.9"})

_cache: dict[str, str] = {}


def in_line(acc: dict, rate: float, accounts: list[dict], current: dict[str, float]) -> bool:
    """True if rate sits within the range of similar accounts (same type and ISA flag), plus a margin.

    Similar means the same bank first; if that bank has fewer than two, the same type across all banks.
    Ahmad's rule (22 Dec 2026): accept big moves unless they are completely out of line with other rates.
    """
    def peers(same_bank: bool) -> list[float]:
        return [current[a["id"]] for a in accounts
                if a["id"] != acc["id"] and a["id"] in current and a["type"] == acc["type"]
                and bool(a.get("isa")) == bool(acc.get("isa")) and (not same_bank or a["bank"] == acc["bank"])]
    p = peers(True)
    if len(p) < 2:
        p = peers(False)
    if not p:
        return False
    return min(p) - OUT_OF_LINE <= rate <= max(p) + OUT_OF_LINE


def fetch(url: str) -> str:
    if url in _cache:
        return _cache[url]
    last = None
    for attempt in range(3):
        try:
            r = session.get(url, timeout=30)
            r.raise_for_status()
            _cache[url] = r.text
            return r.text
        except Exception as e:  # noqa: BLE001
            last = e
            time.sleep(3 * (attempt + 1))
    raise RuntimeError(f"could not load {url}: {last}")


def text_lines(html: str) -> list[str]:
    soup = BeautifulSoup(html, "html.parser")
    for t in soup(["script", "style", "noscript"]):
        t.decompose()
    lines = [re.sub(r"\s+", " ", l).strip() for l in soup.get_text("\n").split("\n")]
    return [l for l in lines if l]


def row_texts(html: str) -> list[str]:
    """Each table row (or row-like block) as one line of text."""
    soup = BeautifulSoup(html, "html.parser")
    rows = []
    for tr in soup.find_all("tr"):
        cells = [re.sub(r"\s+", " ", c.get_text(" ")).strip() for c in tr.find_all(["td", "th"])]
        cells = [c for c in cells if c]
        if cells:
            rows.append(" | ".join(cells))
    return rows


def term_to_months(s: str) -> int | None:
    m = re.search(r"(\d+)\s*(month|year)", s, re.I)
    if not m:
        return None
    n = int(m.group(1))
    return n * 12 if m.group(2).lower().startswith("year") else n


def save_debug(name: str, content) -> None:
    DEBUG.mkdir(exist_ok=True)
    p = DEBUG / f"{name}.txt"
    if isinstance(content, (list, dict)):
        content = json.dumps(content, indent=1, ensure_ascii=False)
    p.write_text(content, encoding="utf-8")


# ---------------------------------------------------------------- parsers
# Each parser returns {key: rate} for one page. Keys are matched to accounts below.

GATEHOUSE_URL = "https://www.gatehousebank.com/personal/savings"


def parse_gatehouse() -> dict[str, float]:
    html = fetch(GATEHOUSE_URL)
    save_debug("gatehouse-page", "\n".join(text_lines(html))[:20000])
    found: dict[str, float] = {}
    candidates = row_texts(html) + text_lines(html)
    # Also try joining consecutive short lines, in case cells render on separate lines.
    lines = text_lines(html)
    for i in range(len(lines) - 1):
        candidates.append(lines[i] + " " + lines[i + 1])
    for line in candidates:
        m = re.match(r"^(.+?)\s*\|?\s+(\d+\.\d{1,2})\s*%", line)
        if m:
            label = m.group(1).replace("|", " ").strip()
            label = re.sub(r"\s+", " ", label)
            label = re.sub(r"^Account Name\s+", "", label, flags=re.I)
            label = re.sub(r"\s*AER\*?$", "", label, flags=re.I)
            if len(label) < 80 and label not in found:
                found[label] = float(m.group(2))
    save_debug("gatehouse", found)
    return found


def parse_alrayan(url: str) -> dict[str, float]:
    html = fetch(url)
    found: dict[str, float] = {}
    for line in row_texts(html) + text_lines(html):
        m = re.match(r"^(.+?)\s*\|?\s*£[\d,]+\s*\|?\s*(\d+\.\d{1,2})\s*%", line)
        if m:
            label = m.group(1).replace("|", " ").strip()
            if label not in found:
                found[label] = float(m.group(2))
    save_debug("alrayan-" + url.rstrip("/").split("/")[-1], found)
    return found


def parse_blme_premier(url: str) -> dict[str, float]:
    """Table rows: term | gross | AER. Returns {months: AER}."""
    html = fetch(url)
    found: dict[str, float] = {}
    for line in row_texts(html):
        cells = [c.strip() for c in line.split("|")]
        if len(cells) < 2:
            continue
        months = term_to_months(cells[0])
        pcts = [float(x) for c in cells[1:] for x in re.findall(r"(\d+\.\d{1,2})\s*%", c)]
        if months and pcts and str(months) not in found:
            found[str(months)] = pcts[-1]  # last % in the row is the AER column
    save_debug("blme-premier", found)
    return found


def parse_blme_notice(url: str) -> dict[str, float]:
    html = fetch(url)
    txt = " ".join(text_lines(html))
    m = re.search(r"(\d+\.\d{1,2})\s*%\s*Gross\s*AER", txt, re.I)
    found = {"aer": float(m.group(1))} if m else {}
    save_debug("blme-notice", found)
    return found


HABIB_URL = "https://www.habibbank.com/gb/our-services/edeposits/hbz-sirat-edeposit/"


def parse_habib() -> dict[str, float]:
    html = fetch(HABIB_URL)
    txt = "\n".join(text_lines(html))
    found: dict[str, float] = {}
    for m in re.finditer(r"(\d+)\s*(Months?|Years?)\s*\n\s*(\d+\.\d{1,2})\s*%\s*EPR", txt, re.I):
        months = term_to_months(m.group(1) + " " + m.group(2))
        if months and str(months) not in found:
            found[str(months)] = float(m.group(3))
    save_debug("habib", found)
    return found


def parse_raisin(bank_slug: str, any_product: str) -> dict[str, dict]:
    """Every offer Raisin lists for one bank, keyed by product id."""
    url = f"https://www.raisin.com/en-gb/bank/{bank_slug}/{any_product}/"
    html = fetch(url)
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
    if not m:
        raise RuntimeError(f"Raisin page layout changed for {bank_slug}")
    data = json.loads(m.group(1))
    offers = data["props"]["pageProps"]["bankPage"]["bank_offers"]
    if isinstance(offers, dict):
        offers = list(offers.values())
    found = {}
    for o in offers:
        pid = str(o.get("id") or o.get("product_id") or "").upper()
        rate = (o.get("interest_rates") or {}).get("interest_rate_effective")
        if not pid or rate is None:
            continue
        rate = float(rate)
        if rate < 0.5:  # given as a fraction, e.g. 0.0485
            rate = round(rate * 100, 2)
        found[pid] = {
            "rate": rate,
            "name": (o.get("display") or {}).get("product_name"),
            "type": o.get("product_type"),
            "months": (o.get("term_normalized") or {}).get("months"),
        }
    save_debug("raisin-" + bank_slug, found)
    return found


PROSPER_LIST = "https://www.prosper.co.uk/savings"
PROSPER_BANKS = ("alrayan-bank", "blme", "qib", "gatehouse", "kuwait-finance", "habib")  # Islamic banks to watch for
_RATE_RX = re.compile(r"(\d+(?:\.\d+)?)\s*%\s*Gross\s*/\s*(\d+(?:\.\d+)?)\s*%\s*AER", re.I)


def parse_prosper(url: str) -> float | None:
    """AER from a Prosper product page, read from the line after 'What is the interest rate?'.

    Anchored to that label because boosted products also mention the boost as 'x% Gross / x% AER'.
    """
    html = fetch(url)
    lines = text_lines(html)
    name = url.rstrip("/").split("/")[-1]
    for i, l in enumerate(lines):
        if re.search(r"what is the (interest|profit) rate", l, re.I):
            for nxt in lines[i + 1:i + 4]:
                m = _RATE_RX.search(nxt)
                if m:
                    save_debug("prosper-" + name, {"aer": float(m.group(2)), "line": nxt})
                    return float(m.group(2))
    save_debug("prosper-" + name, "\n".join(lines)[:8000])
    return None


def prosper_listed() -> set[str]:
    """Product page slugs from Islamic banks on Prosper's listing (all pages)."""
    slugs: set[str] = set()
    for page in range(1, 40):
        html = fetch(PROSPER_LIST + (f"?069bf1c6_page={page}" if page > 1 else ""))
        for s in re.findall(r'href="(?:https://www\.prosper\.co\.uk)?/savings/([a-z0-9-]+)"', html):
            if s.startswith(PROSPER_BANKS):
                slugs.add(s)
        if f"069bf1c6_page={page + 1}" not in html:
            break
    save_debug("prosper-listing", sorted(slugs))
    return slugs


# ---------------------------------------------------------------- matching

def match_label(found: dict[str, float], pattern: str) -> float | None:
    rx = re.compile(pattern, re.I)
    hits = {k: v for k, v in found.items() if rx.search(k)}
    if not hits:
        return None
    # The shortest matching label is the cleanest (longer ones are usually two lines joined).
    return hits[min(hits, key=len)]


def read_rate(acc: dict, raisin_pages: dict) -> float | None:
    src = acc["source"]
    kind = src["kind"]
    if kind == "gatehouse":
        return match_label(parse_gatehouse(), src["match"])
    if kind == "alrayan":
        return match_label(parse_alrayan(src["page"]), src["match"])
    if kind == "blme_premier":
        return parse_blme_premier(src["page"]).get(str(acc["term_months"]))
    if kind == "blme_notice":
        return parse_blme_notice(src["page"]).get("aer")
    if kind == "habib_sirat":
        return parse_habib().get(str(acc["term_months"]))
    if kind == "raisin":
        offers = raisin_pages.setdefault(src["bank_slug"], parse_raisin(src["bank_slug"], src["product"]))
        o = offers.get(src["product"].upper())
        return o["rate"] if o else None
    if kind == "prosper":
        return parse_prosper(src["page"])
    raise RuntimeError(f"unknown source kind {kind}")


# ---------------------------------------------------------------- main

RAISIN_AFFILIATE = "https://raisin-uk.pxf.io/c/8107925/941068/12683"  # Nisba's Raisin UK link on impact.com (live 17 Nov 2026)


def raisin_affiliate_link(link: str) -> str:
    """Turn any Raisin account link into Nisba's tracked deep link to the same account page.
    Deep links only work with the raisin.com/en-gb domain, not raisin.co.uk."""
    if link.startswith(RAISIN_AFFILIATE):
        return link
    m = re.search(r"/bank/([^/?#]+)/([^/?#]+)", link)
    if not m:
        return link
    target = f"https://www.raisin.com/en-gb/bank/{m[1]}/{m[2]}/"
    return RAISIN_AFFILIATE + "?u=" + urllib.parse.quote(target, safe="")

def main() -> int:
    # REBUILD_ONLY=1 (set by the workflow when accounts.json is pushed, e.g. by the morning Raisin check):
    # rebuild rates.json from accounts.json and keep the bank rates read at 06:00, without visiting the banks again.
    rebuild_only = os.environ.get("REBUILD_ONLY") == "1"
    cfg = json.loads(CONFIG.read_text())
    prev = {}
    if OUT.exists():
        try:
            prev = {a["id"]: a for a in json.loads(OUT.read_text())["accounts"]}
        except Exception:  # noqa: BLE001
            prev = {}

    now = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
    today = now.date().isoformat()
    problems: list[str] = []
    notes: list[str] = []
    raisin_pages: dict[str, dict] = {}
    out_accounts = []
    current = {a["id"]: prev.get(a["id"], {}).get("rate", a["rate"]) for a in cfg["accounts"]}

    for acc in cfg["accounts"]:
        old = prev.get(acc["id"], {})
        last_good = old.get("rate", acc["rate"])
        rec = {k: v for k, v in acc.items() if k != "source"}
        if acc["platform"] == "Raisin":
            rec["link"] = raisin_affiliate_link(acc["link"])
        rec["rate"] = last_good
        rec["last_verified"] = old.get("last_verified")
        rec["rate_changed"] = old.get("rate_changed")
        rec["stale"] = False
        rec["stale_since"] = None
        error = None
        if acc["source"]["kind"] == "manual":
            rec["rate"] = acc["rate"]
            rec["last_verified"] = acc["source"]["checked"] + "T00:00:00+00:00"
            rec["checked_by_hand"] = True
            age = (now.date() - dt.date.fromisoformat(acc["source"]["checked"])).days
            if age > MANUAL_MAX_AGE:
                rec["stale"] = True
                rec["stale_since"] = acc["source"]["checked"]
                problems.append(f"- **{cfg['banks'][acc['bank']]['name']} ({acc['platform']}) {acc['name']}** `{acc['id']}`: checked by hand {age} days ago. Check {acc['link']} and update `rate` and `checked` in accounts.json")
            out_accounts.append(rec)
            continue
        if rebuild_only and old:
            for k in ("rate", "last_verified", "rate_changed", "stale", "stale_since", "previous_rate"):
                if k in old:
                    rec[k] = old[k]
            # anything stale here was already reported by the morning check, so it is not reported again
            out_accounts.append(rec)
            continue
        try:
            rate = read_rate(acc, raisin_pages)
            if rate is None:
                error = "not found on the page (may have been withdrawn or renamed)"
            elif not (MIN_RATE <= rate <= MAX_RATE):
                error = f"read {rate}% which looks wrong"
            elif abs(rate - last_good) > MAX_JUMP and not in_line(acc, rate, cfg["accounts"], current):
                error = f"read {rate}%, a jump of more than {MAX_JUMP} points from {last_good}% and out of line with similar accounts; kept the old figure until checked"
        except Exception as e:  # noqa: BLE001
            error = f"error: {e}"
            rate = None

        if error:
            rec["stale"] = True
            rec["stale_since"] = old.get("stale_since") or today
            problems.append(f"- **{cfg['banks'][acc['bank']]['name']} ({acc['platform']}) {acc['name']}** `{acc['id']}`: {error}")
        else:
            if rate != last_good:
                notes.append(f"- {cfg['banks'][acc['bank']]['name']} ({acc['platform']}) {acc['name']}: {last_good}% to {rate}%")
                rec["previous_rate"] = last_good
                rec["rate_changed"] = today
            rec["rate"] = rate
            current[acc["id"]] = rate
            rec["last_verified"] = now.isoformat()
        out_accounts.append(rec)

    new_found: dict[str, str] = {}
    # New products on Raisin that we do not list yet.
    known = {a["source"].get("product", "").upper() for a in cfg["accounts"]}
    for slug, offers in raisin_pages.items():
        for pid, o in offers.items():
            if pid not in known:
                new_found[f"raisin:{pid}"] = f"- New on Raisin ({slug}): `{pid}` {o.get('name')} at {o['rate']}%"
                notes.append(f"- New on Raisin ({slug}): `{pid}` {o.get('name')} at {o['rate']}% (not on the site yet; add it to accounts.json if it is Islamic)")

    # New Islamic-bank products on Prosper that we do not list yet (full check only).
    if not rebuild_only and any(a["source"]["kind"] == "prosper" for a in cfg["accounts"]):
        try:
            known_p = {a["source"]["page"].rstrip("/").split("/")[-1] for a in cfg["accounts"] if a["source"]["kind"] == "prosper"}
            for s in sorted(prosper_listed() - known_p):
                new_found[f"prosper:{s}"] = f"- New on Prosper: https://www.prosper.co.uk/savings/{s}"
                notes.append(f"- New on Prosper: https://www.prosper.co.uk/savings/{s} (not on the site yet; add it to accounts.json)")
        except Exception as e:  # noqa: BLE001
            notes.append(f"- Could not read the Prosper listing to look for new products: {e}")
            new_found = None  # keep the record of what we have already alerted on

    banks = {k: {"name": v["name"], "logo": v["logo"]} for k, v in cfg["banks"].items()}
    payload = {
        "checked_at": now.isoformat(),
        "account_count": len(out_accounts),
        "stale_count": sum(a["stale"] for a in out_accounts),
        "banks": banks,
        "accounts": out_accounts,
    }
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(payload, indent=1, ensure_ascii=False) + "\n")

    fetch_logos(cfg)

    report = [f"Rate check {today}: {len(out_accounts)} accounts, {payload['stale_count']} could not be confirmed.\n"]
    if problems:
        report += ["## Needs a look\nThe site is still showing the last confirmed figure for these, marked as not confirmed today.\n", *problems, ""]
    if notes:
        report += ["## Changes and new products\n", *notes, ""]
    REPORT.write_text("\n".join(report))
    if not rebuild_only:
        alert_new(new_found, today)
    print("\n".join(report))
    return 1 if problems else 0


def alert_new(new_found: dict[str, str] | None, today: str) -> None:
    """Write new.md for accounts we have not alerted on before. The workflow turns it into an email."""
    if new_found is None:
        return
    try:
        seen = set(json.loads(NEW_SEEN.read_text()))
    except Exception:  # noqa: BLE001
        seen = set()
    fresh = [line for key, line in sorted(new_found.items()) if key not in seen]
    NEW_REPORT.unlink(missing_ok=True)
    if fresh:
        NEW_REPORT.write_text("\n".join([
            f"The rate check on {today} found accounts from the Islamic banks that are not on nisba.co.uk/savings-accounts yet.\n",
            *fresh, "",
            "Check each one is Islamic, then add it to accounts.json. If it is the same account as one already listed "
            "(direct, Raisin or Prosper), give it that account's `product` key so the site groups them.",
        ]))
    # Remember what is new right now. Once an account is added it drops out; if it is withdrawn and comes back, it alerts again.
    DEBUG.mkdir(exist_ok=True)
    NEW_SEEN.write_text(json.dumps(sorted(new_found), indent=1) + "\n")


def fetch_logos(cfg: dict) -> None:
    for b in cfg["banks"].values():
        if b["logo"].startswith("http"):
            continue  # hosted elsewhere (e.g. Kajabi media library)
        dest = ROOT / "docs" / b["logo"]
        if dest.exists() or not b.get("logo_src"):
            continue
        try:
            r = session.get(b["logo_src"], timeout=30)
            r.raise_for_status()
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(r.content)
        except Exception as e:  # noqa: BLE001
            print(f"logo download failed for {b['name']}: {e}")


if __name__ == "__main__":
    sys.exit(main())
