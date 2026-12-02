# People and labs (2026-11-15)

**Later change.** The page's and exports' wording changed after the blind reader test of 2026-11-16 ("Role announced", "Departure or step-down announced", "Later dated record elsewhere", renamed CSV columns), and release v0.34.0 was regenerated: see [the reader test's adjudication](people-and-labs-reader-test-2026-11-16.md). The text below describes the branch as of 2026-11-15.

The recommended project of the [step-back review of November 2026](../docs/step-back-review-2026-11.md), under the maintainer's answers of 2026-11-15 ([`decisions/answers-2026-11-15.md`](decisions/answers-2026-11-15.md)): a reading page and entry points over the lab genealogy records, a People index, two small fixes (search order, "Appears in") and release v0.34.0. Branch `claude/people-and-labs-b6016d` from `main` at 82018e8; `main` at 10f4a68 (the step-back review, documentation only) merged in before the checks. No record was added, changed or removed. Nothing was deployed.

## What a reader gets

- **`/labs/people-and-labs`**, "People and labs: founders, roles, arrivals and departures". 731 records, one row each, in 56 lab families and one group of other organisations, each a collapsed section opened from a list of the families or by an address `#lab-<family>`. A family's section has, where it has records: founders and founding dates (each credit with the title of its source), roles on record by date, joinings and departures announced by date, and structure, agreements and funding. Each row: the date as stored with its kind (snapshot, interval, event, unknown), the person or subject linked to their page, the relation, the role, the marks of person pages (announced, rests on reporting, reader relay, X syndication), the statement as a link to the claim panel, the source title, and the stated reason collapsed with who stated it. Each family has a link to its dossier, a research starter (Markdown, JSON, bibliography) and its computed limits.
- **By year, across labs.** The same page, second view (`#by-year`): every announced joining and departure in date order under year headings, with a lab-family filter and a choice of joinings, departures or both. One row per record.
- **Next dated record** (decision 2). Beside a departure: the person's earliest role, founder credit or launch at an organisation outside the family left whose date can be on or after the departure, linked, with its date and kind and "gap between the dates: …" in the coarser precision of the two dates. Where the precision leaves the order open (a record dated 2024 beside a departure of 2024-05-14), "the dates do not establish which came first". Undated records elsewhere are listed apart, "not placed before or after". No "moved" and no arrow; the page says once that two records are two records.
- **CSV** `/labs/people-and-labs.csv`, one line per page row in page order, with the next-dated-record and undated-elsewhere columns.
- **`/people`**, the People index: all 516 people A–Z by family name, the number of records naming each, and "Latest dated role on record: …" with its date and kind where a role record is dated. Filters by name and by organisation named in the person's records. No ranking; never "current".
- **Entry points.** Institutions & people hub: a People and labs block above People A–Z, and a link from People A–Z to the People index. Start page "Ways in": "Who is recorded as founding, joining and leaving each AI lab?". Every dossier of an organisation in a lab family: "People and founding: founders, roles, joinings and departures across the lab family →", opening the page at that family.
- **"Appears in"** (small fix 3). Person and document pages list People and labs where it holds their records and the institutional dossiers that hold them (the organisations their records name, with counts); claim pages list the dossiers of the organisations the claim names. "No collection or dossier holds a record…" appears only when nothing does.
- **Search** (small fix 2). People, organisations and other named records are listed before claims, passages and sources (site pages stay first); the filter panel starts folded at every width.

## Design choices

1. **Collection.** Kind `labs`, ID `people-and-labs`, version 1. Its records are every claim whose ID begins `lg-` or `lg2-`: the admissions of 2026-10-17 (472) and 2026-11-01 (253), less one record removed since, plus the five records the first admission held (admitted 2026-10-26) and two added after the audit of 2026-11-02. A unit test ties the collection to both admissions' added lists. Shared code reads only the frame and the claim-ID function (`src/domain/people-and-labs-ids.ts`, `src/reading/people-and-labs-frame.ts`); the families and reader text load with the page (`src/reading/lab-families.ts`, `src/reading/people-and-labs.ts`).
2. **Families.** Pack 2's list, which extends pack 1's. The Amazon AGI SF Lab is in both packs' lists (Adept's and Amazon's family); it is Amazon's here, and the family pack 1 called "Adept and the Amazon AGI SF Lab" is "Adept". Two units with no record (`facebook-company`, `codeium`) are left out. A record about a person belongs to the family of the organisation it names; an organisation's record to its own family, else the other party's. Each record is in one family; six agreements and an investment between two families sit with the subject's family.
3. **Next dated record.** Computed from the person's stored `held_role`, `co_founded` and `launched` records (any collection), never from departures. Of 81 departures, 24 have a next dated record; one of those has an open order. Gap units follow the coarser precision (days, months, years). The rule is in `nextDatedRecord` with unit tests for the open-order and before-the-departure cases.
4. **Rows, CSV and starters from one function** (`peopleAndLabsRows`). A unit test renders the page as the build does and checks it lists the CSV's records in the CSV's order; it caught a sort mismatch in the "other organisations" group, fixed.
5. **Page data.** The page's slice holds what it reads (137 KB gzip-9 before packing): statements, time notes, roles, the evidence fields the marks read and source titles. A first version fell back to the whole relation core because the undated records named beside departures were read by relation fields only; they are now marked as selected. The People index's slice holds the relation fields of the 1,514 records that name a person, for the counts.
6. **Row marker.** The statement link carries the row marker (`data-claim-id`), so a claim page's link to the collection opens the family and the claim at its row.
7. **Build order.** The two new pages are built after the year pages. Placed earlier, they changed which pages a build worker drew before `/stances`, and that page's slice gained the hubs' 120 framework records (+7 KB) through a value computed once per worker. Recorded here as a fragility of slices, not changed.
8. **Not done** (out of scope): no new records or people, D4, key papers, kinds of AI, the map, the other small fixes of the step-back review.

## Budgets

Gzip-9 KB before the page answers input (`pnpm build` on the final code); `main` measured on the same machine before any change.

| Page type             | `main` | This branch | Limit |
| --------------------- | -----: | ----------: | ----: |
| Start page            |  112.5 |       113.2 |   115 |
| Search                |  262.6 |       264.9 |   275 |
| Hub                   |  237.3 |       239.6 |   295 |
| Person                |  238.5 |       240.9 |   295 |
| Dossier               |  329.0 |       335.1 |   360 |
| By author index       |  235.5 |       237.8 |   250 |
| Year                  |  370.9 |       377.0 |   400 |
| People and labs (new) |      — |       361.5 |   400 |
| People index (new)    |      — |       316.5 |   350 |

Most page types grew by 2.2–2.6 KB of shared code (the hub block and start-page line, the Workspace views, "Appears in" with dossiers, a chunk split of the record marks). Dossier and Year grew by 6.1 KB: the dossier's code carries the lab families for its link, and both pages' slices carry collection-index entries, where the new collection now appears for the lab records they hold; the split between the two causes was not measured. The two new limits are about 10% above their first measurement; no existing limit was raised. Two structural fixes kept shared growth down: the claim-ID function and the family index moved out of the page's module into a small one (the first build had 5 KB more on every page), and the build-order fix above.

## Checks

Final code: the branch tip after the last fix (a CSS change and the section focus below). The full `pnpm check` ran on the merge of `main` before the browser findings; the checks after them are listed.

| Check                         | Result                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check`                  | Passed after the merge of `main`: format, lint, types, 1,025 unit tests (96 files), build with every page checked from its slice (9,533 pages, none needing the relation core) and every budget within its limit. On the final code: format, lint and types passed again, the People and labs, page and search unit tests (39) passed, and `pnpm build` passed with the budgets below.                                       |
| `pnpm check:privacy`          | Passed (2,782 indexed files after the merge; 2,783 on the final code)                                                                                                                                                                                                                                                                                                                                                        |
| `pnpm -s validate:data`       | Valid: 2,353 entities, 7,170 claims, 2,228 sources, 9,842 evidence records                                                                                                                                                                                                                                                                                                                                                   |
| `pnpm release 0.34.0 --check` | Reproduces byte for byte (after the merge and on the final code). Against v0.33.1: 1 collection added, no record changed                                                                                                                                                                                                                                                                                                     |
| `pnpm docs:coverage`          | Coverage block current at the release                                                                                                                                                                                                                                                                                                                                                                                        |
| Browser suite                 | Installed Edge against the production preview, port 4173 free before and after. First run: 371 passed, 5 failed (four in the new spec, one existing). Fixed (below), then a second full run on the code before the last CSS change: **376 passed (38.1 min)**. On the final build: the new spec and the hubs spec, 10 passed.                                                                                                |
| App inspection                | Production preview at 375 px and 1,440 px: start page, Institutions & people, People and labs (both views, a family opened from its index, from an address and from the OpenAI and Anthropic dossiers), People index, a person page, a claim page, search. No sideways scroll at 375 px after the fixes below. Console: no error from the site's code; only the analytics beacon's CORS refusals on the ad-hoc preview port. |

**What the browser run and the inspection found, and the fixes.**

1. The new spec's selectors matched nested `details` (stated reasons, the starter), and its "no move wording" test read stored role texts, one of which says "she moved to earlier" (Rosie Campbell's role, shown as stored). The spec now selects the family's own `details` and checks the page's own text only.
2. `/people` at 375 px: the organisation filter took the width of its longest option (454 px). Filters may now shrink.
3. The Institutions hub at 375 px: the new People index link did not wrap (2 px over). It wraps now.
4. A dossier's link opened the page but not the family: a page visit drops the address fragment and focuses the section (`src/ui/page-visits.ts`). The family section now opens when it receives that focus.
5. `reader-fixes.spec.ts`, the phone claim-panel test, tapped the sixth search hit, which with people and documents listed first is a document, not a claim. It now taps a claim's hit.

## Style self-check

The guide's searches over the touched reader-facing files found no banned word and no priority word in reader text; matches were identifiers (`current` in React refs) and comments. One stored role text reads "announced move to pursue his alignment work at Anthropic" (`lg-oai-schulman-departure-2024`'s next record): it is the record's own wording, shown as stored.

## For the maintainer

- Release v0.34.0 is on this branch only; it reaches the site at the merge.
- Stored role texts can use move wording (Campbell's "she moved to earlier", Schulman's "announced move to pursue his alignment work at Anthropic"); the page shows them as stored and adds no such word of its own.
- D4 stays open; the page says that 27 records of the second pack are held.
- A blind reader test by Codex is proposed (prompt in the session's report); its findings go to `codex/people-and-labs-reader-test`.
