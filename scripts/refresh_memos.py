#!/usr/bin/env python3
"""Refresh memos.json from the official HKACC memos board."""

from __future__ import annotations

import json
import re
import urllib.request
from datetime import date
from html import unescape
from pathlib import Path
from urllib.parse import urljoin

SOURCE = "https://www.aircadets.org.hk/zh/info/memos/"
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "memos.json"


def fetch(url: str) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; 101UGA-memos-refresh/1.0)",
            "Accept": "text/html",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as res:
        return res.read().decode("utf-8", "ignore")


def parse(html: str) -> list[dict]:
    items: list[dict] = []
    for m in re.finditer(r'<a[^>]+href=["\']([^"\']+)["\'][^>]*>([\s\S]*?)</a>', html):
        href, inner = m.group(1), m.group(2)
        text = re.sub(r"<[^>]+>", "", inner)
        text = re.sub(r"\s+", " ", unescape(text)).strip()
        dm = re.match(r"^(\d{4}-\d{2}-\d{2})\s*(.*)$", text)
        if not dm:
            continue
        day, rest = dm.group(1), dm.group(2)
        if "Msg" not in rest and "/migrated/news/" not in href and "news_detail" not in href:
            continue
        title = re.split(r"PDF", rest, maxsplit=1)[0].strip()
        title = re.sub(r"(?<=\))\s*[\u4e00-\u9fff].*$", "", title)
        title = re.sub(r"(?<=[A-Za-z0-9])\s*(?:組織架構|原稿為|詳情請).*$", "", title)
        title = re.sub(r"\s+", " ", title).strip(" -–—")
        if len(title) < 8:
            continue
        items.append({"date": day, "title": title, "url": urljoin(SOURCE, href)})

    seen: set[str] = set()
    out: list[dict] = []
    for item in items:
        if item["url"] in seen:
            continue
        seen.add(item["url"])
        out.append(item)
    return out


def main() -> None:
    html = fetch(SOURCE)
    items = parse(html)
    payload = {
        "updatedAt": date.today().isoformat(),
        "source": SOURCE,
        "items": items,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(items)} notices to {OUT}")


if __name__ == "__main__":
    main()
