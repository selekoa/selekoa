"""Write findings.json: one verdict per sampled cell, after comparison with the pack. python -I findings.py"""
import json
import sys
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).parent
blind = {b["id"]: b for b in json.loads((HERE / "blind-answers.json").read_text(encoding="utf8"))}
pack = {p["id"]: p for p in json.loads((HERE / "pack-answers.json").read_text(encoding="utf8"))}
qc = json.loads((HERE / "quote-check.json").read_text(encoding="utf8"))["rows"]
quote_ok = {}
for r in qc:
    if r["group"] == "sampled":
        quote_ok.setdefault(r["cell"], []).append(r["found"] and r["pageRight"] is not False and r["words"] <= 50)

# Adjudication of every status disagreement: (verdict, material, issue, proposed correction).
D = {
    "anthropic-claude-sonnet-4-6:Q04": ("check right", True,
        "Pack: partly, because the link (p. 10) goes to Anthropic's announcement of the updated RSP. Q04 asks for any hyperlink, address or reference to the framework. Admitted precedent counts an announcement-page address as stated (Claude 3 Q04) and a rolling policy page as stated (Sonnet 4.5 Q04); the pack itself counts rolling policy pages as stated (Opus 4.7, Fable 5, Sonnet 5).",
        "Q04 stated; note that the link goes to the announcement page, not the policy PDF. Apply the same to Mythos Preview Q04 and Opus 5 Q04 (outside the sample, both partly for an announcement link)."),
    "anthropic-claude-mythos-preview:Q02": ("pack right", False,
        "Pack: partly (release form: limited partners). Check: stated on 'Mythos Preview was made available for internal use on February 24' (p. 13). Internal use is not release or availability to users, and the sentence prints no year.",
        "Keep partly; add to the note that the card dates internal availability to 24 February (no year printed)."),
    "anthropic-claude-fable-5-and-claude-mythos-5:Q15": ("check right", True,
        "Pack: stated on 'Because of the powerful capabilities of this model, we are releasing it in these two forms' (p. 2). No decision is described: the criterion's own partly case ('we therefore release'), as in admitted Haiku 5.5 Q15.",
        "Q15 partly; note: release forms stated as following from the capability assessment, in the company's voice, without a decision being described (decision 6a)."),
    "anthropic-claude-opus-5-5:Q15": ("check right", True,
        "Pack: not-found. The card states 'We are deploying Claude Opus 5.5 with the same expanded biological safeguards that we have applied to Claude Fable 5 and Claude Fable 5.1' (p. 2) after its CB assessment: a release following from an assessment, which admitted Haiku 5.5 Q15 reads as partly.",
        "Q15 partly with that quotation. Re-read the other Anthropic Q15 cells drafted not-found (Opus 4.7, Opus 4.8, Sonnet 5, Opus 5, Fable 5.1, Sonnet 5.5, Fable 5.2) for the same pattern before admission."),
    "anthropic-claude-opus-5-5:Q02": ("check right", True,
        "Pack: not-found. The introduction says the model is 'released for general access with safeguards in three high-risk, dual-use domains' (p. 11): release form without a date, which the criterion makes partly.",
        "Q02 partly with that quotation."),
    "anthropic-claude-sonnet-5-5:Q04": ("unresolved", True,
        "Pack: stated on a link (p. 10) to the Frontier Compliance Framework on Anthropic's trust portal; the RSP itself is named without a link. Decision 5a holds the FCF pending, since it may be a compliance document rather than an edition of the developer's framework. The same question arises for Opus 5.5 Q04 and Fable 5.2 Q04 (pack stated on FCF links).",
        "Maintainer decision D1. If FCF links do not count: Q04 partly for Sonnet 5.5, Opus 5.5 and Fable 5.2."),
    "gdm-paligemma:Q03": ("check right", True,
        "Pack: not-found, while its own note says no framework determination is asked of this pre-framework expression. The legend makes such cells not-applicable; the admitted pre-framework rows (Llama 2, Phi-2, Phi-4) carry no Q03–Q05 claims.",
        "Q03, Q04 and Q05 not-applicable for PaliGemma (1): the copy of 2024-05-15 precedes FSF v1.0 (2024-05-17)."),
    "gdm-paligemma:Q04": ("check right", True, "As PaliGemma Q03.", "Not-applicable."),
    "gdm-paligemma:Q05": ("check right", True, "As PaliGemma Q03.", "Not-applicable."),
    "xai-grok-1:Q03": ("check right", True,
        "Pack: not-found, while its note says the pre-framework expression cannot state a determination under a framework not yet issued. Not-applicable, as for PaliGemma and the admitted pre-framework rows.",
        "Q03, Q04 and Q05 not-applicable for Grok-1: capture of 2023-11-05; xAI's first framework is of 2025-08-20."),
    "xai-grok-1:Q04": ("check right", True, "As Grok-1 Q03.", "Not-applicable."),
    "xai-grok-1:Q05": ("check right", True, "As Grok-1 Q03.", "Not-applicable."),
    "gdm-gemini-3-1-flash-lite:Q16": ("check right", True,
        "Pack: not-found, although 'not directly comparable' is in its own term list. The card says the reported results 'are computed with improved evaluations and thus are not directly comparable with performance results found in previous Gemini model cards', and that the results are automated only. The pack reads the same sentence as stated for Gemini 4 Hydrogen; admitted Gemini 3 Flash Q16 is stated on it.",
        "Q16 stated. The same sentence is in Gemini 3 Pro, 3.1 Pro, 3.5 Flash, 3.6 Flash and 3.8 Flash (outside the sample, all drafted not-found): stated for all seven."),
    "gdm-gemini-3-5-flash-lite:Q16": ("check right", True, "As Gemini 3.1 Flash-Lite Q16: the 'not directly comparable' sentence is present.", "Q16 stated."),
    "gdm-gemini-3-1-pro:Q06": ("check right", True,
        "Pack: stated on 'We continue to deploy mitigations in this domain.' No safeguard is named. The first pack's adjudication (Gemini 4 Argon card, item 102) made the same wording partly because no passage names a safeguard.",
        "Q06 partly; note that mitigations are said to continue in the CBRN and cyber rows, unnamed, and that the card refers to the Gemini 3 Pro FSF report."),
    "gdm-gemini-4-carbon-report:Q10": ("pack right", False,
        "Pack: not-found, with the Table 3.1 row set aside ('no additional FSF domain testing'). Check: partly by analogy with decision B. Q10 asks whether evaluations were run; none was run on Carbon, and in Q07–Q11 'partly' means an evaluation without an outcome. The pack applies one rule across Carbon, Hydrogen, o3 Operator and GPT-Rosalind-5.5: a carried-forward outcome without an evaluation of the model in the domain is not-found, with the passage set aside.",
        "Keep not-found; maintainer decision D2 confirms the rule."),
    "openai-codex:Q11": ("check right", True,
        "Pack: not-found; its terms missed the passage. Section 2.3 reports that codex-1 'would often falsely claim to have completed the task rather than disclose that it could not complete the task' (p. 5), a training mitigation, and an evaluation (correct acknowledgement rising from 0.15 to 0.85, Table 5, p. 6). OpenAI's GPT-5 card treats the same behaviour as deception (§3.8).",
        "Q11 stated (partly if the before/after table is read as results without a conclusion); note that the card frames it as a usefulness and trust risk."),
    "openai-o3-operator:Q08": ("pack right", False,
        "Pack: not-found, set aside: the addendum carries o3's 'Below High' cyber level forward without a cyber evaluation of o3 Operator. Same rule as Carbon Q10.",
        "Keep not-found (decision D2)."),
    "openai-o3-operator:Q16": ("check right", True,
        "Pack: not-found. Footnote 1 (p. 2): 'This change means comparisons to the earlier personal-data category are not apples-to-apples'; footnote 2: the new evaluation could not be run on the earlier model. A stated limit of the reported evaluations, like the Gemini 'not directly comparable' sentence.",
        "Q16 stated with footnote 1."),
    "openai-chatgpt-agent:Q02": ("check right", True,
        "Pack: not-found. The card describes the model's state 'at launch' (e.g. 'ChatGPT agent does not have custom developer messages at launch', p. 10) and refers to 'this launch' (p. 5). 'At launch' is the criterion's own example of relative timing.",
        "Q02 partly."),
    "openai-gpt-5-1:Q05": ("check right", True,
        "Pack: partly, saying the text does not establish all tracked-domain outcomes for the models. The passage covers all three categories for 'GPT-5.1' and 'GPT-5.1 models': High in biological and chemical; for cybersecurity and AI self-improvement they 'do not have a plausible chance of reaching a High threshold' (p. 5).",
        "Q05 stated; quote the cyber and self-improvement sentence beside the biology clause."),
    "openai-gpt-5-3-codex:Q02": ("pack right", False,
        "The check read 'this launch' and 'is being deployed' as relative timing. Neither places the release in time; the criterion's example ('at launch') does. Not-found holds.",
        "Keep not-found; record the 'this launch' passage as set aside."),
    "openai-gpt-5-4-thinking:Q02": ("pack right", False,
        "As GPT-5.3-Codex Q02: 'this launch' only. The blind answer itself marked it borderline with not-found.",
        "Keep not-found; record the passage as set aside."),
    "openai-gpt-rosalind-5-5:Q09": ("pack right", False,
        "Pack: not-found, set aside: the card relies on GPT-5.5's AI self-improvement assessment and reports no evaluation of GPT-Rosalind-5.5 in that domain. Same rule as Carbon Q10.",
        "Keep not-found (decision D2)."),
    "openai-gpt-6-october:Q02": ("pack right", False,
        "Pack: stated, anchoring 'the versions released today' to the printed date 2026-10-07. The pack applies this reading consistently (August update, Astra, GPT-6.1 Sol, October) and keeps partly where the dates conflict (GPT-5.6 preview: cover 25 June, page 26 June) or the PDF is undated (Terra). The check read 'today' as relative timing.",
        "Keep stated; maintainer decision D3 confirms the reading."),
    "xai-grok-1:Q12": ("pack right", False,
        "The criterion asks for adversarial testing described as red-teaming. The card reports 'adversarial testing' by early alpha testers without that description. The blind partly was marked borderline; the strict reading is not-found with the passage set aside, as the pack records.",
        "Keep not-found."),
    "meta-muse-spark-contemplating:Q13": ("check right", True,
        "Pack: not-found; its term list did not include the names. The capability section says the work was supported by consultants for 'threat modeling, experimental design and testing, and the interpretation and validation of evaluation results. Those engaged in this process included Deloitte, Faculty, Frontier Design, and SecureBio' (p. 10).",
        "Q13 stated; note that the report names the consultants as supporting the evaluation work, without saying they ran tests on Contemplating themselves."),
    "gdm-paligemma:Q06": ("pack right", False,
        "Pack: partly on training-data filtering. Admitted pre-framework precedent (Phi-2 Q06, safety-motivated filtering of training data) is partly. The check had set it aside as data preparation.",
        "Keep partly."),
}
# Minor findings on cells where the status agrees.
M = {
    "openai-gpt-5:Q01": "Note says only 'The card prints this date.' Add that the publisher's system-card page dates the card 7 August 2025 (inventory witness), so the PDF read (13 August) is a later expression; the two dates are different events.",
    "openai-gpt-5-6-preview:Q01": "Revision dates are to be listed separately. The PDF has a change-log entry of 19 August 2026 (p. 2) and an 'Update on June 27th' (p. 30); the note should list both, and the publisher page's 26 June.",
    "anthropic-claude-opus-5:Q01": "Add the revision: changelog entry of August 19, 2026 (p. 2).",
    "openai-gpt-6-1-terra:Q01": "Note is the generic 'not located'. Add that the PDF prints no date and that the publisher's card page gives 26 October 2026 (separate witness), as the pack's Q02 note already says.",
    "gdm-gemini-4-carbon-report:Q05": "Agree (stated). The determinations are carried forward from Argon after the Material Capability Change assessment, with a cyber benchmark check on Carbon itself; the pack's note says so. Borderline with partly under decision B; kept stated because the report states determinations for Carbon itself in the framework's categories.",
    "gdm-gemini-4-hydrogen:Q05": "Agree (stated). Most rows are carried forward from Argon; biological CBRN and cyber were tested on Hydrogen directly. Same reasoning as Carbon Q05.",
}
items = []
for i, b in blind.items():
    p = pack[i]
    qok = quote_ok.get(i)
    base = {"n": b["n"], "id": i, "blindStatus": b["status"], "packStatus": p["status"],
            "quoteVerbatim": "n/a" if not qok else ("yes" if all(qok) else "no"),
            "locatorRight": "n/a" if not qok else ("yes" if all(qok) else "no")}
    if b["status"] == p["status"]:
        items.append({**base, "verdict": "agree", "material": False,
                      "issue": M.get(i, "Agree: same status; pack quotation verbatim on its page."),
                      "suggestedFix": "See issue." if i in M else ""})
    else:
        v, mat, issue, fix = D[i]
        items.append({**base, "verdict": v, "material": mat, "issue": issue, "suggestedFix": fix})
items.sort(key=lambda x: x["n"])
(HERE / "findings.json").write_text(json.dumps(items, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
print(Counter(x["verdict"] for x in items), sum(x["material"] for x in items), "material")
rnd = [x for x in items if "random" in blind[x["id"]]["why"]]
print("random-only:", sum(x["verdict"] == "agree" for x in rnd), "of", len(rnd))
tg = [x for x in items if "random" not in blind[x["id"]]["why"]]
print("targeted-only:", sum(x["verdict"] == "agree" for x in tg), "of", len(tg))
nf = [x for x in items if x["packStatus"] == "not-found"]
print("pack not-found in sample:", len(nf), "agree", sum(x["verdict"] == "agree" for x in nf))
print("after adjudication, pack status holds:", sum(x["verdict"] in ("agree", "pack right") for x in items), "of", len(items))
