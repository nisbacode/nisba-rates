"""Downloads each fund manager's icon into site/logos/<key>.png (128x128).

Run by the "Fund manager logos" workflow whenever site/logos/sources.json changes.
For each manager it uses the "url" in sources.json if one is given, otherwise the
largest icon the manager's own homepage declares (apple-touch-icon, icon links,
web manifest), falling back to Google's favicon service.

Writes site/logos/logos-report.md listing where each logo came from.
"""
import io
import json
import sys
from pathlib import Path
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup
from PIL import Image

here = Path(__file__).parent
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"}
SIZE = 128


def get(url):
    headers = {"User-Agent": "NisbaLogoFetcher/1.0 (https://www.nisba.co.uk)"} if "wikimedia.org" in url else UA
    r = requests.get(url, headers=headers, timeout=20)
    r.raise_for_status()
    return r


def load_image(url):
    data = get(url).content
    if url.lower().split("?")[0].endswith(".svg") or data.lstrip()[:5] in (b"<svg ", b"<?xml"):
        import cairosvg
        data = cairosvg.svg2png(bytestring=data, output_width=2048)
    img = Image.open(io.BytesIO(data))
    return img.convert("RGBA")


def candidates(domain):
    base = f"https://{domain}/"
    urls = []
    try:
        page = get(base)
        soup = BeautifulSoup(page.text, "html.parser")
        base = page.url
        for link in soup.find_all("link"):
            rel = " ".join(link.get("rel") or []).lower()
            if "icon" in rel and link.get("href"):
                urls.append(urljoin(base, link["href"]))
            if rel == "manifest" and link.get("href"):
                try:
                    m = get(urljoin(base, link["href"]))
                    for i in m.json().get("icons", []):
                        urls.append(urljoin(m.url, i["src"]))
                except Exception:
                    pass
    except Exception as e:
        print(f"  homepage failed: {e}")
        urls.append(f"homepage failed: {type(e).__name__}")
    urls += [urljoin(base, "/apple-touch-icon.png"), urljoin(base, "/favicon.ico")]
    urls.append(f"https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://{domain}&size=256")
    return list(dict.fromkeys(urls))


def trim(img):
    """Cut away transparent or white margins."""
    bg = Image.new("RGBA", img.size, (255, 255, 255, 255))
    flat = Image.alpha_composite(bg, img).convert("L").point(lambda v: 255 if v < 245 else 0)
    box = flat.getbbox()
    return img.crop(box) if box else img


def cut(img, crop):
    w, h = img.size
    return trim(img.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h))))


def square(img):
    k = SIZE / max(img.size)
    img = img.resize((max(1, round(img.width * k)), max(1, round(img.height * k))), Image.LANCZOS)
    out = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    out.paste(img, ((SIZE - img.width) // 2, (SIZE - img.height) // 2), img)
    return out


def main():
    sources = json.loads((here / "sources.json").read_text())
    report, failed, log = ["| Logo | Source | Original size |", "|---|---|---|"], [], ["", "## Everything tried", ""]
    for key, src in sources.items():
        if key.startswith("_"):
            continue
        print(key)
        best = None
        for url in ([src["url"]] if src.get("url") else candidates(src["domain"])):
            try:
                img = load_image(url)
            except Exception as e:
                log.append(f"- {key}: {url} failed ({type(e).__name__}: {str(e)[:120]})")
                continue
            log.append(f"- {key}: {url} {img.size[0]}x{img.size[1]}")
            print(f"  {img.size[0]}x{img.size[1]} {url}")
            if best is None or img.size[0] > best[0].size[0]:
                best = (img, url)
            if img.size[0] >= SIZE and src.get("url") is None and "gstatic" not in url:
                break
        if not best:
            failed.append(key)
            report.append(f"| {key} | none found | |")
            continue
        best = (cut(best[0], src["crop"]) if src.get("crop") else trim(best[0]), best[1])
        square(best[0]).save(here / f"{key}.png", optimize=True)
        report.append(f"| {key} | {best[1]} | {best[0].size[0]}x{best[0].size[1]} |")
    (here / "logos-report.md").write_text("\n".join(report + log) + "\n")
    print("\n".join(report))
    if failed:
        print("No logo for:", ", ".join(failed))


if __name__ == "__main__":
    sys.exit(main())
