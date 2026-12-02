# Interface: room on the start page, and translations beside quotations (2026-11-19)

Two interface changes under the planning thread's brief of 2026-11-19. Branch `claude/startpage-room-translations-120321` from `main` at d8db39fd (PR 194 merged). No record was added, changed or removed, and no release was cut. Nothing was deployed and no pull request was opened.

## 1. Room on the start page

### What the 114.8 KB was

The start page's budget counts what the page loads before it answers input: the entry script with its static imports and the stylesheet (`src/site/bundle-budget.ts`). The built HTML (4.0 KB gzip for `dist/index.html`) and the page's data are not in it: the start page fetches no slice, and its figures come from a summary compiled into the entry (`virtual:landing-summary`).

Gzip-9 bytes on `main` (d8db39fd), measured from the build and, per module, from a sourcemap build of the same code:

| Part                                                                                                                           |        Bytes |
| ------------------------------------------------------------------------------------------------------------------------------ | -----------: |
| Entry script                                                                                                                   |       98,005 |
| · React and React DOM, with the scheduler                                                                                      | about 73,000 |
| · Summary compiled into the entry (`virtual:landing-summary`)                                                                  |        7,422 |
| ·· of which the people A–Z (516 names in letter groups)                                                                        |        4,917 |
| ·· of which the entries of the 11 propositions collections                                                                     |        1,275 |
| · `src/ui/Hub.tsx` (the start page's hub cards and all three hub pages)                                                        |        5,523 |
| · Modules the hub pages read (comparison, model-card and law questions, China scope note, page titles, people index, versions) |  about 6,900 |
| · The rest (App, site chrome, page loading, records loader, start page, slice reader)                                          | about 13,000 |
| Stylesheet (every stylesheet loads with the first page)                                                                        |       12,607 |
| Shared chunks (JSX runtime, addresses, Rolldown runtime)                                                                       |        4,181 |
| **Start page**                                                                                                                 |  **114,793** |

Per-module figures are each module's generated code gzipped alone, so they add up to slightly more than the chunk.

### Why it was close, and what grew it

The start page imported `Hub.tsx` for its three hub cards, and `Hub.tsx` also held the three hub pages. Every collection that got an entry on a hub added its hand-written card text, and the modules that card read (a facet list, a title module), to the start page. The summary carried two lists that grow with the records: the people A–Z (about 10 bytes gzip per person) and one entry per propositions collection with its hub text (about 115 bytes each). The start page shows neither: its cards need the number of people and the ids of four collections. Its weight went from 107.0 KB (stage c4, 2026-10-31) to 114.8 KB (2026-11-19), about 0.4 KB a day.

### What changed

- **Hub pages are their own page code.** `src/ui/HubPage.tsx` holds the three hub pages; `src/ui/Hub.tsx` keeps what the start page draws (titles, outlines, the three cards and the "Ways in" questions). A hub's code loads when the hub opens, like every other page's (`page-modules.tsx`, `page-files.ts`: `governance`, `ideas`, `institutions`). Pointing at or focusing a link on the start page now fetches the page code the link opens as well as the workspace, so a hub opened from the start page does not wait for it.
- **The lists that grow load with the pages that show them.** `virtual:hub-summary` (`hubSummary` in `src/domain/landing.ts`) holds the people A–Z and each propositions collection's entry. The hub pages and the propositions-by-author pages import it. The start page's summary keeps `people` as a count and `propositions` as ids.

Nothing a reader sees changed: the start page, the hub pages and the by-author pages render the same text and links (the link test and the prerender cover every hub action and person link). The stylesheet was left whole: it loads in one file in the order the pages were written against, and splitting it would change the cascade.

### Measurements

Gzip-9 KB before each page answers input, from `pnpm build` (`scripts/bundle-budget.ts`). Before: `main` at d8db39fd. After: this branch at ea51d129 (`pnpm check`). No limit was changed.

| Page type         | Before | After | Change | Limit |
| ----------------- | -----: | ----: | -----: | ----: |
| Start page        |  114.8 | 100.9 |  -13.9 |   115 |
| Hub               |  237.6 | 240.5 |   +2.9 |   295 |
| About & method    |  251.7 | 243.8 |   -7.9 |   330 |
| Search            |  271.0 | 262.1 |   -8.9 |   275 |
| Explorer          |  285.9 | 277.0 |   -8.9 |   330 |
| Dossier           |  350.7 | 341.8 |   -8.9 |   360 |
| Dossier map       |  355.4 | 346.5 |   -8.9 |   385 |
| Person            |  247.3 | 238.5 |   -8.8 |   295 |
| Document          |  259.1 | 250.3 |   -8.8 |   310 |
| Claim             |  301.2 | 292.4 |   -8.8 |   325 |
| Collection        |  308.2 | 299.3 |   -8.9 |   370 |
| Comparison        |  296.1 | 287.3 |   -8.8 |   520 |
| Model cards       |  293.6 | 284.8 |   -8.8 |   330 |
| Laws compared     |  303.2 | 294.5 |   -8.7 |   320 |
| Predictions       |  260.9 | 252.0 |   -8.9 |   275 |
| People and labs   |  367.8 | 358.9 |   -8.9 |   400 |
| People index      |  329.2 | 320.3 |   -8.9 |   350 |
| Kinds of AI       |  286.6 | 277.7 |   -8.9 |   370 |
| Kinds of AI guide |  285.5 | 276.6 |   -8.9 |   370 |
| Papers            |  337.8 | 328.9 |   -8.9 |   370 |
| Guide             |  342.9 | 334.2 |   -8.7 |   630 |
| Compute guide     |  286.0 | 277.2 |   -8.8 |   340 |
| Propositions      |  339.0 | 330.3 |   -8.7 |   455 |
| Control timelines |  271.3 | 262.4 |   -8.9 |   285 |
| By author         |  292.0 | 289.3 |   -2.7 |   310 |
| By author index   |  243.0 | 240.4 |   -2.6 |   250 |
| Year              |  391.9 | 383.0 |   -8.9 |   400 |
| Years index       |  242.1 | 233.2 |   -8.9 |   305 |

- **The start page** now loads 8 files: the entry (82.3 KB, of which React and React DOM are about 73 KB), the stylesheet (12.7 KB) and six small shared chunks. Headroom: 14.1 KB.
- **Other pages** are about 8.8 KB lighter: the summary's two lists and the hub pages' code left the entry every page loads. The modules that both the hub pages and the workspace read (the comparison questions, model-card and law facets) moved from the entry to shared chunks and still load there.
- **Hub** is 2.9 KB heavier: it loads its own page code (4.8 KB) and the hub summary on top of a lighter entry. The by-author pages load the hub summary too, so they lost less than the others.
- The translation display added about 0.3 KB to the workspace pages; it is inside the figures above.
- The Hub type's modules now include `src/ui/HubPage.tsx`, so its weight is measured as loaded.

### How long it lasts

From 107.0 KB (2026-10-31) to 114.8 KB (2026-11-19) the start page grew about 0.4 KB a day, and 0.2 KB a day since 2026-11-06. Most of that came from what has moved out: a hub card and its modules per collection, an entry per propositions collection, and a name per person.

What still grows on the start page with each addition:

- a propositions collection: its id in the summary and its module path in `page-files.ts`, about 50 bytes;
- a new page type: its loader in `page-modules.tsx` and its line in `page-files.ts`, about 100 bytes, and about 150 more if it is added to "Tools to use" or to a hub card's example questions;
- a person, a record, or a collection on an existing page: nothing (the people count is one number).

At about 100 to 200 bytes per new collection or page, 14.1 KB holds roughly 70 to 140 more: several months at the pace of the last three weeks. If growth stayed at the old 0.4 KB a day, which is unlikely now that its main sources load elsewhere, it would last about five weeks.

Further room without cost to readers, not taken because nothing needs it yet: load the slice reader (`src/domain/slices.ts`, 2.3 KB) only on pages drawn from a slice; give About & method its own stylesheet (`about.css`, 0.7 KB). Splitting the other stylesheets would change the cascade order the pages were written against, and would need a visual check of every page type.

## 2. Translations beside quotations

PR 194's decision 3 (`review/decisions/answers-2026-11-19.md`): the claim and evidence panel did not show an evidence record's `translation` (schema 2.31), so German, Chinese and other translations were repeated in the notes.

- **Where.** The evidence panel (the claim panel beside every page and the claim pages), provision rows (frameworks and law, document pages), the comparison rows and stated contributions on document pages, the laws-compared cells and search results. The framework comparison, the edition-by-edition changes, the model cards and the Anthropic guided reading show quotations from English-language texts only; they have no translated evidence and were not changed.
- **How.** The quotation stays first, as the source words it, and carries its source's language as `lang` (for example `de`, `zh-Hans`), so that browsers and screen readers read it in that language. Selekoa's translation follows, labelled **"Selekoa’s translation, not checked by a person"**, in the interface's sans-serif type and without quotation marks: it is not the source's wording. In the panel the label is an eyebrow over the paragraph; in a row it is a line of its own. The laws-compared page's earlier label "Working translation:" now reads the same. The panel's byline already names the source language ("In German (de)").
- **Style guide.** The label and the order are recorded under Interface conventions (`docs/style-guide.md`).
- **Code.** `src/ui/Translation.tsx` (`Translation`, `quotationLang`, `translationLabel`).

### Notes that repeat a translation

Listed, not edited; the clean-up is backlog D34, for a later admission. 56 evidence records carry `translation` (zh-Hans 31, zh 14, de 6, fi 2, sv 2, da 1).

1. **Six notes repeat the translation word for word** ("Selekoa’s translation: “…”"), all German, from the Philosophy and AI extension: `evidence-pa-q13-weizenbaum-1972-alptraum-computer-1`, `evidence-pa-q13-weizenbaum-1972-alptraum-computer-2`, `evidence-pa-q13-ethikrat-2023-mensch-und-maschine-1`, `evidence-pa-q13-ethikrat-2023-mensch-und-maschine-2`, `evidence-pa-q14-weizenbaum-1972-alptraum-computer-1`, `evidence-pa-q14-ethikrat-2023-mensch-und-maschine-1`. Recommendation: delete that sentence from each note.
2. **28 notes say only that the translation is Selekoa’s and not verified by a person**: the 26 `lc-ev-cn-genai-measures-*` and `lc-ev-cn-labelling-measures-*` records with a translation, and `evidence-fl-cn-gb45438-scope-1` and `-2`. Recommendation: keep. The release exports carry the note and the `translation` column, not the panel's label.
3. **251 records written before schema 2.31 hold a translation only in the note**, so the new display does not show it: 221 quotations and 30 paraphrases (`c3-ev-*` 141, `c2-ev-*` 56, `fl-cn-*` 24, `cpo-*` 26, `aib-*` 4; the pattern "English machine translation, not verified by a person: “…”" and its variants). Recommendation: move each quotation's translation into `translation`, with a check that it translates that quotation, and leave the paraphrases' English where it is.

The lists were made with a script over `data/evidence.json` (6-word overlap between note and translation; "translat" in the note; "translation …: “" in a note without the field).

## Checks

| Check                                                                                                     | Result                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm check` (format, lint, typecheck, 100 test files with 1,101 tests, build with prerender and budgets) | Passed at ea51d129; every budget within its limit (table above)                                                                                                                                                                                                                                                                                                                            |
| `pnpm test:browser` (installed Edge, production preview)                                                  | 396 passed (19.5 min), at ea51d129                                                                                                                                                                                                                                                                                                                                                         |
| `pnpm check:privacy`                                                                                      | Passed                                                                                                                                                                                                                                                                                                                                                                                     |
| New unit tests                                                                                            | `src/ui/Translation.test.ts`: every translated quotation gets its source's non-English `lang`; the panel shows quotation, label and translation in that order (German Ethics Council); an English quotation gets no translation or `lang`. `people-index.test.ts` and `links.test.ts` read the people from the hub summary and check the start page's count                                |
| Adjusted browser test                                                                                     | `laws-compared.spec.ts`: the Chinese cell's quotation carries `lang="zh-Hans"`, and the label reads "Selekoa’s translation, not checked by a person:"                                                                                                                                                                                                                                      |
| App at 1,440 px                                                                                           | Start page: the hub cards read 20 dossiers, 11 collections and 516 people, as before. Pointing at "All of Institutions & people →" fetched `HubPage` and the hub summary; the hub opened in place with the People, A–Z. Claim `pa-q13-ethikrat-2023-mensch-und-maschine`: the German quotation (`lang="de"`) first, then the labelled translation (`lang="en"`), for both evidence records |
| App at 375 px                                                                                             | Start page, the same claim, and document `cn-gb-45438-2025` (provision row: the Chinese quotation with `lang="zh-Hans"`, then the translation line, indented with the quotation): no horizontal scroll (scroll width 375)                                                                                                                                                                  |
| Console                                                                                                   | Only the analytics beacon's CORS errors (`cloudflareinsights.com` allows `http://localhost`, not port 4173); no React or application error                                                                                                                                                                                                                                                 |
| Known flaky unit tests (`hydration`, `search-source`, `search-index`)                                     | Passed in the full run; no rerun needed                                                                                                                                                                                                                                                                                                                                                    |

## Decisions for the maintainer

| #   | Decision                                                                                                                                                                                 | Recommendation                                                                                                                                                                                                |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | The budget comment says a stage that makes a page lighter lowers its limit. Keep the start page at 115 KB, or lower it to about 111 KB (10% above 100.9), and the other limits likewise? | Keep 115 KB and the other limits: the room is what was asked for. Lowering them would put the start page back at the 10% margin that the next pages would use up                                              |
| 2   | The label "Selekoa’s translation, not checked by a person", without quotation marks, after the quotation; the laws-compared page uses it too (it said "Working translation:")            | Accept as built                                                                                                                                                                                               |
| 3   | Search results show the translation under a matched quotation                                                                                                                            | Accept: a reader scanning results in Chinese needs it; it adds one line per translated hit                                                                                                                    |
| 4   | D34: the notes that repeat a translation (§ Notes that repeat a translation)                                                                                                             | In the next admission that touches those records: delete the six German repeats, keep the 28 qualifications, and move the 221 note-only translations of quotations into `translation` with a check per record |

## Merge with main after China IV (planning thread, 2026-11-19)

Merging main after pull request 195 found one fault this branch had not met. The search index did not carry an evidence record's `translation`, so a search that matched a translated quotation showed the translation when drawn from the whole dataset but not when drawn from the static index. China IV's 深度求索 rows are the first such matches among the test queries. `shownEvidence` in `src/domain/search-index.ts` now keeps `translation`. Backlog D33 was taken by China IV, so this branch's item is D34.

| Check                                                                         | Result                                                                                     |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `vitest run --maxWorkers=2` on the merge, before the fix                      | 1,098 of 1,103; search identity failed, four others timed out under load and passed alone  |
| `vitest run search-source.test.ts search-index.test.ts --maxWorkers=1`, after | 11 of 11                                                                                   |
| `pnpm build`, after                                                           | Every budget met: start page 101.0 of 115 KB, Search 262.6 of 275 KB; `dist/` 15,154 files |
| `pnpm check:privacy`                                                          | Passed                                                                                     |
