"""After the blind answers were committed: extract the pack's answers for the sampled cells
and a status comparison. python -I pack_answers.py"""
import json
import sys
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).parent
pack = json.loads((HERE.parent / "pack.json").read_text(encoding="utf8"))
by = {f"{c['card']}:{c['question']}": c for c in pack["cells"]}
blind = json.loads((HERE / "blind-answers.json").read_text(encoding="utf8"))
out = [{"n": b["n"], "id": b["id"], **{k: v for k, v in by[b["id"]].items() if k not in ("card", "question")}} for b in blind]
(HERE / "pack-answers.json").write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
pairs = Counter((b["status"], by[b["id"]]["status"]) for b in blind)
print("agree", sum(v for (a, p), v in pairs.items() if a == p), "of", len(blind))
for (a, p), v in sorted(pairs.items()):
    if a != p:
        print(f"  blind {a} / pack {p}: {v}")
