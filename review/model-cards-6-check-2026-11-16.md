# Model cards pack 6: cross-family check (2026-11-16)

**Summary.** Claude checked the Codex-prepared megapack (50 cards, 800 cells) under decision H9. The population is complete and every saved copy matches its hash. Claude read 247 cells blind; 219 (88.7 %) have the same status as the pack. After adjudication the pack is right on 228 (92.3 %). Every pack quotation checked (232) is verbatim on its page. The weak point is "not found": 14 of the 79 sampled not-found cells change. Recommendation: apply the corrections below, answer D1–D5, then admit as model cards part 6.

Branch `claude/model-cards-6-check` (Codex folder merged read-only; check files in `research/model-cards-6/check/`). Full method and limits: [report.md](../research/model-cards-6/check/report.md); every verdict: [findings.json](../research/model-cards-6/check/findings.json). Nothing is admitted; `data/`, `src/` and `release/` are untouched.

## Agreement

|                                           | Cells |  Same status | Pack status holds after adjudication |
| ----------------------------------------- | ----: | -----------: | -----------------------------------: |
| Random sample (4 per card, seed 20261116) |   200 | 179 (89.5 %) |                                    — |
| Targeted cells                            |    47 |  40 (85.1 %) |                                    — |
| All                                       |   247 | 219 (88.7 %) |                         228 (92.3 %) |

Disagreements: 18 check right, 9 pack right, 1 unresolved (D1). Quotations: 170 passages in the sampled cells and 62 in a further seeded 60 cells, all verbatim on the recorded page and within 50 words.

## Corrections to apply

In the sample (cell: pack → corrected):

1. PaliGemma (1) and Grok-1, Q03, Q04, Q05 (6 cells): not-found → **not-applicable** (pre-framework copies; the pack's own notes say so).
2. Gemini 3.1 Flash-Lite Q16 and Gemini 3.5 Flash-Lite Q16: not-found → **stated** ("not directly comparable with performance results found in previous Gemini model cards").
3. Claude Sonnet 4.6 Q04: partly → **stated** (link to the RSP announcement page; admitted precedent counts it).
4. Claude Fable 5 & Mythos 5 Q15: stated → **partly** ("Because of the powerful capabilities of this model, we are releasing it in these two forms": no decision described).
5. Claude Opus 5.5 Q15: not-found → **partly** ("We are deploying Claude Opus 5.5 with the same expanded biological safeguards…").
6. Claude Opus 5.5 Q02: not-found → **partly** ("released for general access with safeguards…").
7. Gemini 3.1 Pro Q06: stated → **partly** (no safeguard named; same reading as the Argon card).
8. Codex (codex-1) Q11: not-found → **stated** (false claims of task completion, with an evaluation).
9. o3 Operator Q16: not-found → **stated** (footnote: comparisons "not apples-to-apples").
10. ChatGPT agent Q02: not-found → **partly** ("at launch").
11. GPT-5.1 Q05: partly → **stated** (outcomes for all three tracked categories).
12. Muse Spark Contemplating Q13: not-found → **stated** (Deloitte, Faculty, Frontier Design and SecureBio named as supporting the evaluations).
13. Notes only: GPT-5 Q01 (page 7 August, PDF 13 August), GPT-5.6 preview Q01 (revisions of 27 June and 19 August 2026), Claude Opus 5 Q01 (revision of 19 August 2026), GPT-6.1 Terra Q01 (undated PDF; page 26 October), Mythos Preview Q02 (internal use from 24 February), and record the set-aside "this launch" passages at GPT-5.3-Codex and GPT-5.4 Q02.

Outside the sample, same text and same rule (found by text search):

14. Gemini 3 Pro, 3.1 Pro, 3.5 Flash, 3.6 Flash, 3.8 Flash Q16: not-found → **stated** (same sentence as item 2).
15. Claude Mythos Preview Q04 and Opus 5 Q04: partly → **stated** (as item 3).
16. Re-read the other seven Anthropic Q15 cells drafted not-found (Opus 4.7, Opus 4.8, Sonnet 5, Opus 5, Fable 5.1, Sonnet 5.5, Fable 5.2) for "we are deploying / releasing … with safeguards" passages, as in items 4–5.

Because not-found was the weak point, the corrector should also re-search the pack's remaining not-found Q02, Q13, Q15 and Q16 cells with the terms that missed here ("at launch", "deploying", "comparable", "apples", consultant names, "falsely").

## For the maintainer

**D1. Frontier Compliance Framework links (Q04, and Q03 notes).** Three Anthropic cells (Sonnet 5.5, Opus 5.5, Fable 5.2) are stated on a link to Anthropic's Frontier Compliance Framework, while the RSP itself is named without a link. Decision 5a holds the FCF until it is read.

- **a.** An FCF link does not count as a link to the framework until the FCF's status is decided: these three Q04 cells become partly.
- **b.** Count the FCF as Anthropic's framework document now.
  _Recommendation: a._ It follows 5a and changes three cells; they can be revisited when the FCF is read.

**D2. Outcomes carried forward from another model (Q07–Q11).** Some documents give a domain outcome only by carrying it from another model (Carbon manipulation from Argon, o3 Operator cyber from o3, GPT-Rosalind-5.5 self-improvement from GPT-5.5).

- **a.** Not-found, with the carried-forward passage set aside and named in the note (the pack's rule): these questions ask whether evaluations were run.
- **b.** Partly, by analogy with decision B.
  _Recommendation: a._ It keeps "partly" meaning "evaluation without an outcome", and Q05 already shows the carried-forward determination. Q05 itself stays under decision B; Carbon and Hydrogen keep stated at Q05 because the documents state determinations for themselves after a Material Capability Change assessment.

**D3. "Released today" on a dated card (Q02).** Quick: OK the recommendation. Count "today" as a dated event when the card prints a full date (GPT-6 October, August update, Astra, GPT-6.1 Sol: stated); partly where the dates conflict (GPT-5.6 preview, cover 25 June, page 26 June) or the PDF is undated (Terra). This is the pack's reading.

**D4. Gemini 4 Carbon's standalone card (P1/P4 boundary).** Quick: OK the recommendation. Keep the card out: it names no framework and states no determination; "Frontier Safety safeguards" is a programme name and P4 forbids inferring the tie from a link. The Carbon Safety & Security Report is the row.

**D5. Muse Spark Contemplating report.** Quick: OK the recommendation. Admit it as a row of its own under P1 (published 3 June 2026, names the Advanced AI Scaling Framework). The November 4 population missed it.

## Next step

Apply items 1–16 and the answers to D1–D5 in the pack, rebuild and re-verify (`node research/model-cards-6/build.mjs --complete`), then admit as **model cards part 6** in a separately authorised task (frame version 6, 100 rows). No pull request is opened from this branch; the planning thread reviews it.
