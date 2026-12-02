# Model release terms, Pack 1 supplement: review note, 2026-11-25

A short supplement to Pack 1 of "Model release terms, edition by edition" ([Pack 1 review note](model-release-terms-pack-1-2026-11-24.md), [adjudication](model-release-terms-pack-1-adjudication-2026-11-24.md), [admission](model-release-terms-1-admission-2026-11-24.md)). The cross-family check of Pack 1 found three in-scope texts the pack lacked (its retrieval list, D06–D08). The maintainer decided to leave them out of the Pack 1 admission and add them here, with their own blind check (adjudication decision 5; backlog R17a), before Pack 2 (licences, R17b). The pack is in [`research/model-release-terms/pack-1-supplement/`](../research/model-release-terms/pack-1-supplement/README.md). It reuses Pack 1's questions, criteria, tools and conventions. `data/` is untouched.

- **Prepared by:** Claude (Opus 5.5), 2026-11-25, on branch `claude/release-terms-supplement-bc45f8` from `main` at `e540c713` (v0.42.0, after PR 203).
- **Same-family audit:** a fresh-context Claude pass over every cell and record ([audit.md](../research/model-release-terms/pack-1-supplement/audit.md)).
- **Cross-family check:** pending (Codex), blind on a sealed brief; see "Seal" below.
- Nothing here is editorially accepted or human-reviewed.

## What the pack holds

- **5 texts in 3 columns.** OpenAI's post "Bringing ChatGPT to GenAI.mil" (2026-02-09), a qualifying statement in the column of OpenAI's statements on national-security and government use admitted from Pack 1. xAI's "Announcing xAI for Government" (2025-07-14), a qualifying statement and the first in a new xAI column. Anthropic's Supported Regions Policy in three editions, a new policy column: the page titled "Supported countries and regions" (version history: effective 2023-05-12), the version effective 2025-09-04, and the version effective 2026-11-12.
- **51 cells:** 13 for each policy edition, 6 for each statement; 8 stated, 2 partly, 41 not found.
- **31 sources** with address, HTTP status, SHA-256, retrieval date and `documentWords` (two Anthropic posts and two xAI product-page copies carry no text: they are pages about the texts or context). **5 `published`**, **2 `supersedes_document`**, **4 `changes_from`** records (2 from Anthropic's posts, explicit; 2 from document comparison, inferred).
- Mechanical verification ([verification.json](../research/model-release-terms/pack-1-supplement/verification.json)): every quotation matched in its source; every edition within its quotation budget (the largest uses 58 of 88 words); one cell per text and applicable question; every not-found cell has a recorded search and sets aside each matching passage. 0 problems.

## Findings worth knowing now

These are what the texts say, not assessments of them.

- **Anthropic's Supported Regions Policy has three versions**, by its own version history (served with the live page): "Supported countries and regions" effective 2023-05-12, "Supported Regions Policy" effective 2025-09-04, and the current version effective 2026-11-12. The first two have no PDF and no address of their own; their texts come from captures of `anthropic.com/supported-countries`, which now answers HTTP 308 to `anthropic.com/legal/supported-regions`.
  - 2023: a list of 159 places "we can currently support access from", Ukraine excepting Crimea, Donetsk and Luhansk. From May 2024 the page has two lists, for the commercial API and for Claude.ai (161 and 97 places in May 2024; 175 and 174 in July 2024).
  - 2025-09-04: adds a sentence reserving a right not to provide products or services to entities whose majority ownership is attributable to unlisted nations, and widens the Ukraine exception to five regions. Anthropic's post of the same day, "Updating restrictions of sales to unsupported regions", says the restriction covers entities more than 50% owned by companies headquartered in unsupported regions. Nine countries (eight in Africa, and Nicaragua) were added to both lists between the captures of 2026-03-20 and 2026-06-04, and the Democratic Republic of the Congo by 2026-09-30 (185 each).
  - 2026-11-12: one list of the same 185 places for all products; "available only" in the listed places; unsupported use includes physical location, incorporation or headquarters, and majority ownership or control. The wording is served from 2026-10-08, the day Anthropic's "2026 Usage Policy update" post says the page was updated. Captures of 13–16 October print "Effective May 12, 2026" over the same wording, a date in no entry of the version history; from 23 October the page prints Nov 12, 2026.
- **xAI's announcement was renamed.** It was published as "Announcing Grok for Government"; between the captures of 2025-09-09 and 2025-10-12 the three mentions became "xAI for Government". Nothing else changed. It announces custom models for national-security customers, models "soon available in classified and other restricted environments", a Department of Defense contract with a $200 million ceiling (xAI's statement of a ceiling) and purchase through the GSA schedule. It does not mention the Acceptable Use Policy. The page `x.ai/grok/government` is an undated product page and is recorded as context.
- **OpenAI's GenAI.mil post** offers a custom ChatGPT for the Department of War's unclassified work. It says the deployed models support "all lawful uses" and that data processed there is not used to train OpenAI's public or commercial models. It does not name the usage policies. Its wording is unchanged from the first capture (2026-02-09) to 2026-11-25.

## Relation to the admitted Anthropic Q15 cells

Pack 1 admitted six Q15 cells (places and persons excluded) for Anthropic's policy editions (`data/claims.json`):

| Record                                          | Status    | What links to the regions page                                                                                                                                     |
| ----------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `rt-cell-anthropic-aup-2023-07-q15`             | not found | Nothing; the 2023 policies do not mention locations. The regions page already existed (2023-05-12).                                                                |
| `rt-cell-anthropic-aup-2023-09-q15`             | not found | As above.                                                                                                                                                          |
| `rt-cell-anthropic-usage-policy-2024-06-06-q15` | partly    | "persons or entities who are located in unsupported locations", in plain text: no link. The site footer's "Availability" link points to the regions page.          |
| `rt-cell-anthropic-usage-policy-2024-06-26-q15` | partly    | As above.                                                                                                                                                          |
| `rt-cell-anthropic-usage-policy-2025-09-q15`    | partly    | "in violation of our Supported Regions Policy", linked to `anthropic.com/supported-countries`; on 2025-09-15 that address served the version effective 2025-09-04. |
| `rt-cell-anthropic-usage-policy-2026-11-q15`    | partly    | The same words and link; on 2026-11-12 the address led to the version effective 2026-11-12.                                                                        |

The supplement does not change these records. It proposes one correction for its own admission (question 4 below): keep every status, and add to the qualification of the four partly cells which regions edition the Usage Policy edition links or does not link.

## Same-family audit

One fresh-context Claude pass covered every record: 51 cells, 4 change records, 2 supersessions, 5 date records and the texts' date and silent-edit fields ([audit.md](../research/model-release-terms/pack-1-supplement/audit.md)). It set its own status from the sources before opening the pack.

- **No status wrong.** Every quotation matched. Its own status agreed on 49 of 51 cells.
- **Corrected (6):** the count of the xAI renaming (four places, not three); missing silent-edit records on the three Anthropic editions; "forbids" in the 2026 Q15 note, which is not the text's word; a 2026-11-25 redirect cited to a 2026-10-08 capture; one apostrophe; one premise.
- **Uncertain, kept:** Q15 of the 2023 and 2025 editions. The auditor read partly for both; the pack keeps stated for both (open question 3).
- Not checked by the auditor: the redirect, the earliest capture, and the Usage Policy links. The preparer checked the links in Pack 1's cached captures (table above) and the redirect by request.

## Retrieval failures

None. Every live page returned HTTP 200 on 2026-11-25, including both x.ai pages (HTTP 403 to the Pack 1 checker). Every Internet Archive capture requested returned HTTP 200 by direct HTTP (`id_` form), one request at a time with pauses. The in-app browser was not used.

Not found (recorded in the pack's omissions):

- Any capture of `anthropic.com/supported-countries` before 2023-05-12, and any separate Claude.ai list before the capture of 2024-05-10 (earlier captures have one list).
- The exact dates of the list changes: about 450 captures of `anthropic.com/supported-countries` and 128 of `anthropic.com/legal/supported-regions` exist (2023–2026); 27 were read (18 are recorded as sources), so each change is dated only between two captures read.
- The source of the "Effective May 12, 2026" printed in October 2026 captures. The pack records the printed dates as found and makes no inference.
- No search was made for other xAI or OpenAI statements on government use beyond the leads; the brief asks the checker to look.

## Open questions, with recommendations

1. **Kind of Anthropic's Supported Regions Policy.** Anthropic labels the page "Type: Policy, Audience: All users". The 2025 and 2026 Usage Policies forbid access in violation of it and link it. _Recommended: a policy (13 questions) in its own column, subtype Usage policy._ It is not a qualifying statement: it names no government or defence users.
2. **The 2023 page as the first edition.** It is a list under the heading "Supported countries and regions", without the word "policy". The version history counts it as the first version. _Recommended: record it as the column's first edition, as the version history does._
3. **Q15 of the 2023 and 2025 editions.** The 2023 page names the places from which access is supported and three excepted regions of Ukraine, but does not say that use elsewhere is forbidden. The 2025 ownership sentence "reserves the right". _Recommended: stated for both, on the lists and the named Ukrainian regions, with the notes saying what each lacks. Partly is the alternative if a list of supported places without a prohibition is read as weaker than the criterion._ The 2026 edition is stated on any reading ("available only").
4. **Correction to the admitted Anthropic Q15 cells.** _Recommended: no status change, because the Usage Policy itself names no place._ At the admission of this supplement, a patch to the qualification of the four partly records names the regions edition: none linked (2024-06-06, 2024-06-26); the version effective 2025-09-04 (2025-09); the version effective 2026-11-12 (2026-11). The alternative, stated through `readWith`, would need the schema's `readWith` (now licence cells only) to allow a policy read with another policy. That is a schema change for four cells; not recommended now.
5. **Q14 of the two statements.** OpenAI's GenAI.mil post says the models support "all lawful uses" without naming the usage policies; xAI's announcement describes custom models and a purchasing route for government users without naming its policy. _Recommended: partly for both, as maintainer decision 2 of 2026-11-24 set for OpenAI for Government and Claude Gov._ For OpenAI, stated is the alternative if "all lawful uses" is read as other terms for a defence user. The OpenAI Department of War agreement (Pack 1) is stated because it quotes contract language; this post does not.
6. **xAI's renaming.** _Recommended: one edition, read from the earliest capture, with the renaming recorded as a silent edit._ It changes a name, not a status.
7. **Edition boundaries of the regions page.** List changes under one version-history date are recorded as silent edits, not editions (rule 3). No change of status follows from them. _Recommended: as recorded._ An edition per list change would need the 450 captures read and would date nothing the version history does not.

## Seal

Sealed on 2026-11-25 as the [operating guide](../docs/operating-guide.md#sealed-briefs) sets out.

- **Brief branch:** `claude/model-release-terms-supplement-brief`, cut from `origin/main` at `e540c713`. Beyond `main` it adds only `research/model-release-terms/pack-1-supplement/cross-family-brief-2026-11-25/`: `00-start.md` (the prompt), `01-texts.md` (Part A, 5 text items, every applicable question), `02-editions.md` (Part B, 2 items on successive editions), `03-retrieval.md` (Part C) and `seal.json`. No pack, draft, verdicts, audit or review note is on it, and the brief quotes no answer of the pack.
- **Pack branch and commit:** `claude/release-terms-supplement-bc45f8` at `0e92d9f9583f7e382aabf817beba4c803458be1c`.
- **SHA-256 at that commit** (same values in `seal.json`):
  - `cross-family-verdicts-2026-11-25.json`: `ecda47994ca827dd5951c1d6503e4897fbf52af58510d46869e5a91874162f37`
  - `pack.json`: `0e7253116c0072f466e3582f44201b18a96b22dec1b54b7d229394fdf8a0d2fd`
  - `verification.json`: `c83363a3610528facea36c5eeee8035b531b3855f72260f1b5b3fd385643a33a`
- The four brief files on the brief branch are byte-identical to those at the pack commit, and `git merge-tree` of the brief branch with the pack commit is clean, so Part 2's merge has no conflict. The prompt names the pack commit through `seal.json`, because a file cannot name the commit that contains it.
- **Check branch for Codex:** `codex/model-release-terms-supplement-check`.
- **Limit of blindness:** the brief divides the material into the pack's texts and lists each text's captures. That shows where the pack puts the edition boundaries (for example, the last capture of one Anthropic edition and the first of the next). The checker is asked to report wording changes across the copies, so it can dispute a boundary.

## Cross-family check

OpenAI Codex ran the brief on 2026-11-25 on branch `codex/model-release-terms-supplement-check`, completed at `29d1a5d6`. Its report is [cross-family-check-2026-11-25.md](../research/model-release-terms/pack-1-supplement/cross-family-check-2026-11-25.md) (and JSON), and the adjudication is [model-release-terms-supplement-adjudication-2026-11-25.md](model-release-terms-supplement-adjudication-2026-11-25.md). Of 7 items, 3 agree, 4 partly and 0 disagree. Blind cell statuses match on 48 of 51; after comparison, Codex preferred the pack's status on the three that differed.

**Seal, verified from Git** (this replaces "rests on the checker's statement"):

- The three answer commits `845932d8`, `3c379354` and `2e5f63ab` hold no pack file.
- The pack enters in the merge `29d1a5d6`, whose second parent is the sealed commit `0e92d9f9`, after the last answer commit.
- No brief or answer file changed in the merge, and none of the 19 earlier `answers.json` entries was revised.
- The three SHA-256 values match `seal.json`. Breach: none found.

## Checks run

| Check                                                                               | Result                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `build.mjs check` / `build.mjs all`                                                 | 0 problems; 51 cells, 26 quotations matched, every edition within budget                                                                                                                                     |
| Same-family audit (all records)                                                     | 0 statuses wrong; 6 corrections applied; 3 uncertain cells, of which 2 kept (open question 3) and 1 note corrected                                                                                           |
| `pnpm check:changed` (docs tier)                                                    | Passed: Prettier, ESLint, editorial tests (27 files, 356 passed), coverage block, privacy. A first run failed in the test step after the machine slept mid-run (timer 28,760 s); the rerun passed unchanged. |
| `pnpm check:privacy`                                                                | Passed                                                                                                                                                                                                       |
| SHA-256 of the three sealed files at `0e92d9f9`                                     | Match `seal.json`                                                                                                                                                                                            |
| Brief branch contents vs `origin/main`; `git merge-tree` brief branch × pack commit | 5 added files only; merge clean                                                                                                                                                                              |

No build and no browser suite: no application file changed.

## Maintainer decisions

2026-11-25, relayed by the planning thread: **"all as rec."** for decisions 1–6 of the [adjudication](model-release-terms-supplement-adjudication-2026-11-25.md#decisions-for-the-maintainer). That answers this note's open questions as recommended: 1–3 and 6–7 through adjudication decision 6, question 4 through decision 5 and question 5 through decision 1. Decisions 1–4 are applied to the pack by [`adjudication-apply-2026-11-25.py`](../research/model-release-terms/pack-1-supplement/adjudication-apply-2026-11-25.py) (re-verified, 0 problems; no status changes); the adjudication's [Maintainer decisions](model-release-terms-supplement-adjudication-2026-11-25.md#maintainer-decisions) list what changed. Decision 5, the note-only patch to the four admitted Anthropic Q15 records, is made by the admission.

## Next step

The admission of this supplement, in its own session on a branch from `main`, on existing predicates, with the note correction of question 4 (adjudication decision 5).
