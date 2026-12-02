"""Check every blind quotation verbatim (whitespace and quote marks normalised) against the saved card text.
python -I verify_blind.py <cache>"""
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).parent
CACHE = Path(sys.argv[1])


def norm(s):
    for a, b in (("’", "'"), ("‘", "'"), ("“", '"'), ("”", '"'), ("­", ""), ("ﬁ", "fi"), ("ﬂ", "fl"), ("​", " ")):
        s = s.replace(a, b)
    return re.sub(r"\s+", " ", s).strip().lower()


texts = {}
bad = n = 0
for f in sorted((HERE / "blind").glob("*.json")):
    for item in json.loads(f.read_text(encoding="utf8")):
        key = item["id"].rsplit(":", 1)[0]
        if key not in texts:
            raw = (CACHE / f"{key}.txt").read_text(encoding="utf8", errors="replace")
            texts[key] = ([norm(p) for p in raw.split("\f")], norm(raw.replace("\f", " ")))
        pages, whole = texts[key]
        for p in item["passages"]:
            n += 1
            q = norm(p["quote"])
            words = len(p["quote"].split())
            hit = [i for i, t in enumerate(pages, 1) if q in t]
            m = re.search(r"PDF p\. (\d+)", p["locator"])
            ok = bool(hit) or q in whole
            loc = "" if not m or not hit or int(m.group(1)) in hit else f" locator p.{m.group(1)} but found on {hit}"
            if not ok or words > 50 or loc:
                bad += 1
                print(f"{item['id']}: {'NOT FOUND' if not ok else ''}{' >50 words' if words > 50 else ''}{loc} :: {p['quote'][:90]}")
print(f"{n} quotations checked, {bad} problems")
