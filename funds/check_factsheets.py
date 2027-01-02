"""Monthly check of the factsheet links in funds/funds.json.

Opens every distinct factsheet URL in a real (headless Chromium) browser and
judges whether it still serves what it should:

* a factsheet PDF: the fund name must appear and the "as at" date must be no
  more than MAX_MONTHS_OLD months old;
* a provider page (Invesco, WisdomTree, Wahed, BNP Paribas, Oasis Crescent,
  Mayar, Franklin fund pages): a page about that fund. A JavaScript-only shell
  with no readable text is accepted for URLs listed in JS_SHELL_OK.

Writes funds/factsheet-check.json (machine readable) and
funds/factsheet-report.md (for the GitHub issue and for Ahmad).

Exit codes: 0 all fine, 2 problems found, 1 the check itself failed.

Run locally:  pip install playwright pypdf && python -m playwright install chromium
              python funds/check_factsheets.py
Offline test of the parsing only:  python funds/check_factsheets.py --selftest
"""

from __future__ import annotations

import argparse
import datetime as dt
import io
import json
import re
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FUNDS_JSON = ROOT / "funds" / "funds.json"
OUT_JSON = ROOT / "funds" / "factsheet-check.json"
OUT_MD = ROOT / "funds" / "factsheet-report.md"

MAX_MONTHS_OLD = 3          # a PDF dated more than this many months ago is a problem
NAME_MATCH_MIN = 0.6        # share of the fund name's key words that must appear
NAV_TIMEOUT_MS = 60_000
RETRY_WAIT_S = 8

# Pages that render only in a browser with full JavaScript; an empty shell is fine.
JS_SHELL_OK = ("franklintempleton.lu/our-funds/", "franklintempleton.co.uk/our-funds/")

USER_AGENT = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
              "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

MONTHS = {m: i + 1 for i, m in enumerate(
    ["january", "february", "march", "april", "may", "june", "july", "august",
     "september", "october", "november", "december"])}
MONTHS.update({m[:3]: i for m, i in list(MONTHS.items())})
MONTHS["sept"] = 9
MONTH_RE = r"(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*"

# Words that carry no identity (share class, wrapper, filler).
STOP = {"ucits", "etf", "etc", "etp", "fund", "funds", "the", "of", "and", "a", "plc",
        "icav", "ii", "usd", "gbp", "eur", "acc", "dis", "inc", "hedged", "accumulating",
        "distributing", "traded", "line", "class", "share", "shares", "series", "index",
        "ogm", "we3", "m", "h1", "bb", "bb3", "qdis", "mdis", "w", "z", "b"}


# --------------------------------------------------------------------------- helpers

def norm(text: str) -> str:
    text = text.lower().replace("&", " and ")
    text = text.replace("international", "global")      # funds.json says International where
    text = text.replace("s&p", "sp").replace("s and p", "sp")  # providers say Global
    text = re.sub(r"[^a-z0-9]+", " ", text)
    return " " + re.sub(r"\s+", " ", text).strip() + " "


def key_words(name: str) -> list[str]:
    name = re.sub(r"\([^)]*\)", " ", name)           # drop "(GBP hedged)" and the like
    words = [w for w in norm(name).split() if w not in STOP and len(w) >= 2]
    out: list[str] = []
    for w in words:
        if w not in out:
            out.append(w)
    return out


def name_match(names: list[str], text: str) -> tuple[float, str]:
    """Best match ratio over the names a URL is expected to serve."""
    hay = norm(text)
    best, best_name = 0.0, names[0] if names else ""
    for n in names:
        kws = key_words(n)
        if not kws:
            continue
        hit = sum(1 for w in kws if f" {w} " in hay)
        ratio = hit / len(kws)
        if ratio > best:
            best, best_name = ratio, n
    return best, best_name


def _mk(y: int, m: int, d: int | None) -> dt.date | None:
    try:
        return dt.date(y, m, d or 1)
    except ValueError:
        return None


def parse_dates(snippet: str) -> list[dt.date]:
    """All recognisable dates in a short piece of text."""
    s = snippet.lower()
    found: list[dt.date] = []
    # 30 November 2026 / 30 Nov 2026 / 30-Nov-2026 / 30th November, 2026
    for m in re.finditer(rf"\b(\d{{1,2}})(?:st|nd|rd|th)?[\s\-/.,]+({MONTH_RE})[\s\-/.,]+(\d{{4}})\b", s):
        d = _mk(int(m.group(3)), MONTHS.get(m.group(2)[:3], 0), int(m.group(1)))
        if d:
            found.append(d)
    # November 30, 2026 / Nov 30 2026
    for m in re.finditer(rf"\b({MONTH_RE})[\s\-]+(\d{{1,2}})(?:st|nd|rd|th)?,?\s+(\d{{4}})\b", s):
        d = _mk(int(m.group(3)), MONTHS.get(m.group(1)[:3], 0), int(m.group(2)))
        if d:
            found.append(d)
    # 30/11/2026 or 30.11.2026 (day first, UK)
    for m in re.finditer(r"\b(\d{1,2})[/.](\d{1,2})[/.](\d{4})\b", s):
        d = _mk(int(m.group(3)), int(m.group(2)), int(m.group(1)))
        if d:
            found.append(d)
    # 2026-11-30
    for m in re.finditer(r"\b(\d{4})-(\d{2})-(\d{2})\b", s):
        d = _mk(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        if d:
            found.append(d)
    # November 2026 (month only)
    for m in re.finditer(rf"\b({MONTH_RE})\s+(\d{{4}})\b", s):
        d = _mk(int(m.group(2)), MONTHS.get(m.group(1)[:3], 0), None)
        if d:
            found.append(d)
    return found


AS_AT_RE = re.compile(
    r"(?:data\s+|figures?\s+|performance\s+|fact\s*sheet\s+|factsheet\s+|holdings\s+|"
    r"monthly\s+report\s+|report\s+|nav\s+|prices?\s+|valuation\s+)?"
    r"(?:as\s+(?:at|of)|at)\s*(?:date|the)?\s*[:\-]?\s*", re.I)


def find_as_at(text: str, today: dt.date) -> tuple[dt.date | None, str]:
    """The factsheet's data date: the latest date that follows an "as at" / "as of"."""
    cands: list[dt.date] = []
    for m in AS_AT_RE.finditer(text):
        if not re.search(r"as\s+(?:at|of)", m.group(0), re.I):
            continue
        window = text[m.end(): m.end() + 40]
        for d in parse_dates(window):
            if d <= today + dt.timedelta(days=31):
                cands.append(d)
    if cands:
        return max(cands), "as at"
    # Fall back to the latest plausible date in the first part of the document.
    head = text[:3000]
    plaus = [d for d in parse_dates(head) if dt.date(today.year - 2, 1, 1) <= d <= today + dt.timedelta(days=31)]
    if plaus:
        return max(plaus), "latest date near the top (no 'as at' found)"
    return None, "no date found"


def months_between(d: dt.date, today: dt.date) -> int:
    return (today.year - d.year) * 12 + (today.month - d.month)


def pdf_text(data: bytes) -> str:
    from pypdf import PdfReader
    reader = PdfReader(io.BytesIO(data))
    parts = []
    for page in reader.pages[:4]:
        try:
            parts.append(page.extract_text() or "")
        except Exception as e:  # noqa: BLE001
            parts.append(f"[page text failed: {e}]")
    return "\n".join(parts)


def is_homepage(url: str) -> bool:
    path = re.sub(r"^https?://[^/]+", "", url).split("?")[0].strip("/")
    return path in ("", "en", "en-gb", "gb", "uk", "uk/en", "gb/en", "en-gb/intermediary", "en-gb/individual")


# --------------------------------------------------------------------------- the check

def fetch_once(context, url: str, today: dt.date) -> dict:
    """One attempt. Returns a dict describing what the URL served."""
    r: dict = {"status": None, "final_url": None, "kind": None, "text_len": 0}
    data = None
    page = None
    try:
        resp = context.request.get(url, max_redirects=10, timeout=NAV_TIMEOUT_MS)
        r["status"] = resp.status
        r["final_url"] = resp.url
        ctype = (resp.headers.get("content-type") or "").lower()
        body = resp.body()
        if "pdf" in ctype or body[:5] == b"%PDF-":
            data = body
    except Exception as e:  # noqa: BLE001
        r["request_error"] = str(e)[:200]

    if data is None:
        # Render in the browser: gets JavaScript pages, and PDFs that the plain request could not.
        page = context.new_page()
        try:
            try:
                nav = page.goto(url, wait_until="domcontentloaded", timeout=NAV_TIMEOUT_MS)
                if nav is not None:
                    r["status"] = nav.status
                    r["final_url"] = page.url
                    if "pdf" in (nav.headers.get("content-type") or "").lower():
                        data = nav.body()
            except Exception as e:  # noqa: BLE001
                msg = str(e)
                if "Download is starting" in msg:
                    with page.expect_download(timeout=NAV_TIMEOUT_MS) as dl:
                        try:
                            page.goto(url, timeout=NAV_TIMEOUT_MS)
                        except Exception:  # noqa: BLE001
                            pass
                    path = dl.value.path()
                    data = Path(path).read_bytes()
                    r["status"] = r["status"] or 200
                    r["final_url"] = r["final_url"] or url
                else:
                    r["nav_error"] = msg[:200]
            if data is None and "nav_error" not in r:
                try:
                    page.wait_for_load_state("networkidle", timeout=20_000)
                except Exception:  # noqa: BLE001
                    pass
                time.sleep(2)
                r["title"] = page.title()
                text = page.evaluate("() => document.body ? document.body.innerText : ''") or ""
                r["kind"] = "page"
                r["text"] = text
                r["text_len"] = len(text)
        finally:
            page.close()

    if data is not None:
        r["kind"] = "pdf"
        r["bytes"] = len(data)
        try:
            r["text"] = pdf_text(data)
        except Exception as e:  # noqa: BLE001
            r["text"] = ""
            r["pdf_error"] = str(e)[:200]
        r["text_len"] = len(r["text"])
    return r


def judge(url: str, names: list[str], r: dict, today: dt.date) -> dict:
    """Turn one fetch result into a verdict."""
    out = {k: v for k, v in r.items() if k != "text"}
    problems: list[str] = []
    text = r.get("text", "") or ""
    status = r.get("status")
    if r.get("request_error") and r.get("nav_error"):
        problems.append(f"could not load: {r.get('nav_error')}")
    elif status is None:
        problems.append(f"could not load: {r.get('request_error') or r.get('nav_error') or 'no response'}")
    elif status >= 400:
        problems.append(f"HTTP {status}")
    final = r.get("final_url") or url
    if status and status < 400 and is_homepage(final) and not is_homepage(url):
        problems.append(f"redirects to the homepage ({final})")

    ratio, matched = name_match(names, text) if text else (0.0, names[0])
    out["name_match"] = round(ratio, 2)
    out["name_checked"] = matched

    if r.get("kind") == "pdf":
        d, how = find_as_at(text, today)
        out["as_at"] = d.isoformat() if d else None
        out["as_at_month"] = d.strftime("%b %Y") if d else None
        out["as_at_source"] = how
        if not text.strip():
            problems.append("PDF has no readable text")
        elif ratio < NAME_MATCH_MIN:
            problems.append(f"fund name not found in the PDF (matched {int(ratio * 100)}% of '{matched}')")
        if d is None:
            problems.append("no 'as at' date found in the PDF")
        else:
            age = months_between(d, today)
            out["months_old"] = age
            if age > MAX_MONTHS_OLD:
                problems.append(f"PDF data as at {d.strftime('%b %Y')} is {age} months old")
    elif r.get("kind") == "page" and not problems:
        shell_ok = any(s in url for s in JS_SHELL_OK)
        if len(text.strip()) < 200:
            if shell_ok:
                out["note"] = "JavaScript shell with no readable text; accepted for this provider"
            else:
                problems.append("page loaded but has no readable content")
        elif ratio < NAME_MATCH_MIN:
            problems.append(f"page is not about this fund (matched {int(ratio * 100)}% of '{matched}')")
    out["problems"] = problems
    out["ok"] = not problems
    return out


def run_check(today: dt.date) -> dict:
    from playwright.sync_api import sync_playwright

    data = json.loads(FUNDS_JSON.read_text(encoding="utf-8"))
    funds = data["funds"]
    by_url: dict[str, list[dict]] = {}
    no_factsheet = []
    for f in funds:
        u = (f.get("factsheet") or "").strip()
        if not u:
            no_factsheet.append({"ticker": f.get("ticker"), "name": f.get("name")})
            continue
        by_url.setdefault(u, []).append({"ticker": f.get("ticker"), "name": f.get("name")})

    results = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(user_agent=USER_AGENT, locale="en-GB",
                                      accept_downloads=True, viewport={"width": 1366, "height": 900})
        for i, (url, fl) in enumerate(by_url.items(), 1):
            names = [x["name"] for x in fl]
            print(f"[{i}/{len(by_url)}] {url}", flush=True)
            attempts = []
            verdict = None
            for attempt in (1, 2):
                try:
                    r = fetch_once(context, url, today)
                except Exception as e:  # noqa: BLE001
                    r = {"status": None, "request_error": f"crash: {e}"[:200], "nav_error": "crash"}
                verdict = judge(url, names, r, today)
                verdict["attempt"] = attempt
                attempts.append(verdict)
                if verdict["ok"]:
                    break
                if attempt == 1:
                    print(f"    problem: {verdict['problems']}; retrying", flush=True)
                    time.sleep(RETRY_WAIT_S)
            final = attempts[-1]
            entry = {"url": url, "funds": fl, **final, "attempts": len(attempts)}
            if len(attempts) == 2:
                entry["first_attempt_problems"] = attempts[0]["problems"]
            print(f"    {'ok' if final['ok'] else 'PROBLEM'} {final.get('kind')} "
                  f"status={final.get('status')} as_at={final.get('as_at_month')} "
                  f"name={final.get('name_match')}", flush=True)
            results.append(entry)
        browser.close()

    problems = [r for r in results if not r["ok"]]
    return {
        "checked_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        "funds": len(funds),
        "urls": len(by_url),
        "max_months_old": MAX_MONTHS_OLD,
        "no_factsheet": no_factsheet,
        "problem_count": len(problems),
        "results": results,
    }


def write_report(rep: dict) -> str:
    lines = [f"# Factsheet link check, {rep['checked_at'][:10]}", ""]
    lines.append(f"{rep['urls']} distinct links across {rep['funds']} funds in funds/funds.json.")
    pdf_months = sorted({r["as_at_month"] for r in rep["results"] if r.get("kind") == "pdf" and r.get("as_at_month")},
                        key=lambda s: dt.datetime.strptime(s, "%b %Y"))
    if pdf_months:
        lines.append(f"PDF factsheet months seen: {', '.join(pdf_months)}.")
    lines.append("")
    if rep["no_factsheet"]:
        lines.append("## Funds with no factsheet field")
        lines += [f"- {x['ticker']} | {x['name']}" for x in rep["no_factsheet"]]
        lines.append("")
    probs = [r for r in rep["results"] if not r["ok"]]
    if not probs and not rep["no_factsheet"]:
        lines.append(f"All {rep['urls']} factsheet links checked, all fine.")
    if probs:
        lines.append(f"## {len(probs)} link{'s' if len(probs) != 1 else ''} need a look")
        lines.append("")
        lines.append("ticker | name | URL | what is wrong")
        lines.append("--- | --- | --- | ---")
        for r in probs:
            for f in r["funds"]:
                lines.append(f"{f['ticker']} | {f['name']} | {r['url']} | {'; '.join(r['problems'])}")
        lines.append("")
        lines.append("Each failing link was tried twice. To change a link, edit `factsheet` in funds/funds.json.")
        lines.append("")
    lines.append("## Every link")
    lines.append("")
    lines.append("status | kind | as at | name match | URL")
    lines.append("--- | --- | --- | --- | ---")
    for r in rep["results"]:
        lines.append(f"{'ok' if r['ok'] else 'PROBLEM'} | {r.get('kind') or '-'} | {r.get('as_at_month') or '-'} | "
                     f"{int((r.get('name_match') or 0) * 100)}% | {r['url']}")
    lines.append("")
    return "\n".join(lines)


# --------------------------------------------------------------------------- self test

def selftest() -> int:
    today = dt.date(2027, 1, 1)
    fails = 0

    def check(cond, msg):
        nonlocal fails
        if not cond:
            fails += 1
            print("FAIL:", msg)

    d, how = find_as_at("HSBC MSCI World Islamic Screened UCITS ETF\nMonthly report 30 November 2026\nas at 30 Nov 2026 ...", today)
    check(d == dt.date(2026, 11, 30), f"hsbc date {d} {how}")
    d, _ = find_as_at("iShares Physical Gold ETC\nFact Sheet as of 30-Nov-2026\nInception 28/04/2011", today)
    check(d == dt.date(2026, 11, 30), f"ishares date {d}")
    d, _ = find_as_at("Performance as at 31/10/2026. Launch date 01/01/2010", today)
    check(d == dt.date(2026, 10, 31), f"uk date {d}")
    d, _ = find_as_at("Data as of October 31, 2026", today)
    check(d == dt.date(2026, 10, 31), f"us date {d}")
    d, _ = find_as_at("Factsheet | November 2026\nSome fund", today)
    check(d == dt.date(2026, 11, 1), f"month only fallback {d}")
    d, _ = find_as_at("nothing here", today)
    check(d is None, "no date")
    check(months_between(dt.date(2026, 9, 30), today) == 4, "months 4")
    check(months_between(dt.date(2026, 11, 30), today) == 2, "months 2")

    ratio, _ = name_match(["HSBC Islamic International Equity Index Fund"], "HSBC Islamic Global Equity Index Fund BD GBP")
    check(ratio >= 0.99, f"intl/global {ratio}")
    ratio, _ = name_match(["Saturna Al-Kawthar International Focused Equity UCITS ETF"],
                          "Saturna Al-Kawthar Global Focused Equity UCITS ETF (AMAL)")
    check(ratio >= 0.99, f"saturna {ratio}")
    ratio, _ = name_match(["HSBC International Funds ICAV - Shariah Multi Asset Fund"], "HSBC Shariah Multi Asset Fund factsheet")
    check(ratio >= NAME_MATCH_MIN, f"multi asset {ratio}")
    ratio, _ = name_match(["Wahed S&P 500 Shariah ETF USD Acc"], "Wahed S&P 500 Shariah ETF")
    check(ratio >= 0.99, f"sp500 {ratio}")
    ratio, _ = name_match(["iShares MSCI USA Islamic UCITS ETF"], "iShares MSCI World Islamic UCITS ETF")
    check(ratio < 0.99, f"different fund should not fully match {ratio}")
    ratio, _ = name_match(["Invesco Physical Silver ETC"], "Welcome to Invesco UK. Cookies. Sign in.")
    check(ratio < NAME_MATCH_MIN, f"homepage {ratio}")
    check(is_homepage("https://www.invesco.com/uk/en/") and not is_homepage("https://www.wahed.com/uk/djiw"), "homepage detect")

    r = judge("https://x/fs.pdf", ["iShares Physical Gold ETC"],
              {"status": 200, "final_url": "https://x/fs.pdf", "kind": "pdf",
               "text": "iShares Physical Gold ETC Fact Sheet as of 31-Aug-2026"}, today)
    check(not r["ok"] and "5 months old" in r["problems"][0], f"stale verdict {r['problems']}")
    r = judge("https://www.franklintempleton.lu/our-funds/x", ["Franklin Global Sukuk Ultra Short Duration Fund"],
              {"status": 200, "final_url": "https://www.franklintempleton.lu/our-funds/x", "kind": "page", "text": ""}, today)
    check(r["ok"], f"franklin shell {r['problems']}")
    r = judge("https://www.wahed.com/uk/spwi", ["Wahed S&P 500 Shariah ETF USD Acc"],
              {"status": 200, "final_url": "https://www.wahed.com/", "kind": "page", "text": "Wahed. Invest. About us." * 30}, today)
    check(not r["ok"], f"wahed homepage {r['problems']}")

    print("selftest:", "ok" if not fails else f"{fails} failed")
    return 1 if fails else 0


# --------------------------------------------------------------------------- main

def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--selftest", action="store_true", help="test the parsing offline, no network")
    ap.add_argument("--today", help="override today's date, YYYY-MM-DD")
    args = ap.parse_args()
    if args.selftest:
        return selftest()
    today = dt.date.fromisoformat(args.today) if args.today else dt.date.today()
    try:
        rep = run_check(today)
    except Exception as e:  # noqa: BLE001
        OUT_MD.write_text(f"# Factsheet link check failed\n\nThe checker itself crashed: {e}\n", encoding="utf-8")
        print("check failed:", e, file=sys.stderr)
        return 1
    OUT_JSON.write_text(json.dumps(rep, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    md = write_report(rep)
    OUT_MD.write_text(md, encoding="utf-8")
    print(md)
    return 2 if (rep["problem_count"] or rep["no_factsheet"]) else 0


if __name__ == "__main__":
    sys.exit(main())
