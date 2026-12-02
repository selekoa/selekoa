# Budget room: release terms, Year and Dossier (2026-11-26)

Interface record for backlog I25 (release terms: latest editions by default)
and I8 (reader text out of shared code): the room-finding the maintainer
asked for on 2026-11-25, before Pack 2 of the release terms and before the
next data branch that grows Year or Dossier
([supplement admission](model-release-terms-supplement-admission-2026-11-25.md)
§ Budgets, § Maintainer decisions). `data/` is unchanged; no release; no
limit raised and no check changed.

- **Branch:** `claude/affectionate-pike-816258`, from `origin/main` at
  `fedf7f1f` (v0.42.1). No PR, no merge.
- **Prepared by:** Claude family, one session.

## Sizes

Exact gzip-9 bytes from the budget code's own `pageWeights`, `main` at
`fedf7f1f` built in this worktree against this branch's final build. "Room"
is the limit less the size.

| Page type     | Before (code + slice)       | After (code + slice)        |  Change | Limit  | Room    |
| ------------- | --------------------------- | --------------------------- | ------: | ------ | ------- |
| Release terms | 298,111 (244,015 + 54,096)  | 259,715 (229,371 + 30,344)  | −38,396 | 300 KB | 40.3 KB |
| Year          | 397,383 (234,468 + 162,915) | 381,957 (219,039 + 162,918) | −15,426 | 400 KB | 18.0 KB |
| Dossier       | 354,175 (235,771 + 118,404) | 338,740 (220,335 + 118,405) | −15,435 | 360 KB | 21.3 KB |

Every other workspace page also lost about 15.4 KB of code (the shared
change below), except Collection (−13.1 KB), Compute guide (−10.8 KB) and
Guide (−5.6 KB), which now load their own reader text with their page. The
start page grew by 43 bytes (the address check for `?edition=` on release
terms; 101.6 of 115 KB). Every budget passes. Search: 250.7 of 275 KB (was 266.2); By author
index: 228.2 of 250 KB (was 243.7); Laws compared 310.6 of 350 KB.

## What moved where

### 1. Release terms: a column per family (I25)

The approach the maintainer approved on 2026-11-25: each family's latest
edition by default, the earlier ones a click away, and the cell text loaded
with the page's slice only for the texts shown.

- **The table** has 17 columns, one per document family, each showing its
  latest text (`releaseTermsView` in `src/domain/release-terms-view.ts`;
  `src/ui/ReleaseTerms.tsx`). Header rows as before: developer, then family,
  then the text shown with a link to its document page.
- **Earlier editions** sit behind "Choose editions (n chosen)", the control
  Compare frameworks already uses for the same job: a panel with one select
  per family that has more than one text (13 of 17). Choosing one puts
  `?edition=<id>` in the address (at most one per family, in the table's
  order; `src/domain/deep-links.ts`), and the page loads the whole records,
  as Laws compared does for New York and Colorado. A status line under the
  controls says "Each column shows its family’s latest text. Each question’s
  page and the CSV file give every text.", or names the earlier texts shown.
- **The list below the table** gives the texts the table shows ("Every cell
  of the texts shown as a list, text by text, …"); the phone layout on the
  table's page does the same. The eyebrow still counts 47 texts.
- **Unchanged:** the 13 question pages (every text, family by family, oldest
  first; their built HTML is identical to `main`'s), the CSV file (byte for
  byte identical: 47 × 13 rows from the same view with `every: true`), the
  routes, and Laws compared (`src/ui/QuestionComparison.tsx` gains three
  optional props, `listTexts`, `questionTexts` and `count`, whose defaults
  are the old behaviour; its pages are identical).
- **Why the slice shrank:** the view reads cells only for the texts shown
  (`every: false`), so the table page's slice holds 17 texts' cells instead
  of 47 (54.1 → 30.3 KB; the claims' search reasoning and notes were 24 KB of
  it). Pack 2's licence editions will add to the slice only their latest
  editions' cells.

### 2. Reader text out of shared code (I8)

Shared code (every page's download) carried the whole text of nine reading
modules in one chunk (`question-starter-*.js`, 35.7 KB gzip). Seven are now
split as propositions are: shared code reads **frames** (identity and the
records each collection selects), and each page computes its view from the
**whole** collection, which loads with its own code.

| Collection                                   | Frame (shared)                         | Whole (page, search, release)                          |
| -------------------------------------------- | -------------------------------------- | ------------------------------------------------------ |
| Question starter "Frameworks, commitments …" | `src/reading/self-governance-frame.ts` | `self-governance.ts`, `QuestionStarter.tsx`            |
| Control structures (OpenAI, Anthropic)       | `control-structures-frame.ts`          | `control-structures.ts`, `ControlStructure.tsx`        |
| External commitments                         | `commitments-frame.ts`                 | `commitments.ts`, `Commitments.tsx`                    |
| Frontier safety frameworks history           | `frontier-safety-frameworks-frame.ts`  | `frontier-safety-frameworks.ts`, `DocumentHistory.tsx` |
| Guide "Frontier AI frameworks and law"       | `frameworks-and-law-frame.ts`          | `frameworks-and-law.ts`, `FrameworksLaw.tsx`           |
| Edition guide                                | `framework-changes-frame.ts`           | `framework-changes.ts`, `FrameworkChanges.tsx`         |
| Compute guide                                | `compute-buildout-frame.ts`            | `compute-buildout.ts`, `ComputeBuildout.tsx`           |

- **The authored files are untouched.** No editorial text moved. The frames
  were generated once from the whole modules by `src/reading/frame-of.ts`
  (which states, per kind, which fields are reader text) and are kept equal
  to them by `src/reading/frames.test.ts`: a change to a collection's IDs or
  selection rules fails that test until the frame is changed too. The
  propositions frames avoid the double entry by having the whole module read
  the frame's fields; that would have meant rewriting seven editorial files.
- **Domain views are generic** over frame and whole (`controlStructure`,
  `commitmentsView`, `documentHistory`, `questionStarterView`,
  `frameworksLawView`, `computeBuildoutView`, `frameworkChangesView`): shared
  code counts and links records from frames; a page's view from the whole
  collection keeps the text. The question starter's reused open questions
  and questions set aside are now `starterQuestions(view, sources)`, called
  by its page and its research-starter export with the whole commitments and
  history.
- **The Workspace** no longer computes these pages' views; it finds the frame
  by ID and passes the ID. Each page computes its view in `useMemo` from
  `repository.data`, as propositions pages do.
- **Search and the release** read the whole collections
  (`src/prerender/searchable-pages.ts`; `src/release/whole-collections.ts`,
  which substitutes whole definitions for the `documents`, `control`,
  `commitments` and `guide` kinds, so release definitions are unchanged).
- **The leak that mattered:** `src/reading/frameworks-and-law.ts` imported
  the whole commitments collection for its document IDs, so splitting the
  commitments alone saved nothing until the guide was split too. The
  operating guide's budget advice now says so.
- **Not split** (still in shared code, backlog I8 updated): the framework
  comparison (about 1 KB of legend, limits and reading) and the research path
  on Anthropic's formation (about 2 KB); search facets still list every
  collection's claims.

### Built pages

All 11,516 built pages were compared with `main`'s build, ignoring hashed
asset tags (`scripts/page-hashes.ts`). Before the introduction was changed
(below), one page differed: `/compare/model-release-terms`, by intent. Year,
Dossier, the guides, control structures, commitments, the history, the
question starter, Laws compared and the 13 release-terms question pages were
identical. The corrected introduction then changes the release-terms page and
its 13 question pages, which show it.

**Introduction corrected.** The page's introduction (`src/reading/release-terms.ts`)
said "Each column is one text … with the editions oldest first", which the
table no longer does. It now reads: "Each column is one developer’s usage
policy or set of statements, grouped by developer, and shows its latest text:
the latest edition of a policy, or the latest statement. An earlier text can
be chosen in its place, and each question’s page gives every text, oldest
first." The rest is unchanged. The introduction is part of the collection
definition, so the next release records it (as PR 204's change did); until
then the release test "the latest release reproduces from the current data"
is skipped, as after any change to the release input. Before this sentence
changed, that test ran and passed: the frames left the release input
unchanged.

## Checks

| Check                                                               | Result                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check:changed` (full tier, every release rebuilt), `2bd29e25` | Prettier, ESLint, types passed. Unit tests: 1,161 passed, 107 files, including "the latest release reproduces from the current data" (the frames leave the release input unchanged). Build with budgets passed. Privacy passed. Browser suite: 405 passed, 1 failed: the new release-terms spec found the edition picker by its label, whose accessible name also holds the option shown                                                             |
| After the fix (selector, and the corrected introduction)            | `release-terms.test.ts`, `reading-first.test.ts` passed; `pnpm build` with budgets passed (sizes above); `release-terms.spec.ts`, `laws-compared.spec.ts`, `question-starter.spec.ts`: 27 passed                                                                                                                                                                                                                                                     |
| Identity                                                            | CSV `/compare/model-release-terms.csv` byte for byte identical to `main`'s; built pages as under "Built pages"                                                                                                                                                                                                                                                                                                                                       |
| New tests                                                           | `src/reading/frames.test.ts` (seven frames equal their whole collections); `release-terms.test.ts` (family columns, a chosen edition, cells read for the texts shown, `?edition=` addresses); `release-terms.spec.ts` (17 columns, the edition panel and address, the list of the texts shown)                                                                                                                                                       |
| Built app at 1,440 px                                               | Release terms: 17 columns, 13 rows, 17 list cards, status line; "Choose editions" opens 13 pickers, choosing Mistral's February 2025 text gives `?edition=mistral-usage-policy-2025-02`, the column and the status line. `/year/2025` and `/dossier/openai` render; a link from the dossier opens OpenAI's control structure with its introduction and open questions. Console: only the analytics beacon's cross-origin errors on the local preview |

## Open decisions, with recommendations

1. **The earlier-edition control.** The brief named Laws compared's model (a
   select per column in the toolbar); with 13 choosable families that is 13
   selects, so the page uses Compare frameworks' "Choose editions" panel,
   which does the same job for many families. _Recommended:_ keep.
   **Quick: OK.**
2. **The list below the table follows the table** (the 17 texts shown, or
   the chosen editions) rather than listing all 47 texts. Listing all 47
   would put every cell's text back into the page's slice and undo most of
   the room; the question pages and the CSV file give every text.
   _Recommended:_ keep. **Quick: OK.**
3. **Frames kept equal by a test, not derived.** Changing a split
   collection's records now means changing its `*-frame.ts` as well; the
   test names the difference. _Recommended:_ accept; revisit only if editors
   find it a burden. **Quick: OK.**
4. **The remaining I8 pieces** (framework comparison, Anthropic formation
   path, search facets) would free about 3 KB on every page and more on
   Search. _Recommended:_ leave for when a page needs it. **Quick: OK.**

## Maintainer decisions

2026-11-26: "Merge 207, all as rec." Decisions 1–4 as recommended
(`review/decisions/answers-2026-11-26.md`).

## Next step

The planning thread reviews the branch; the maintainer merges. Pack 2 of
the release terms (R17b) can start from `main` once this is merged.
