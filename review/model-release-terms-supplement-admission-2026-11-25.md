# Model release terms, Pack 1 supplement: admission (2026-11-25)

Admission record for the Pack 1 supplement of "Model release terms, edition by edition" ([`research/model-release-terms/pack-1-supplement/`](../research/model-release-terms/pack-1-supplement/README.md); review note [`model-release-terms-supplement-2026-11-25.md`](model-release-terms-supplement-2026-11-25.md); adjudication and maintainer decisions in [`model-release-terms-supplement-adjudication-2026-11-25.md`](model-release-terms-supplement-adjudication-2026-11-25.md)). Branch `claude/vigilant-knuth-01ba46`, from `main` at `f6347c09` (v0.42.0 with PR 204), into which the adjudicated pack at `e339777d` (branch `claude/release-terms-supplement-bc45f8`) was merged unchanged (`aaa930d7`). Release **v0.42.1** (patch: additions within an existing collection and a note correction; no schema change).

- **Prepared by:** Claude (pack, same-family audit, adjudication). **Cross-family check:** OpenAI Codex, 2026-11-25, blind on a sealed brief, every cell. **Decisions:** the maintainer, 2026-11-25, "all as rec." on adjudication decisions 1–6. **Admitted by:** a Claude session.
- **Status:** every new record is a seed (`editorialState: seed`) with machine-checked evidence; no human review.
- **Mechanics:** Pack 1's script, [`scripts/model-release-terms-admission.ts`](../scripts/model-release-terms-admission.ts), now takes `--pack supplement` (one run, both parts' steps, on existing predicates) and reads the authored map [`model-release-terms-supplement-map-2026-11-25.json`](model-release-terms-supplement-map-2026-11-25.json): names, short names and version labels; three description overrides for the regions policy and two description notes; aliases; roles and developers of the six sources that belong to no text; 12 text edits that remove internal wording; and the four corrections of decision 5 (`admittedEdits`). It keeps every stop of Pack 1's admission (adjudicated pack: 5 texts, 51 cells, 8/2/41; verification without problems; quotations matched and within 50 words; reader text without pack codes; one cell per text and applicable question; absences with their search in the primary expression; quotation limits per source and per edition; no idle map entry) and adds two: the collection must list the texts of both packs, and each correction must apply exactly once to an admitted claim.
- **Before-snapshot:** [`model-release-terms-supplement-before-2026-11-25.json`](model-release-terms-supplement-before-2026-11-25.json) (base `aaa930d7`, whose data is `main` at `f6347c09`), first in the chain in `src/editorial/historical-views.ts`, and in `transactions.test.ts` and `versions.test.ts`. Pack 1's two `--check` runs revert it first, so all three runs reproduce their stored records.

## What was admitted

| Kind                                        | Added | Note                                                                                                                                                       |
| ------------------------------------------- | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Documents (versioned)                       |     5 | 3 policy editions (subtype "Usage policy"), 2 qualifying statements; one existing family extended, two new                                                 |
| Sources                                     |    33 | 27 expressions of the texts (captures, live pages, one PDF); 6 pages about the texts: two Anthropic posts, two Help Center captures, two xAI product pages |
| `published`                                 |     5 | 2 by issue date, 2 by effective date (version history; decision 3), 1 by announcement                                                                      |
| `supersedes_document`                       |     2 | Anthropic's version history and the page's address                                                                                                         |
| `changes_from`                              |     4 | 2 from Anthropic's posts (explicit), 2 compared from the texts (inferred, `document_comparison`)                                                           |
| Release-terms cells (`states_provision`)    |    10 | 8 stated, 2 partly; 7 cells marked paraphrased                                                                                                             |
| Release-terms cells (`provision_not_found`) |    41 | Each with its search                                                                                                                                       |
| Evidence                                    |    89 | 26 quotations, 63 paraphrases (41 of them the search scope of an absence)                                                                                  |

Cells by question (stated / partly / not found): Q01 3/0/2; Q03 0/0/3; Q08 0/0/3; Q09 0/0/3; Q11 0/0/5; Q12 2/0/3; Q13 0/0/5; Q14 0/2/3; Q15 3/0/0; Q16 0/0/3; Q17 0/0/5; Q18 0/0/3; Q19 0/0/3.

Against v0.42.0: 189 added, 5 changed, 0 removed. The 5 changed are the four Anthropic Q15 cells (below) and the collection "Model release terms compared", now version 2. Totals at v0.42.1, as `pnpm release` generated them: schema 2.36; 2,560 entities, 8,941 claims, 11,878 evidence, 2,522 sources, 25 collections.

### The texts and the collection

- **OpenAI, "Bringing ChatGPT to GenAI.mil"** (post of 2026-02-09) joins the column of OpenAI's statements on national-security and government use, after the posts of 2024 and 2025.
- **Anthropic Supported Regions Policy**, a new policy column between the Usage Policy and the government statements (supplement open question 1): the page headed "Supported countries and regions" (effective 2023-05-12, the version history's first entry; open question 2), the edition effective 2025-09-04 and the edition effective 2026-11-12. The 2023 and 2025 editions are dated by effective date only (decision 3); the 2026 edition is issued 2026-10-08 (Anthropic's post) and effective 2026-11-12 (printed).
- **xAI, "Announcing xAI for Government"** (post of 2025-07-14), a new statements column. Its first title, "Announcing Grok for Government", is an alias, and the description records the renaming (open question 6).
- The two Help Center captures listing Claude.ai locations (2023-10-12, 2024-04-24) are context sources, not editions (decision 4). They carry no `documentId`.
- The collection (`src/reading/release-terms-frame.ts`, `release-terms.ts`) has 17 columns and 47 texts. "How we searched" now says how the three texts were found and checked, the scope and retrieval dates run to 2026-11-25, and the list of known gaps is empty: the page omits the "Known to be in scope and not yet read" block when there is none (`src/ui/ReleaseTerms.tsx`).
- **Cross-family coverage** is in each record's first evidence note, as in Pack 1. The check read every cell of the supplement blind; the three cells on which it differed (OpenAI and xAI Q14, Anthropic 2025 Q03) say that it read them differently and that the maintainer decided them on 2026-11-25. The two texts whose date kind it disputed (Anthropic 2023 and 2025) say the same of their dates.

### Decision 5: correction to four admitted Anthropic cells

A note-only correction. Each qualification gains one sentence after the cell's note naming the Supported Regions Policy edition, and a dated correction line, following the dataset's "Corrected <date>: …" practice. No status, statement, date, evidence or ID changes; all four stay partly. The rows as they were are in the before-snapshot.

| Record                                          | Sentence added                                                                                                                                                              |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rt-cell-anthropic-usage-policy-2024-06-06-q15` | The policy links no list; Anthropic's separate list then in force was its Supported Regions Policy in the edition effective 2023-05-12 ("Supported countries and regions"). |
| `rt-cell-anthropic-usage-policy-2024-06-26-q15` | As above.                                                                                                                                                                   |
| `rt-cell-anthropic-usage-policy-2025-09-q15`    | The policy links that page at anthropic.com/supported-countries, which on 2025-09-15 served the Supported Regions Policy in the edition effective 2025-09-04.               |
| `rt-cell-anthropic-usage-policy-2026-11-q15`    | The policy links that page, which on 2026-11-12 led to the Supported Regions Policy in the edition effective 2026-11-12.                                                    |

Each then reads "Corrected 2026-11-25: the sentence naming the regions edition was added; the status is unchanged." The editorial policy also asks a correction to update evidence and check dates; the cells' evidence was not re-read, so their check dates are left as they were.

## Held and not admitted

- **Silent edits.** As in Pack 1, the texts' silent-edit records (the regions lists' additions and removals, the 2023 page's separate API and Claude.ai lists from 2024, xAI's renaming) stay in [pack.md](../research/model-release-terms/pack-1-supplement/pack.md). Two reach the records: the xAI renaming, as an alias and a sentence of the description, and the 2026 page's printed "Effective May 12, 2026" of mid-October 2026, in its date note.
- The pack's omissions, and the list counts of the regions-page captures in [`regions-lists.json`](../research/model-release-terms/pack-1-supplement/regions-lists.json), stay in the pack.
- No `readWith` link from the Usage Policy cells to the regions editions (decision 5's alternative, which would need a schema change).

## Changed from the pack

| What                                           | Change                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Internal wording (12 records, map `textEdits`) | "the supplement's cross-family check" becomes "the cross-family check" in the date bases of two texts and two `published` records, two Q14 notes and two Q03 set-aside reasons; tool names (`tools.mjs`, `regions-lists.mjs`) and a record code ("…-ownership-text") removed from two premises and one summary; one source title's "the Pack 1 checker" becomes "the cross-family check of 2026-11-24". |
| Evidence notes                                 | They name the supplement folder and the cross-family check, not the pack's record IDs or the check's item numbers.                                                                                                                                                                                                                                                                                      |
| The 2025 regions edition                       | Alias "Supported countries & regions", the heading its page carried until 2026.                                                                                                                                                                                                                                                                                                                         |

No status, date, passage or change record differs from the adjudicated pack.

## Changed outside `data/`

- `scripts/model-release-terms-admission.ts`: `--pack supplement`; later snapshots reverted before an earlier admission is checked; map fields `kinds`, `descriptionNotes`, `aliases`, `sourceRoles`, `admittedEdits`; edits to texts and sources; the supplement's check-report format (agreement per item, change and cell).
- `src/reading/release-terms-frame.ts` (two columns, one text, version 2), `src/reading/release-terms.ts` (labels, groups, "How we searched", limits, known gaps), `src/ui/ReleaseTerms.tsx` (no gaps block when empty).
- Tests: `src/domain/release-terms.test.ts` and `tests/browser/release-terms.spec.ts` (frozen counts of texts, cells and CSV rows, now both packs; the known-gaps test now expects none), `transactions.test.ts`, `versions.test.ts`; `src/editorial/historical-views.ts`.
- `docs/development.md` (coverage block, `pnpm docs:coverage`); `release/CHANGELOG.md`, `release/v0.42.1/`; `docs/backlog.md` (R17, R17a done, I25).

## Budgets

From the full-tier build of this branch (gzip level 9, KB of 1,000 bytes). "Before" is `main` at PR 204 as measured in [`release-terms-table-2026-11-25.md`](release-terms-table-2026-11-25.md) (exact bytes, base plus the table); `main` was not rebuilt.

| Page type     | Before (PR 204) | This branch |  Change |  Limit |
| ------------- | --------------: | ----------: | ------: | -----: |
| Release terms |        292.0 KB |    298.1 KB | +6.1 KB | 300 KB |
| Year          |        395.9 KB |    397.4 KB | +1.5 KB | 400 KB |
| Dossier       |        353.1 KB |    354.2 KB | +1.1 KB | 360 KB |
| Start page    |        101.5 KB |    101.5 KB |       0 | 115 KB |

The other page types are well inside their limits (Search 266.2 of 275 KB, By author index 243.7 of 250 KB, Laws compared 326.0 of 350 KB). `dist/`: 16,053 files (budget 18,000); 11,515 pages. Every page is within its limit and no limit was raised. Year grows because `/year/2025` carries the two 2025 texts' records (xAI's announcement and the 2025 regions edition, with their cells). Dossier grows because `/dossier/openai` carries OpenAI's GenAI.mil post. Release terms grows by five columns and 51 cells. The headroom left is 1.9 KB on Release terms, 2.6 KB on Year and 5.8 KB on Dossier.

## Checks

| Check                                                                                                                  | Result                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `model-release-terms-admission.ts --pack supplement`, then `--check`; Pack 1 `--part 1 --check` and `--part 2 --check` | Stored records match (all three)                                                                                                                                                                                                                                                                                                                                                                          |
| `pnpm -s validate:data`                                                                                                | Valid: 2,560 entities, 8,941 claims, 2,522 sources, 11,878 evidence                                                                                                                                                                                                                                                                                                                                       |
| `pnpm release 0.42.1`, then `--check`                                                                                  | 189 added, 5 changed, 0 removed; reproduces byte for byte                                                                                                                                                                                                                                                                                                                                                 |
| `pnpm docs:coverage`                                                                                                   | Coverage block updated                                                                                                                                                                                                                                                                                                                                                                                    |
| `pnpm check:changed` (full tier, every release rebuilt)                                                                | Prettier, ESLint and types passed. Unit tests: 1,156 passed, 3 failed, all frozen before this admission: two `research-path` dossier counts (fixed by setting the supplement's records aside, as for Pack 1) and the dated header of `review/essay-starter-gaps.md` (`pnpm question:gaps`). The two files then passed (19 tests). The run stops at a failed step, so its remaining steps ran on their own |
| `pnpm build` (with budgets)                                                                                            | Passed; budgets as above                                                                                                                                                                                                                                                                                                                                                                                  |
| `pnpm check:privacy`                                                                                                   | Passed                                                                                                                                                                                                                                                                                                                                                                                                    |
| `pnpm test:browser` (Edge, production preview)                                                                         | 405 passed, 1 failed (23.9 min): the release-terms known-gaps test, edited here, matched "GenAI.mil" in 27 places once the post is a column. Pointed at the "How we searched" sentence; `release-terms.spec.ts` then passed (9 tests, including 1,440 and 390 px with axe and the console, and without JavaScript)                                                                                        |

The page was not opened by hand beyond the browser suite; the only interface change is that the known-gaps block is left out when the list is empty.

## Open questions, with recommendations

1. **Release terms page budget before Pack 2.** The page is at 298.1 of 300 KB, so Pack 2 (licences, R17b) cannot be admitted without finding room first. _Recommended:_ find room in the interface session for backlog I25 (the table once licences land), before Pack 2 is admitted. Follow the operating guide's steps: load the text-by-text list or the cell text with the page's slice rather than its bundle, and show each family's latest edition by default. Do not raise the limit. **Needs your OK** on doing I25's room-finding before Pack 2.
2. **Year and Dossier headroom.** Year is at 397.4 of 400 KB and Dossier at 354.2 of 360 KB. Under decision 3 of 2026-11-25, the next data branch that grows either must find room first. _Recommended:_ make that a small interface task now (backlog I8: the collection kinds still shipping whole text in shared code), rather than leave it to the next data branch. **Quick: OK the recommendation.**
3. **The correction line in the four Anthropic Q15 cells.** Each qualification ends its added sentence with "Corrected 2026-11-25: the sentence naming the regions edition was added; the status is unchanged.", as earlier corrections in the dataset do. _Recommended:_ keep it. The alternative is the sentence alone, with the correction recorded only in this note, the snapshot and the release. **Quick: OK the recommendation.**
4. **Check dates of the corrected cells.** The editorial policy asks a correction to update evidence and check dates. The correction adds a note from the supplement's records; it re-reads no passage of the Usage Policy. _Recommended:_ leave the evidence check dates unchanged, so that a date never claims a reading that was not made. **Quick: OK the recommendation.**

## Maintainer decisions

Open questions 1–4, answered on 2026-11-25: "all as rec." The I25 room-finding comes before Pack 2. The I8 room-finding is a small interface task now. The correction line stays. The check dates stay unchanged.

## Next step

The planning thread reviews the branch (`git merge-tree` against `main`, `validate:data`, `release 0.42.1 --check`, a read of the diff and this note) and opens the pull request. Then Pack 2 (R17b), after the room-finding of question 1.
