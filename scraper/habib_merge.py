"""Merge Habib Bank Zurich HBZ Sirat eDeposit rates (read in a browser with scraper/habib_fetch.js)
into accounts.json. The bank's site refuses automated requests (403), so since 2 Jan 2027 these
accounts are hand-checked (source.kind "manual") and read each morning like the Raisin ones.

Input (a text file, or stdin): the one line habib_fetch.js returns:
    habib#<months>|<rate>|<min>|<max>;<months>|...

Rules:
- every Habib account in accounts.json must be on the page, otherwise nothing is changed (PROBLEM)
- rate within MAX_JUMP points of the current one: update rate and source.checked to today
- rate moved by more than MAX_JUMP: keep the old rate and report HELD
- a term on the page that is not in accounts.json is reported as NEW (not added)
- a different minimum or maximum deposit is reported, not changed

Usage: python scraper/habib_merge.py line.txt
Prints one line per change and a summary. Exit 0 = fine, 1 = something needs a look.
"""
from __future__ import annotations

import datetime as dt
import json
import sys
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "accounts.json"
MAX_JUMP = 1.5


def main() -> int:
    raw = Path(sys.argv[1]).read_text() if len(sys.argv) > 1 else sys.stdin.read()
    line = next((l.strip() for l in raw.splitlines() if l.strip().startswith("habib#")), "")
    if not line or line.startswith("habib#ERR"):
        print(f"PROBLEM Habib Bank: page could not be read ({line[6:] or 'no line'}); nothing changed")
        return 1
    page: dict[int, dict] = {}
    for part in line[6:].split(";"):
        f = part.split("|")
        try:
            page[int(f[0])] = {"rate": float(f[1]),
                               "min": int(f[2]) if len(f) > 2 and f[2] else None,
                               "max": int(f[3]) if len(f) > 3 and f[3] else None}
        except (ValueError, IndexError):
            print(f"PROBLEM Habib Bank: could not read '{part}'; nothing changed")
            return 1

    cfg = json.loads(CONFIG.read_text())
    accounts = [a for a in cfg["accounts"] if a["bank"] == "habib" and a["platform"] == "Direct"]
    missing = [a["name"] for a in accounts if a["term_months"] not in page]
    if missing:
        print(f"PROBLEM Habib Bank: not on the page: {', '.join(missing)}; nothing changed")
        return 1

    today = dt.datetime.now(ZoneInfo("Europe/London")).date().isoformat()
    status = 0
    changed = unchanged = 0
    for a in accounts:
        p = page[a["term_months"]]
        if abs(p["rate"] - a["rate"]) > MAX_JUMP:
            print(f"HELD {a['name']}: page shows {p['rate']}%, we have {a['rate']}% (a jump of more than {MAX_JUMP} points); kept the old figure")
            status = 1
            continue
        if p["rate"] != a["rate"]:
            print(f"CHANGED {a['name']}: {a['rate']}% to {p['rate']}%")
            a["rate"] = p["rate"]
            changed += 1
        else:
            unchanged += 1
        a["source"] = {"kind": "manual", "checked": today}
        for k in ("min", "max"):
            if p[k] is not None and p[k] != a.get(k):
                print(f"PROBLEM {a['name']}: {k}imum deposit on the page is £{p[k]:,}, we have £{a.get(k):,}; not changed")
                status = 1
    have = {a["term_months"] for a in accounts}
    for months in sorted(set(page) - have):
        print(f"NEW Habib Bank: a {months} month HBZ Sirat eDeposit at {page[months]['rate']}% is on the page but not on the site; not added")
        status = 1

    CONFIG.write_text(json.dumps(cfg, indent=1, ensure_ascii=False) + "\n")
    print(f"Habib Bank: {len(accounts)} accounts, {changed} changed, {unchanged} unchanged, checked {today}")
    return status


if __name__ == "__main__":
    sys.exit(main())
