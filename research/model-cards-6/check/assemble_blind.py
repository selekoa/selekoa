"""Assemble blind/*.json into blind-answers.json in sample order. python -I assemble_blind.py"""
import json
from pathlib import Path

HERE = Path(__file__).parent
answers = {i["id"]: i for f in sorted((HERE / "blind").glob("*.json")) for i in json.loads(f.read_text(encoding="utf8"))}
sample = json.loads((HERE / "sample.json").read_text(encoding="utf8"))["items"]
out = [{"n": s["n"], "id": s["id"], "why": s["why"], **{k: v for k, v in answers[s["id"]].items() if k != "id"}} for s in sample]
(HERE / "blind-answers.json").write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
from collections import Counter
print(len(out), Counter(o["status"] for o in out))
