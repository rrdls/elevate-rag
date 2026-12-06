#!/usr/bin/env python3
"""Preserve the four authorized publisher records actually fetched over HTTPS."""
import hashlib
import json
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen

BASE = Path(__file__).resolve().parent
class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = 0
    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style"}:
            self.skip += 1
        if tag in {"p", "h1", "h2", "h3", "div", "br", "li"}:
            self.parts.append("\n")
    def handle_endtag(self, tag):
        if tag in {"script", "style"}:
            self.skip = max(0, self.skip - 1)
        if tag in {"p", "h1", "h2", "h3", "div", "li"}:
            self.parts.append("\n")
    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)

receipts = []
for slug in ["ec32025_370", "ec32025_454", "ec32024_286", "ec32025_366"]:
    url = f"https://ec-3.org/publication/{slug}/"
    with urlopen(Request(url, headers={"User-Agent":"Mozilla/5.0"}), timeout=45) as response:
        raw = response.read()
        retrieved = datetime.now(timezone.utc).isoformat()
        final_url = response.url
    raw_path = BASE / f"fonte-{slug}.html"
    text_path = BASE / f"fonte-{slug}.txt"
    if raw_path.exists() or text_path.exists():
        raise SystemExit(f"Snapshot já existe: {slug}")
    raw_path.write_bytes(raw)
    parser = Text()
    parser.feed(raw.decode("utf-8"))
    lines = [" ".join(line.split()) for line in "".join(parser.parts).splitlines()]
    text_path.write_text("\n".join(line for line in lines if line) + "\n", encoding="utf-8")
    receipts.append({"slug":slug,"url":url,"final_url":final_url,"retrieved_at":retrieved,"raw_path":str(raw_path),"raw_sha256":hashlib.sha256(raw).hexdigest(),"text_path":str(text_path),"text_sha256":hashlib.sha256(text_path.read_bytes()).hexdigest()})
(BASE / "consultas-fontes-texto.json").write_text(json.dumps(receipts,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print(json.dumps(receipts,ensure_ascii=False,indent=2))
