"""Merge Raisin offers (read in a browser with scraper/raisin_fetch.js) into accounts.json.

Input (a text file, or stdin): one line per bank page, as raisin_fetch.js returns it:
    <slug>#PID|rate|type|months|noticeDays|min|max|name;PID|...

Rules (the same ones the daily check has always used):
- rate within MAX_JUMP points of the current one: update rate and source.checked to today
- rate moved by more than MAX_JUMP: accept it if it is in line with similar accounts
  (same bank and type, see in_line), otherwise keep the old rate and report HELD
- product no longer listed on a page that was read: remove the account, report WITHDRAWN
- new product on one of these (Islamic) banks: add it, report ADDED
A bank whose line is missing or starts with ERR is left untouched and reported.

Usage: python scraper/raisin_merge.py lines.txt
Prints one line per change and a summary. Exit 0 = fine, 1 = something needs a look.
"""
from __future__ import annotations

import datetime as dt
import json
import re
import sys
import urllib.parse
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "accounts.json"
MAX_JUMP = 1.5
OUT_OF_LINE = 0.75  # points outside the range of similar accounts before a big move is held
SLUG_TO_BANK = {"qib": "qib", "al-rayan-bank": "al-rayan", "kuwait-finance-house-plc": "kfh"}
RAISIN_AFFILIATE = "https://raisin-uk.pxf.io/c/8107925/941068/12683"


def in_line(acc: dict, rate: float, accounts: list[dict]) -> bool:
    """True if rate sits within the range of similar accounts (same type and ISA flag), plus a margin.
    Same bank first; if it has fewer than two, the same type across all banks."""
    def peers(same_bank: bool) -> list[float]:
        return [a["rate"] for a in accounts
                if a["id"] != acc["id"] and a["type"] == acc["type"] and bool(a.get("isa")) == bool(acc.get("isa"))
                and (not same_bank or a["bank"] == acc["bank"])]
    p = peers(True)
    if len(p) < 2:
        p = peers(False)
    return bool(p) and min(p) - OUT_OF_LINE <= rate <= max(p) + OUT_OF_LINE


def to_num(s: str):
    try:
        return float(s)
    except (TypeError, ValueError):
        return None


def parse(text: str) -> tuple[dict[str, dict[str, dict]], list[str]]:
    banks, problems = {}, []
    for line in text.splitlines():
        line = line.strip().strip('"')
        if "#" not in line:
            continue
        slug, body = line.split("#", 1)
        slug = slug.strip()
        if slug not in SLUG_TO_BANK:
            problems.append(f"PROBLEM: unknown Raisin page '{slug}'")
            continue
        if body.startswith("ERR"):
            problems.append(f"PROBLEM: {slug}: {body}")
            continue
        offers = {}
        for item in filter(None, body.split(";")):
            f = item.split("|")
            if len(f) < 8 or not f[0]:
                problems.append(f"PROBLEM: {slug}: could not read '{item[:60]}'")
                continue
            rate = to_num(f[1])
            if rate is None:
                problems.append(f"PROBLEM: {slug} {f[0]}: no rate")
                continue
            if rate < 0.5:  # given as a fraction
                rate *= 100
            offers[f[0].upper()] = {
                "rate": round(rate, 2), "type": f[2].upper(), "months": to_num(f[3]),
                "notice": to_num(f[4]), "min": to_num(f[5]), "max": to_num(f[6]), "name": f[7].strip(),
            }
        if offers:
            banks[slug] = offers
        else:
            problems.append(f"PROBLEM: {slug}: no offers read, left as it was")
    return banks, problems


def new_account(slug: str, pid: str, o: dict, today: str) -> dict:
    bank = SLUG_TO_BANK[slug]
    t = o["type"]
    acc = {"id": f"rz-{pid}", "bank": bank, "platform": "Raisin"}
    if t == "NOTICE":
        m = re.search(r"(\d+)\s*day", o["name"], re.I)
        nd = int(m.group(1)) if m else int(o["notice"] or 0)
        acc.update(name=f"{nd} Day Notice Account", type="notice", term_months=round(nd / 30), notice_days=nd)
    elif t == "OVERNIGHT":
        acc.update(name="Easy Access Account", type="easy", term_months=0)
    else:
        months = int(o["months"] or 0)
        acc.update(name=f"{months} Month Fixed Term Deposit", type="fixed", term_months=months)
    target = f"https://www.raisin.com/en-gb/bank/{slug}/{pid}/"
    acc.update(
        isa=False,
        min=int(o["min"]) if o["min"] else 1000,
        max=int(o["max"]) if o["max"] else 120000,
        rate=o["rate"],
        link=RAISIN_AFFILIATE + "?u=" + urllib.parse.quote(target, safe=""),
        source={"kind": "manual", "checked": today, "product": pid},
    )
    return acc


def main() -> int:
    text = Path(sys.argv[1]).read_text() if len(sys.argv) > 1 else sys.stdin.read()
    banks, out = parse(text)
    today = dt.datetime.now(ZoneInfo("Europe/London")).date().isoformat()
    cfg = json.loads(CONFIG.read_text())
    accounts = cfg["accounts"]
    slug_of = {v: k for k, v in SLUG_TO_BANK.items()}
    needs_look = bool(out)
    unchanged = 0

    # Safety: if a page lists fewer than half the accounts we hold for that bank, the page probably
    # did not load properly, so leave that bank alone rather than removing its accounts.
    for slug, offers in list(banks.items()):
        held = [a for a in accounts if a["source"]["kind"] == "manual" and a["bank"] == SLUG_TO_BANK[slug]]
        gone = [a for a in held if a["source"]["product"].upper() not in offers]
        if held and len(gone) > len(held) / 2:
            out.append(f"PROBLEM: {slug}: {len(gone)} of {len(held)} accounts missing from the page; left that bank unchanged, please check")
            del banks[slug]

    keep = []
    for acc in accounts:
        src = acc["source"]
        if src["kind"] != "manual" or acc.get("platform") != "Raisin":
            keep.append(acc)
            continue
        slug = slug_of.get(acc["bank"])
        offers = banks.get(slug)
        if offers is None:  # that page was not read: leave the account alone
            keep.append(acc)
            continue
        o = offers.get(src["product"].upper())
        if o is None:
            out.append(f"WITHDRAWN: {acc['id']} {acc['name']} ({slug}) no longer listed on Raisin; removed")
            continue
        if abs(o["rate"] - acc["rate"]) > MAX_JUMP and not in_line(acc, o["rate"], accounts):
            out.append(f"HELD: {acc['id']} {acc['name']} ({slug}) Raisin shows {o['rate']}%, more than {MAX_JUMP} points from {acc['rate']}% and out of line with similar accounts; kept the old rate")
            needs_look = True
        else:
            if o["rate"] != acc["rate"]:
                out.append(f"CHANGED: {acc['id']} {acc['name']} ({slug}) {acc['rate']}% to {o['rate']}%")
                acc["rate"] = o["rate"]
            else:
                unchanged += 1
            src["checked"] = today
        keep.append(acc)

    known = {a["source"].get("product", "").upper() for a in keep}
    for slug, offers in banks.items():
        for pid, o in offers.items():
            if pid in known:
                continue
            acc = new_account(slug, pid, o, today)
            # put it after the last Raisin account of the same bank
            idx = max((i for i, a in enumerate(keep) if a["bank"] == acc["bank"] and a.get("platform") == "Raisin"), default=len(keep) - 1)
            keep.insert(idx + 1, acc)
            out.append(f"ADDED: {acc['id']} {acc['name']} ({slug}) at {acc['rate']}%")

    cfg["accounts"] = keep
    CONFIG.write_text(json.dumps(cfg, indent=1, ensure_ascii=False) + "\n")
    for line in out:
        print(line)
    read = ", ".join(sorted(banks)) or "none"
    print(f"Raisin pages read: {read}. Unchanged: {unchanged}. Changes: {sum(1 for l in out if not l.startswith('PROBLEM'))}.")
    missing = sorted(set(SLUG_TO_BANK) - set(banks))
    if missing:
        print("PROBLEM: no data for", ", ".join(missing))
        needs_look = True
    return 1 if needs_look else 0


if __name__ == "__main__":
    sys.exit(main())
