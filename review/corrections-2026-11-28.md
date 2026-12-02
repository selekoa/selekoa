# Corrections of 2026-11-28

One correction branch with three parts, each already decided by the maintainer, cut as one patch release, v0.43.5. Prepared by Claude (Opus 5.5) on `claude/corrections-1128-dcc1fd`, from `main` at `2964e5fe` (PR 212, v0.43.4). No research beyond re-reading the cited editions; no cross-family check was run on this branch.

| Part                            | Decision                                                                                                                                    | Records                                                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Tom B. Brown                 | [Held persons admission](held-persons-admission-2026-11-27.md), open decision 4 ([answers of 2026-11-28](decisions/answers-2026-11-28.md))  | 1 person changed (alias, description, sources); 2 claims and 4 evidence added                                                         |
| 2. New York Chapter 96 ellipses | [Quotation basis record](quotation-basis-and-i22-2026-11-26.md), open decision 3 ([answers of 2026-11-27](decisions/answers-2026-11-27.md)) | 12 evidence passages re-quoted; 2 claim qualifications                                                                                |
| 3. Pack and check-item codes    | Same record, open decision 4                                                                                                                | 3,901 evidence notes, 55 claims (qualifications and time notes), 36 source notes, 3 entity descriptions; one operating-guide sentence |
| Release v0.43.5                 | Patch                                                                                                                                       | 6 added, 3,998 changed, 0 removed against v0.43.4                                                                                     |

**Script:** [`scripts/corrections-2026-11-28.ts`](../scripts/corrections-2026-11-28.ts), modelled on `scripts/quotation-basis-and-i22.ts`, with `--check`. **Map:** [`corrections-2026-11-28-map.json`](corrections-2026-11-28-map.json): 47 entries (parts 1 and 2, each with the old value it replaces) and 13 rules (part 3, each with its replacement count), then 8 residual patterns that must match nowhere afterwards. **Before-snapshot:** `corrections-2026-11-28-before-2026-11-28.json` (base `2964e5fe`), first in the chain in `src/editorial/historical-views.ts` and in `transactions.test.ts` and `versions.test.ts`, because the earlier admission scripts' `--check` runs and the release tests revert the chain. The snapshot also stores the map's hash: a rerun with the same map refuses to undo a later edit to a corrected row.

## 1. Tom B. Brown

The two OpenAI 2020 credits printed “Tom B. Brown” now belong to the stored person “Tom Brown” (`tom-brown`), who gains the alias “Tom B. Brown”.

- **Claims:** `hp-au-tom-brown-scaling-laws` and `hp-au-tom-brown-kp-language-models-few-shot-learners-2020`. Each is shaped and dated like the other credits the held persons admission gave on the same paper: Scaling Laws on 2020-01-23 (arXiv v1), the GPT-3 paper at year precision.
- **Identity basis:** recorded with each credit, the way the held persons admission recorded it. The two sources are:
  - **Byline (`…-1`, supports):** “Tom B. Brown … OpenAI”, as the pack matched it.
  - **Founder slide (`…-2`, context):** the stored person's own source, Anthropic's founder slide. Its paraphrase “Brown’s row records prior GPT-3 engineering leadership at OpenAI.” is the stored record's. The anchor “Former GPT-3 Engineering Lead at OpenAI” was re-read on 2026-11-28 in the text layer of PDF page 6, from the address the source names (SHA-256 `9d3c4c49…`). The note gives the tie: the slide names a former GPT-3 engineering lead at OpenAI, and the 2020 bylines print “Tom B. Brown” with “OpenAI”. “Language Models are Few-Shot Learners” is the paper whose abstract says “we train GPT-3”, as already quoted in the dataset.
- **Check sentence:** the plain form of part 3: “Read by the cross-family check of 2026-11-27 (Codex; research/held-persons/cross-family-check-2026-11-27.md), which answered the identity question blind and agreed; it did not consider the stored person.”
- **Person record:** the description gains one sentence naming the two bylines, and `sourceIds` gains the two byline sources.
- **Unchanged:** Brown's 2017 credit on “Deep reinforcement learning from human preferences” stays printed. That byline prints “Tom B Brown” with a personal address and no affiliation, and the cross-family check found no bridge for it. Simon A. A. Kohl, Xiangyu Zhang and Wei Liu stay printed, as decided.
- **Test:** the person-texts test (“no printed name shared by two recorded people”) passes, since “Tom B. Brown” and “Tom Brown” now belong to one person.

## 2. New York Chapter 96 quotations as continuous strings

**Copy read:** the Assembly bill-search page for S8828, the source's own address, retrieved on 2026-11-28 by direct HTTP (SHA-256 `2f1d060ce1c0c5b6438aa29efaab1de34800a28980ebeddd39b64bc9b75c7c87`).

**Method:**

- The page's margin line numbers and page headers were stripped and the line-break hyphens joined.
- Each new passage is the exact span of the copy from the first word of the old quotation to its last. So the span is unchanged and every ellipsis is filled.
- Each passage was then matched letters-only (whitespace, case, punctuation, digits and line-break hyphens ignored) and is at most 700 characters.
- **One exception:** Q11's first passage now runs to the end of its sentence, within the lines its locator already gave (40–45). Cut at “on the same date”, the clause did not say which date.
- **Fresh check date:** 2026-11-28.
- **Notes:** each note keeps its history, says the quotation was abridged until 2026-11-28, and names the words the ellipses had skipped.

**Scope:** ten Laws compared passages (Q01, Q02 twice, Q03–Q05, Q07, Q08, Q11 twice). Two frameworks-to-law records quoted the same two definitions with the same ellipses, so they are re-quoted too: 12 in all.

| Evidence                                           | Locator (unchanged)                                 | Before (words / chars) | After    | What the ellipses skipped                                                                  |
| -------------------------------------------------- | --------------------------------------------------- | ---------------------- | -------- | ------------------------------------------------------------------------------------------ |
| `lc-ev-ny-ch96-q01-1`                              | § 2 (GBL § 1420(10)), p. 3, lines 53–55             | 25 / 174               | 29 / 199 | line numbers and “together with its affiliates”                                            |
| `lc-ev-ny-ch96-q02-1`                              | § 2 (GBL § 1420(9)(a)), p. 3, lines 46–47           | 17 / 109               | 17 / 107 | line numbers only                                                                          |
| `lc-ev-ny-ch96-q02-2`                              | § 2 (GBL § 1420(10)), p. 3, lines 53–55             | 25 / 174               | 29 / 199 | line numbers and “together with its affiliates”                                            |
| `lc-ev-ny-ch96-q03-1`, `-q04-1`, `-q05-2`          | § 2 (GBL § 1421(1)), p. 4, lines 14–16              | 22 / 153               | 22 / 149 | line numbers only                                                                          |
| `lc-ev-ny-ch96-q07-1`                              | § 2 (GBL § 1422(3)(a)), p. 6, lines 9–10            | 12 / 82                | 21 / 129 | line numbers and “pertaining to one or more of its frontier models”                        |
| `lc-ev-ny-ch96-q08-1`                              | § 2 (GBL § 1421(3)(a)), p. 4, lines 50–53           | 24 / 168               | 34 / 234 | line numbers and “a substantially modified version of an existing frontier model, a fron-” |
| `lc-ev-ny-ch96-q11-1`                              | § 5, p. 9, lines 40–45                              | 24 / 140               | 69 / 401 | line numbers and “the provisions of”; now to the end of the sentence                       |
| `lc-ev-ny-ch96-q11-2`                              | § 3 (amended § 3 of Chapter 699), p. 9, lines 31–32 | 20 / 106               | 20 / 104 | line numbers only                                                                          |
| `evidence-fl-us-ny-ch96-changes-frontier-model-2`  | § 1 (GBL § 1420(9)(a)), lines 46–48                 | 17 / 109               | 17 / 107 | line numbers only                                                                          |
| `evidence-fl-us-ny-ch96-changes-large-developer-2` | § 1 (GBL § 1420(10)), lines 53–55                   | 25 / 174               | 29 / 199 | line numbers and “together with its affiliates”                                            |

**Example (Q07):**

- **Before:** “shall report any critical safety incident … to the office within seventy-two hours”.
- **After:** “shall report any critical safety incident pertaining to one or more of its frontier models to the office within seventy-two hours”.

**Example (Q08):**

- **Before:** “… deploying a new frontier model or … tier developer shall clearly and conspicuously publish on its internet … website a transparency report”.
- **After:** “… deploying a new frontier model or a substantially modified version of an existing frontier model, a frontier developer shall clearly and conspicuously publish on its internet website a transparency report”.

**Cells:** no proposition, statement or status changed. The full text agrees with each cell's qualification:

- Q01 and Q02 already name revenues “with affiliates”.
- Q07 already says the duty applies to all frontier developers.
- Q08 already gives the trigger as a new or substantially modified model.
- Q11 already reads the two provisions together.

Two qualifications lose a sentence that described the ellipses:

- **Q01** drops “Ellipses in quotes from this record skip omitted words or the printed line numbers.”
- **Q03:** “The same wording is quoted in an earlier record of the dataset, split at the printed line numbers.” becomes “The same wording is quoted in an earlier record of the dataset.”

## 3. Pack cell and check-item codes out of notes

Notes and other text fields no longer name a research-pack cell or a check item. Each keeps its fact; the item-to-record mapping stays in the research files (each pack's cross-family check report and verdicts). The rules apply to these fields and nowhere else:

- evidence notes;
- claim statements, qualifications and time notes;
- source version and reuse notes and word-count bases;
- entity descriptions.

IDs, locators, quotations, titles and addresses are never touched. Changed fields: 3,901 evidence notes, 43 claim qualifications, 12 claim time notes, 35 source version notes, 1 word-count basis, 3 entity descriptions. No locator, quotation, date, statement or proposition changed: the changed paths were listed against the before-snapshot.

| Rule                | Replacements | Form removed                                                                                    |
| ------------------- | -----------: | ----------------------------------------------------------------------------------------------- |
| r1-cell             |          268 | “, cell ny-ch96:Q13” after the pack name                                                        |
| r2-paren            |        3,890 | “, item …” inside a parenthesis that names a check, a date, a report or an adjudication         |
| r2b-second-report   |            1 | a second “….md, item 3” in the same parenthesis                                                 |
| r3-paren-semicolon  |           19 | “(item A030; …” after a check, keeping what follows                                             |
| r4-paren-alone      |           43 | “(item 9)”, “(check item 13)”, “(item HP-F001)” after a check in the same sentence              |
| r5-sentence-colon   |            3 | “Cross-family check item 106: …” → “Noted by the cross-family check: …”                         |
| r6-sentence-alone   |            1 | “Cross-family check item 106.” where the next sentence states the check                         |
| r7-two-items        |            4 | “(item A55 for P2, A56 for P3)”                                                                 |
| r8-after-sentence   |            1 | “(item 105).” after a full stop                                                                 |
| r9-set-asides       |            1 | “(re-search (check item 13 set-asides);” → “(re-search of the check’s set-asides;”              |
| r10-bare-codes      |           49 | bare “(K047)”, “(HP-C001)”, “(HP-D001, HP-D002)” in a check, admission or adjudication sentence |
| r11-bare-codes-lead |            1 | “(HP-A010, agreed by the check)” → “(agreed by the check)”                                      |
| r12-code-with-stop  |            1 | “admission (K002.).”                                                                            |

**Before and after**, examples:

- **Laws compared cell code.**
  - Before: “Candidate pack passage, laws compared (research/laws-compared), cell il-aisma:Q01. The quotation (16 words) …”
  - After: “Candidate pack passage, laws compared (research/laws-compared). The quotation (16 words) …”
- **Key papers check item.**
  - Before: “A cross-family machine check (2026-10-30, item A072) transcribed the printed name from the byline blind.”
  - After: “A cross-family machine check (2026-10-30) transcribed the printed name from the byline blind.”
- **Held persons check item.**
  - Before: “A cross-family machine check (2026-11-27, item HP-B007) re-read the admitted credits blind and agreed.”
  - After: “A cross-family machine check (2026-11-27) re-read the admitted credits blind and agreed.”
- **Chinese labs, bare code.**
  - Before: “The cross-family check (K061) read this definition.”
  - After: “The cross-family check read this definition.”
- **Held persons adjudication.**
  - Before: “Adjudication of 2026-11-27 (HP-C001): the check found the role in …”
  - After: “Adjudication of 2026-11-27: the check found the role in …”
- **Report path kept.**
  - Before: “(research/reads-2026-11-07/codex-report.md, item 3)”
  - After: “(research/reads-2026-11-07/codex-report.md)”
- **Source version.**
  - Before: “Read by the cross-family check on 2026-10-30 (item A001); not read again at admission.”
  - After: “Read by the cross-family check on 2026-10-30; not read again at admission.”

**Left alone, because they are the documents' own numbering:**

- the items of Anthropic's RSP and OpenAI's Preparedness Framework;
- “AGI Ruin” items;
- the Llama acceptable-use items;
- the Korean AI Basic Act's items;
- SEC “Item 5.02”;
- Internet Archive item names;
- proposition and question codes that are part of the data model (Y02, Q11).

“The person was not among the cross-family check’s 150 items …” is a count, not a code, and stays.

**Coverage against the inventory:** the quotation basis record counted 268 cell notes and 3,539 item notes. The rules found the 268 cell codes, and 3,796 evidence notes with an item code. The held persons admission added its notes after that inventory. A further 49 bare codes (Chinese labs “K…”, held persons “HP-…”) are outside the word “item”.

**Operating guide:** one sentence in step 4 (Admission): notes name a check in plain words, with its date and report path, or “read by the preparer only”, never by a pack cell or check-item code; the mapping stays in the research files.

## Checks

- `pnpm tsx scripts/corrections-2026-11-28.ts --check`: stored records match the map; run after each part.
- `pnpm -s validate:data`: valid (2,806 entities, 10,192 claims, 2,648 sources, 13,314 evidence).
- `pnpm release 0.43.5 --check`: reproduces byte for byte.
- `pnpm docs:coverage`: the coverage block in `docs/development.md` was regenerated. `pnpm question:gaps`: `review/essay-starter-gaps.md` was regenerated, because it carries the dataset date.
- **Focused unit tests:** each run passed.
  - `person-texts`, `people-index`, `transactions` and `versions` (29 tests);
  - `law-comparison`, `quotation-assessments` and `framework-provisions` (36);
  - the ten `src/editorial` test files with `framework-evidence`, `quotation-assessments`, `person-texts` and `china-labs-3-admission` (85).
- Prettier and ESLint on the changed files; `pnpm check:privacy` passed before each push.
- `pnpm build` and the browser suite: see [Build and browser suite](#build-and-browser-suite).
- The whole unit run is left to the pull request's Actions run (PR 211 rule).
- **PR 213's first Actions run** (46170295230) failed two frozen totals in `src/domain/research-path.test.ts` (156 became 158, 181 became 183); the other 1,016 tests passed. The cause is the two new Tom Brown credits: he is a person of both the Anthropic and the OpenAI dossiers, which take their people's authorship, as they already did his 2022 key-papers credits. That inclusion is correct, and the path's principal selection is unchanged. As the file does for earlier authorship admissions, the frozen totals now leave this branch's added claims out (`keyPaperRows`). The file then passed locally (7 of 7).

### Build and browser suite

On `5d09a57f` (the data as released): `pnpm build` passed, with every page within its budget. `pnpm test:browser` passed 406 of 406 (15.2 min, installed Edge against the production preview). A first build on `cdc05365` had stopped at `tsc` on two type errors in the new script, fixed in `5d09a57f`.

## Open questions

1. **The plain form keeps the date, not the report path.**
   - Most rewritten notes already name their pack (“Candidate pack passage, laws compared (research/laws-compared)”), and the pack folder holds the check report. So the code was dropped and the date kept, as the I22 correction and the re-quoted Q13 note had done.
   - 81 notes name no research path: 76 people-collection notes (`pp-ev-…`), 3 Laws compared and 2 technical history notes. For those, a reader finds the check by date.
   - The operating guide asks future admissions to add the report path.
   - _Recommendation:_ leave the existing notes as they are. If the maintainer wants the path in every note, a short follow-up can append it from a table of packs and check dates.
2. **Two frameworks-to-law locators name the wrong bill section.**
   - `evidence-fl-us-ny-ch96-changes-frontier-model-2` and `…-large-developer-2` give “Bill text, § 1 (GBL § 1420(…) as re-added)”. In the page, § 1 is the legislative findings and § 2 re-adds Article 44-B, as the Laws compared locators say.
   - Not changed here: the task changes no locator.
   - _Recommendation:_ correct “§ 1” to “§ 2” in both, in the next correction.
3. **Reader-facing text still has check-item numbers.** `src/reading/technical-history.ts` prints “A cross-family machine check (item 12) searched again, blind, …” in 16 earliest-located notes. That is interface text, not data, and changing it would move this branch to the full tier. _Recommendation:_ the same rewrite (“A cross-family machine check searched again, blind, …”) in the next interface or reading session.
4. **The before-snapshot is large** (about 4.9 MB), because part 3 touches 3,901 evidence rows. No limit applies to review files. _Recommendation:_ none needed.

## Maintainer decisions

2026-11-28: "Merge 213, as rec." Open questions 1–4 as recommended
(`review/decisions/answers-2026-11-28.md`).

## Next step

The planning thread opens the pull request and reads its Actions run; the maintainer merges.
