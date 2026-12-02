# Model cards pack 6: cross-family check

**Checker.** Claude (Opus 5.5), 2026-11-16, on branch `claude/model-cards-6-check`. The pack was prepared by Codex (GPT family) under maintainer decision H9, so this check is cross-family. It checks reading, quotation, locators, dates and population. Blind spots shared by both families are not excluded.

**Order kept.** The Codex folder was merged unread. Before the blind answers were committed and pushed (commit `448dad3f`), the checker opened only `README.md`, `population-update.*`, `population-search.json`, `drafts/inventory-*` and `drafts/sources-*`, the question set and cell rules, earlier review notes and admitted dataset cells (for precedent). It did not open `pack.*`, `verification.json`, `codex-notes.md`, the cell drafts or Codex's drafting scripts. The pack was opened afterwards (`pack_answers.py`).

## Population and copies

- **Rule 1a.** All 48 framework-era documents name their developer's framework in the saved text; PaliGemma (1) and Grok-1 are the pre-framework places under P2 and P5. Details in [population-check.md](population-check.md).
- **Missing cards.** None. Indexes re-read on 2026-11-16 (Anthropic, Google DeepMind, OpenAI, xAI, Microsoft; Meta from Codex's saved copy after HTTP 400). Everything published since 2026-11-04 is either in the pack or out under 2a or P4.
- **Gemini 4 Carbon card.** Does not name the framework; "Frontier Safety safeguards" is a programme name. Stays out under P4; the Carbon report is the row (decision D4).
- **Copies.** 50 of 50 saved copies re-hash to the recorded SHA-256 ([rehash.json](rehash.json)). The archived PaliGemma and Grok-1 replays are byte-identical to the earlier recheck retrieval.

## Sample

[sample.mjs](sample.mjs) (seed 20261116), drawn from the inventory only: four of sixteen questions for each of the 50 documents (200 cells, 25 %), plus 47 targeted cells: inherited versus direct testing (six Gemini Flash cards Q05 and Q07; Carbon and Contemplating), all sixteen cells of PaliGemma and Grok-1, and Q01–Q02 for GPT-5, Gemini 3 Pro, the GPT-5.6 preview and GPT-6.1 Terra. 247 cells; every not-found answer was searched in the card by the checker.

## Results

|          | Cells |  Same status |
| -------- | ----: | -----------: |
| Random   |   200 | 179 (89.5 %) |
| Targeted |    47 |  40 (85.1 %) |
| All      |   247 | 219 (88.7 %) |

The 28 disagreements, after reading both answers against the card ([findings.json](findings.json)):

- **Check right, 18 (material).** Six pre-framework cells recorded not-found instead of not-applicable (PaliGemma and Grok-1 Q03–Q05). Two Gemini Q16 cells missed the "not directly comparable" limit. Eight further misses or over-reads: Sonnet 4.6 Q04, Fable 5 Q15, Opus 5.5 Q02 and Q15, Gemini 3.1 Pro Q06, Codex Q11, o3 Operator Q16, ChatGPT agent Q02, GPT-5.1 Q05, Contemplating Q13.
- **Pack right, 9.** The check was too generous or used another rule: Mythos Preview Q02, PaliGemma Q06, Grok-1 Q12, GPT-5.3-Codex and GPT-5.4 Q02 ("this launch" is not timing), GPT-6 October Q02 ("today" anchored by the printed date), and three carried-forward outcomes (Carbon Q10, o3 Operator Q08, GPT-Rosalind-5.5 Q09).
- **Unresolved, 1.** Sonnet 5.5 Q04 depends on whether a Frontier Compliance Framework link counts (decision D1).

After adjudication the pack's status holds for 228 of 247 cells (92.3 %).

**Where the errors are.** Not-found cells: 14 of the 79 pack not-found cells in the sample change (6 labelling, 8 substantive). The term searches missed wording outside the term lists ("at launch", "we are deploying", "not apples-to-apples", named consultants, "falsely claim"). Stated and partly cells were reliable: 4 of 168 change, and one more depends on D1.

**Pattern errors outside the sample** (same text, same rule; verified by text search, not by full reading):

- Gemini 3 Pro, 3.1 Pro, 3.5 Flash, 3.6 Flash and 3.8 Flash Q16 carry the same "not directly comparable" sentence as the two sampled Flash-Lite cells: stated.
- Mythos Preview Q04 and Opus 5 Q04 are partly for an announcement-page link, against admitted precedent: stated.
- The other Anthropic Q15 cells drafted not-found (Opus 4.7, Opus 4.8, Sonnet 5, Opus 5, Fable 5.1, Sonnet 5.5, Fable 5.2) need re-reading for "we are deploying / releasing … with safeguards" passages (partly under decision 6a and the Haiku 5.5 precedent).

**Inherited versus direct testing.** The pack separates them well. Flash cards that rely on Gemini 3.1 Pro or 3.7 Flash are partly at Q05 (decision B) and not-found at Q07; direct cyber tests in 3.5 and 3.6 Flash are credited; Gemini 3.7 Flash, the 3.7 Flash report, Argon and Contemplating report direct tests. Carbon and Hydrogen state framework determinations for themselves after a Material Capability Change assessment, so Q05 is stated, with the carry-forward in the note. One rule question remains (D2).

**Dates and versions.** All sampled Q01–Q02 cells for the four conflict cases agree in status. Four notes need a sentence: GPT-5 Q01 (page 7 August, PDF 13 August), GPT-5.6 preview Q01 (revisions of 27 June and 19 August), Opus 5 Q01 (revision of 19 August), Terra Q01 (undated PDF; page 26 October).

## Quotations

[verify_pack.py](verify_pack.py): all 170 passages in the sampled cells and 62 passages in a further seeded sample of 60 cells (seed 20261117) occur verbatim on the recorded PDF page, each at most 50 words ([quote-check.json](quote-check.json)). HTML locators were checked by section only. The checker's own 193 blind quotations were verified the same way ([verify_blind.py](verify_blind.py)).

## Limits

- 247 of 800 cells were read blind; the pattern corrections outside the sample rest on text search.
- Only the saved copies were read: no other editions, and no framework documents behind links (editions come from link targets in `sources-*.json` and the cards' own text).
- The checker consulted admitted dataset cells for precedent before answering. This aligns readings with the collection but is not independent of earlier Claude-prepared packs.
- Dangerous-capability material was recorded at policy level only.
