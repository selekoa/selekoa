# Model release terms: the comparison table (2026-11-25)

Interface record for backlog I24 (scoping decision 10 of 2026-11-24; the
maintainer's order of 2026-11-25: the table before Pack 2). The Laws compared
page code now takes a question set; "Model release terms compared" uses it
for a real table, a page per question and a CSV file. `data/` is unchanged;
no release.

- **Branch:** `claude/release-terms-table-886dc2`, from `origin/main` at
  `e540c713` (v0.42.0, PR 203). No PR, no merge.
- **Prepared by:** Claude family, one session.

## What changed

### 1. Laws compared, generalised

| New                                     | What it holds                                                                                                                                                                                                                                                          |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/domain/question-comparison.ts`     | Status names (full and short), the reading of a recorded absence's search, a cell's note without the sentences a page states once, the cells of a set's texts (chosen by subject, so slices stay as they were) and the cell resolver: own record, cited record, reason |
| `src/domain/question-comparison-csv.ts` | The cell's CSV columns every set shares (`question_id` … `record`), after the set's own                                                                                                                                                                                |
| `src/ui/QuestionComparison.tsx`         | The page: header and main limit, legend and drawers, layout switch, the table with any number of header rows, a cell opened below its row, the list of every cell, a question's page and its question menu, the copy link and the CSV link                             |

A set gives the page its questions and their numbers, wording and criteria,
legend, column groups and header rows, a cell resolver, a column's name and
header, and a few words (what a column is, the main limit, the list's
summary). Optional parts: a related link, more legend, more "How we
searched", more drawers, controls (Laws compared's version switch), a status
line, a line under a question's criterion, and whether the list and question
pages leave out cells whose question does not arise for the text's kind.

`LawsCompared.tsx`, `law-comparison-view.ts` and `law-comparison-csv.ts` are
now thin: the law columns and their standing records, the version switch, the
four rules for "partly", and the law CSV's own columns. Their exports
(`lawStatusLabels`, `lawSearchRecord`, `lawCellNote`, `columnName`, …) are
kept, as the same objects, so nothing else changed.

### 2. Model release terms compared, as a table

- **The table:** 13 questions by 42 texts. Three header rows: developer
  (Meta, Google, Mistral AI, OpenAI, Anthropic, xAI, Cohere), then each
  developer's policies before its statements, then the editions oldest first,
  each linking to its document page. The order is the frame's, unchanged.
- **Rows:** the questions put to the kinds of text compared (policies and
  statements): Q01, Q03, Q08, Q09, Q11–Q19. The six questions on licences
  alone (Q02, Q04–Q07, Q10) have no row until licences are compared; "The
  questions" drawer names them. The rows follow the frame's kinds
  (`releaseTermsFacetsFor`), so licence rows appear when licence columns do.
- **Cells that do not arise:** a statement's cell on a question put only to
  licences and policies says "Does not apply" in the table and gives the
  reason when opened: "The question is put to licences and usage policies,
  not to statements on government and defence users." Where a question has
  its own reason (the licence questions), that is used.
- **Question pages:** `/compare/model-release-terms/rt-q01` … 13 pages, each
  developer by developer and edition by edition. A question not put to
  statements leaves them out and says so under the criterion. This is the
  "edition-by-edition view of one question across a family" of I24.
- **The per-text index is folded in** as the list below the table ("Every
  cell as a list, text by text, with each text's dates and page"), as Laws
  compared lists its cells; cells that do not arise are left out there, as
  the index left them out. Recommended over keeping the index as a second
  page: the list is the table's keyboard and no-JavaScript equivalent, and a
  second index would repeat 476 cells.
- **Cells now show their search.** A not-found cell lists what was read, the
  terms searched and the passages set aside, as on Laws compared; the index
  showed only a link to the record.
- **CSV:** `/compare/model-release-terms.csv`, one row per text and question
  shown (42 × 13 = 546; 70 of them "Does not apply" with the reason and no
  record). Own columns: `developer`, `terms`, `text_kind`, `text`,
  `text_date`, `text_effective`; then the shared cell columns.
- **Content first:** title, "Main limit:" line, question and introduction,
  the controls, then the closed drawers (statuses, limits, how we searched
  with the known gaps, the questions), then the table. The introduction
  (reader text in `src/reading/release-terms.ts`, recorded whole in
  releases) now describes the table's columns and drops "This page lists
  every cell, text by text."
- **Phones:** below 940 px the page opens on one question, as Laws compared
  does; "All questions" shows the table, which scrolls inside its own box.
- **Routing:** `/compare/model-release-terms/<question>` resolves for the
  questions shown; `?facet=` and `?edition=` stay invalid. The workspace
  opens Laws compared and release terms through one branch.

Also: the release-terms family row is set in sentence case
(`.lc-subgroup-row`), since names of 3 to 9 words in capitals over one column
were hard to read; Laws compared has no second header row.

## Laws compared: identity proof

A baseline was built from `e540c713` in a separate scratch worktree (removed
afterwards) and compared with this branch's build, after masking hashed asset
names:

| What                                                                                    | Result                                                                                                                                                     |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/compare/laws-compared` and its 15 question pages                                      | `<body>` identical byte for byte; `<head>` identical apart from one more `modulepreload` line (the shared page code is now its own file: 43 → 44 preloads) |
| `/compare/model-cards` and its question pages, Compare frameworks                       | identical on the same terms (page titles and descriptions come from the same `pageMeta` code, which this branch touched)                                   |
| `/compare/laws-compared.csv`                                                            | identical byte for byte                                                                                                                                    |
| The 16 Laws compared slices                                                             | identical apart from the `build` field (the entry file's hash)                                                                                             |
| `law-comparison.test.ts` (unchanged), `tests/browser/laws-compared.spec.ts` (unchanged) | passed                                                                                                                                                     |

34 of 34 pages compared are identical in that sense. Not identical by
intent: none. The scratch script is not tracked.

## Budgets

Exact gzip-9 bytes, base `e540c713` against this branch, from the budget
code's own `pageWeights`:

| Page type     | Base    | This branch | Change  | Limit  |
| ------------- | ------- | ----------- | ------- | ------ |
| Start page    | 101,518 | 101,532     | +14     | 115 KB |
| Dossier       | 353,051 | 353,103     | +52     | 360 KB |
| Year          | 395,874 | 395,925     | +51     | 400 KB |
| Laws compared | 324,767 | 325,933     | +1,166  | 350 KB |
| Release terms | 273,126 | 292,004     | +18,878 | 300 KB |

Every limit holds; no limit was raised and no page type was added (question
pages belong to their comparison's type, as for Laws compared). Year and
Dossier still read 395.9 and 353.1 KB in the build's report but grew by
about 50 bytes each: the workspace code now resolves and names the release-terms
question pages (`deep-links.ts`, `pages.ts`, the question filter in
`release-terms-questions.ts`). Three changes cut the first cost of 84 bytes
(Year) to 51; the last bytes move by a few with each build, as minified names
shift: Laws compared and release terms share one workspace branch for
their address and one for their page, and the address resolver one branch.
Release terms grew by 18.9 KB, 15.3 KB of it in its slice: the not-found
cells now show their search (scope, terms, passages set aside), as Laws
compared's do. `dist/`: 15,977 files (base 15,949; budget 18,000): 13
question pages, their 13 slices, the CSV file and the shared page code.

## Checks

| Check                                                   | Result                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check:changed` (full tier, every release rebuilt) | Prettier, ESLint, types passed. Unit tests: 1,154 passed, 2 timed out under load (`search-index`, `search-source`, both whole-dataset files); the runner's own rerun passed both (11 tests). Build with budgets passed. Privacy passed. Browser suite: 404 passed, 2 failed, both in the new `release-terms.spec.ts` (selectors counted the search lines inside cells) |
| After fixing the two selectors                          | `release-terms.spec.ts` and `laws-compared.spec.ts`: 21 passed                                                                                                                                                                                                                                                                                                         |
| New tests                                               | `src/domain/question-comparison.test.ts` (resolver order and failure, search record, note, shared status names); `release-terms.test.ts` (table order, rows by kind, reasons, question pages and addresses, CSV); `tests/browser/release-terms.spec.ts` rewritten for the table (9 tests); `reading-first.test.ts` covers the page's drawer order                      |
| Built app, 1,440 and 390 px                             | Table, a not-found cell's search below its row, a question page and the list; no sideways page scroll at 390 px (the table scrolls in its box, 3,163 px wide); console: only the analytics beacon's cross-origin errors on the local preview                                                                                                                           |
| After the header-row style change                       | `pnpm build` with budgets passed (figures above are from it); identity proof repeated (34 of 34, CSV identical); `release-terms.spec.ts` and `laws-compared.spec.ts` 21 passed; header row inspected at 1,440 px                                                                                                                                                       |

## Open decisions, with recommendations

1. **Year and Dossier, about +50 bytes each.** Both still read 395.9 and 353.1 KB,
   but the brief said they must not grow. _Recommended:_ accept; the bytes
   are the address resolver and page titles for the 13 new pages, which every
   page carries. The alternative is a "find room" step (backlog I8) in this
   interface branch. **Quick: OK the recommendation.**
2. **Licence-only questions have no row or page yet.** _Recommended:_ keep;
   six rows of "Does not apply" in all 42 columns would carry no
   information. They appear with Pack 2's licence columns. **Quick: OK.**
3. **Every text a column** (42 now), rather than one column per family with a
   version switch, as I24 first described. _Recommended:_ keep for Pack 1:
   editions side by side are the point of the collection, and the table
   scrolls in its own box. Revisit with Pack 2 (backlog I25), when licence
   editions roughly double the columns. **Quick: OK.**
4. **The index folded into the list below the table.** _Recommended:_ as
   built. **Quick: OK.**

## Follow-ups

- Backlog I24 removed; **I25** (the table when licences land: width,
  `readWith` shown in licence cells) and **I26** (Model cards compared onto
  the same code; one Markdown starter for all three, I13) added; R17b points
  to I25.
- `readWith` is not shown yet: no Pack 1 cell has it.
