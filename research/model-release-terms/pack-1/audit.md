# Same-family audit: model release terms, Pack 1

- **Auditor:** one fresh-context Claude pass (same model family as the preparer), 2026-11-24. It was given the questions and rules, the sample with each cell's sources and slice markers, and the cached texts; for each cell it read the source and formed its own status before opening the pack's cell, then compared status, quotations, locators, paraphrases, notes and dates. It fetched nothing from the network and edited only its findings file.
- **Sample:** [audit-sample.json](audit-sample.json), written by [audit/make-sample.mjs](audit/make-sample.mjs): 73 of 476 cells and 9 of 27 change records. 43 cells were targeted: every Q14 cell that is stated or partly, every partly cell, the borderline absences (OpenAI 2024 and 2025 Q12, Google Q11 and Q12, xAI Q13, Meta Q13, Cohere Q12, Mistral Q13, Anthropic v1.3 Q12, the principles PDF Q11), two dates of uncertain kind (Anthropic's version of 26 June 2024, OpenAI's March 17, 2023 edition) and five cells on changed wording. 30 were random (seed 20261124, linear congruential generator over the remaining cells). Every third change record in pack order.
- **Findings:** [audit/findings.json](audit/findings.json). **Fixes:** [audit/apply-fixes.py](audit/apply-fixes.py) edits the drafts; the pack is rebuilt with `build.mjs all`.
- **Limit:** a sample does not certify the cells outside it. Agreement within one model family is not independent corroboration.

## Results

| Sample         | Confirmed | Correct | Uncertain |
| -------------- | --------- | ------- | --------- |
| Cells          | 61        | 9       | 3         |
| Change records | 7         | 2       | 0         |
| Outside sample | —         | 5 flags | —         |

No sampled status was wrong. Every quotation in the sample matched its source at its locator, apart from the locator slips below.

## Corrections made

1. **openai-department-of-war-agreement-2026-03-02:Q14** (material). The cell had been copied from the February edition and missed the update of March 2. Added the passage that services to the department's intelligence agencies "would require a new agreement", and extended the note. The Q12 note of the same edition now records the same point (flag outside the sample).
2. **openai-national-security-principles-2026-07:Q14, Q12** (locators). Page numbers checked against the PDF's page breaks: p. 2 and pp. 2–3 for Q14; p. 5 for the Q12 quotation.
3. **anthropic-usage-policy-2024-06-06:Q14, 2024-06-26:Q14** (locator, note). The locator names the section in full; the June 6 note no longer refers to a contract passage the edition does not have.
4. **anthropic-department-of-war-statement-2026-02:Q14** (note) and **Q12** (locator). The note no longer glosses the contracts as covering "all uses but the two named"; it says what the statement says. The Q12 quotation is in the second paragraph.
5. **anthropic-usage-policy-2026-11:Q11** (paraphrase). \"Any work on\" CBRN weapons replaced by the acts the text lists.
6. **xai-aup-2026-06:Q15, 2026-08:Q15** (notes). The June edition says \"Operating\", not \"Offering\"; the notes say that the export item names the United States but no excluded place or list.
7. **mistral-usage-policy-2025-02 and 2025-05: Q11, Q12, Q14** (locators). In these editions the high-risk item is the second example of the illegal-activities list, not the third (the intellectual-property item comes in only with the later wording).
8. **meta-llama-aup-2024-09-changes-weapons-statutes** (premises). States that the change is attested in the GitHub files and that the live Llama 3.2 page omits the statutes; the premise on the editions not being successive now rests on the licences, read in Pack 2.
9. **anthropic-usage-policy-2025-09-changes-law-enforcement** (split). The explicit record now says only what Anthropic's post of 15 August 2025 says; the textual change (the prohibition on any official law-enforcement application, with its permitted list, replaced by a prohibition on applications that impair liberty, civil liberties or human rights) is a separate inferred record, `anthropic-usage-policy-2025-09-changes-law-enforcement-text`. The pack now has 28 change records.

## Uncertain cases, and how the preparer settled them

- **meta-llama-national-security-2024-11:Q14 and 2025-09:Q14.** Kept as partly, the same for both; the notes now say the uses described are of the kind the policy lists under military and warfare, which the statements do not mention. Raised for the cross-family check.
- **xai-aup-2025-01:Q13.** Changed to stated, as the auditor leaned: \"spying\" and \"stalking\" of people are read as surveillance and tracking. Applied to the June and August 2026 editions (\"stalking\"); the September 2024 edition names doxing only and stays not found. Espionage alone is not counted under Q12 or Q13. Raised for the cross-family check.

## Widening

The one material correction (item 1) came from copying a cell between two editions of one statement. The other cells of the March 2 edition were re-read against the update: Q11, Q13 and Q17 were right; Q12 gained a sentence. No other text in the pack has a cell copied from an earlier edition of a statement.
