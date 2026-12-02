# Same-family audit: model release terms, Pack 1 supplement

- **Auditor:** one fresh-context Claude pass (same model family as the preparer), 2026-11-25. It was given the questions and rules, [audit/input.json](audit/input.json) (written by [audit/make-input.mjs](audit/make-input.mjs): the texts, their sources and slice markers, and the list of records to audit, without any status, passage or note), and the cached texts. It set its own status for every cell from the sources before opening `pack.json`, then compared status, quotations, locators, paraphrases, notes, dates, change premises, supersession evidence and the place counts in `regions-lists.json`. It used no network and edited only its findings file.
- **Coverage:** every record. 51 of 51 cells, 4 of 4 change records, 2 of 2 supersessions, 5 of 5 date records, and the dates and silent-edit fields of all 5 texts. No sample: the pack is small.
- **Findings:** [audit/findings.json](audit/findings.json). **Fixes:** [audit/apply-fixes.py](audit/apply-fixes.py) edits the drafts; the pack is rebuilt with `build.mjs all` (0 problems).
- **Limits:** the auditor did not check the HTTP 308 redirect, whether the capture of 2023-05-12 is the earliest, or the links in the Usage Policy editions (it read only their quoted wording in Pack 1's `pack.json`). It had no network. Agreement within one model family is not independent corroboration.

## Results

| Part           | Confirmed | Correct | Uncertain |
| -------------- | --------: | ------: | --------: |
| Cells          |        48 |       0 |         3 |
| Change records |         4 |       0 |         0 |
| Supersessions  |         1 |       0 |         1 |
| Date records   |         5 |       0 |         0 |
| Texts (fields) |         1 |       4 |         0 |

No status was wrong. Every quotation matched its source at its locator. The auditor's own status agreed with the pack's on 49 of 51 cells.

## Corrections made

1. **xai-government-announcement-2025-07, silent edits.** The renaming changes four places, not three: the title and three mentions of "Grok For Government" in the text (rechecked: 3 in the body of the capture of 2025-07-14). The "Jul 14, 2025" date form and the SpaceX Super Intelligence footer are already in the capture of 2026-11-16 (the capture of 2026-04-23 still prints "July 14, 2025"). The open question says "in four places".
2. **The three Anthropic editions, silent edits.** Each text now has a `silentEdits` field. Before, these facts sat only in the notes and change premises. 2023: the "API" heading by 2023-11, two lists by 2024-05, list changes. 2025: the heading "Supported Regions Policy" by 2026-09-30, lists from 175 to 185. 2026: the header dates, with no date on 2026-10-08, May 12, 2026 on 13 and 16 October and Nov 12, 2026 from 23 October. They also record the page data's last update of 2026-11-20, with the same wording before and after.
3. **anthropic-supported-regions-2026-11:Q15, note.** "Forbids" replaced by what the text says: it restricts availability to the listed places and classes three kinds of use as unsupported. "Forbids" is kept for the Usage Policy, whose wording it is. The status is unchanged.
4. **Supersession of the 2025 edition by the 2026 edition, evidence.** The HTTP 308 redirect of 2026-11-25 had been attached to the capture of 2026-10-08, which cannot show it. It is now its own evidence line on the retrieval of 2026-11-25, marked as the preparer's request; no capture records it.
5. **Quotation of Anthropic's 2026 post.** The apostrophe of "We've" is straight, as in the source. Matching was already insensitive to it.
6. **anthropic-supported-regions-2026-11-changes-text, premise.** The premise now says that the first capture of the new wording prints no date.

## Uncertain cases, and how the preparer settled them

- **anthropic-supported-regions-2023-05:Q15 and 2025-09:Q15.** The auditor read partly for both: the 2023 page lists where access is supported and forbids nothing elsewhere, and the 2025 ownership sentence is a reserved right, so the 2025 status also rests on the lists. The preparer keeps stated for both, on the lists and the named Ukrainian regions, and the two cells stay alike, as the auditor asked. This is open question 3 of the review note, raised for the cross-family check.
- **anthropic-supported-regions-2026-11:Q15.** Status agreed; the note was corrected (item 3).
- **Supersession 2026-11 over 2025-09.** Corrected (item 4). The supersession rests on the version history, which the auditor confirmed.

## Other points

- The auditor checked the readings named as risky. OpenAI's and xAI's Q14 are partly under the maintainer's decision 2 of 2026-11-24, and the notes keep term and conduct apart. The 2026 header-date history checks out. The Q03 and Q16 absences and their set-aside passages are sound. The place counts and change premises match `regions-lists.json`, and the API and Claude.ai lists of 2026-10-08 07:07 are identical, 185 places each.
- Re-running `regions-lists.mjs` gives the same content in a different line layout, before Prettier. The auditor restored the committed file. The README's reproduction steps end with Prettier.
