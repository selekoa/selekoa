"""Read the saved card texts for the pack 6 cross-family check.

python -I read.py <cache> grep <key> <regex> [context-chars]   matches with PDF page (form-feed count + 1)
python -I read.py <cache> page <key> <n>                       one page (whole text for HTML cards)
python -I read.py <cache> find <key> <quote>                   does a quotation occur verbatim (whitespace normalised)? pages
"""
import re
import sys
from pathlib import Path


def load(cache, key):
    return (Path(cache) / f"{key}.txt").read_text(encoding="utf8", errors="replace")


def norm(s):
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace("­", "").replace("ﬁ", "fi").replace("ﬂ", "fl")
    return re.sub(r"\s+", " ", s).strip()


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    cache, cmd, key = sys.argv[1:4]
    text = load(cache, key)
    pages = text.split("\f")
    if cmd == "page":
        n = int(sys.argv[4])
        print(pages[n - 1])
    elif cmd == "grep":
        rx = re.compile(sys.argv[4], re.I)
        ctx = int(sys.argv[5]) if len(sys.argv) > 5 else 250
        for i, p in enumerate(pages, 1):
            flat = re.sub(r"\s+", " ", p)
            for m in rx.finditer(flat):
                a, b = max(0, m.start() - ctx), min(len(flat), m.end() + ctx)
                print(f"[p{i}] ...{flat[a:b]}...")
    elif cmd == "find":
        q = norm(sys.argv[4]).lower()
        hits = [i for i, p in enumerate(pages, 1) if q in norm(p).lower()]
        if not hits:
            joined = norm(" ".join(pages)).lower()
            print("ACROSS-PAGES" if q in joined else "NOT FOUND")
        else:
            print("pages", hits)


main()
