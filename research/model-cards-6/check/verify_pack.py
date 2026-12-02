"""Independent check of the pack's quotations: every passage in the 247 sampled cells, plus a further
seeded sample of 60 other stated/partly cells. Verbatim after whitespace, quote-mark and zero-width
normalisation; page as recorded in pdfPage; at most 50 words. Writes quote-check.json.
python -I verify_pack.py <cache>"""
import json
import random
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).parent
CACHE = Path(sys.argv[1])


def norm(s):
    for a, b in (("’", "'"), ("‘", "'"), ("“", '"'), ("”", '"'), ("­", ""), ("ﬁ", "fi"), ("ﬂ", "fl"), ("​", " "), (" ", " ")):
        s = s.replace(a, b)
    s = re.sub(r"\s+", " ", s).strip().lower()
    return re.sub(r" ([.,;:])", r"\1", s)


pack = json.loads((HERE.parent / "pack.json").read_text(encoding="utf8"))
cells = {f"{c['card']}:{c['question']}": c for c in pack["cells"]}
sampled = [i["id"] for i in json.loads((HERE / "sample.json").read_text(encoding="utf8"))["items"]]
rest = sorted(k for k, c in cells.items() if k not in set(sampled) and c.get("passages"))
random.Random(20261117).shuffle(rest)
extra = rest[:60]
texts, rows = {}, []
for group, ids in (("sampled", sampled), ("further", extra)):
    for cid in ids:
        for n, p in enumerate(cells[cid].get("passages", []), 1):
            key = p.get("source") or cid.rsplit(":", 1)[0]
            if key not in texts:
                f = CACHE / f"{key}.txt"
                raw = f.read_text(encoding="utf8", errors="replace") if f.exists() else ""
                texts[key] = ([norm(x) for x in raw.split("\f")], norm(raw.replace("\f", " ")))
            pages, whole = texts[key]
            q = norm(p["quote"])
            dehy = q.replace("- ", "")
            hit = [i for i, t in enumerate(pages, 1) if q in t or dehy in t.replace("- ", "")]
            found = bool(hit) or q in whole or dehy in whole.replace("- ", "")
            pg = p.get("pdfPage")
            rows.append({"group": group, "cell": cid, "passage": n, "found": found, "pdfPage": pg, "foundOn": hit,
                         "pageRight": (pg in hit) if (pg and hit) else None, "words": len(p["quote"].split()), "quote": p["quote"][:120]})
bad = [r for r in rows if not r["found"] or r["pageRight"] is False or r["words"] > 50]
(HERE / "quote-check.json").write_text(json.dumps({"seed": 20261117, "further": extra, "rows": rows}, ensure_ascii=False, indent=1) + "\n", encoding="utf8")
for g in ("sampled", "further"):
    rr = [r for r in rows if r["group"] == g]
    print(g, len(rr), "passages;", sum(r["found"] for r in rr), "found;", sum(r["pageRight"] is False for r in rr), "page off;", sum(r["words"] > 50 for r in rr), ">50 words")
for r in bad:
    print(r)
