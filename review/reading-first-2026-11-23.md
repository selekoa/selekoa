# Reading pages content first, 2026-11-23: review record

An outside test reader (Gemini) found the long reading pages exhausting:
method, status definitions and caveats before the first table row, dossiers
that hide their structure, and internal pipeline codes in reader text. This
branch puts the content first without removing any qualification. It is an
interface branch: `data/` is unchanged.

- **Branch:** `claude/reading-first-5fbff1`, cut from `origin/main` at
  `72c9eefa`. Four commits, one per part, each pushed. No PR (the planning
  thread opens it).
- **Prepared by:** Claude family, one session.

## 1. Method into drawers

A shared component, [`src/ui/PageMethod.tsx`](../src/ui/PageMethod.tsx),
gives a page three pieces: the lead (the page's question, unchanged), one
visible line `Main limit: …`, and a stack of closed `<details>` drawers
directly under the lead. Drawers are native `<details>`: keyboard-operable,
readable without JavaScript and present in the pre-rendered HTML. Drawer text
is the page's existing text, unchanged; only headings inside drawers moved
one level down.

| Page                                                     | Lead                      | Main limit (visible)                                                                                                                    | Drawers (closed)                                                                            |
| -------------------------------------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 11 propositions collections (one component)              | the question              | each collection's second limit, "A record documents what a text says … It is not evidence that …" (a unit test checks all 11)           | How we searched · Known gaps · How to read a record (with the former introduction) · Limits |
| 11 "propositions by author" pages                        | the question              | "A stance belongs to the text, not to its author."                                                                                      | How to read a row                                                                           |
| Compare frameworks, Laws compared, Model cards compared  | unchanged                 | the existing scope line, now labelled "Main limit:"                                                                                     | unchanged: they already had closed status, limit and search drawers above the table         |
| Predictions on record                                    | the question              | "The collection does not say whether any prediction came true."                                                                         | How the records are dated and drawn · What this page does not show                          |
| Frontier AI frameworks and law                           | the question              | "A framework, a commitment or a legal duty is never evidence of compliance, implementation or effectiveness."                           | How to read the standings · Limits                                                          |
| Frameworks edition by edition                            | the question              | "A step from 'stated' to 'not found' does not show that a provision was deleted …"                                                      | How to read the differences · How to read the statuses · Limits                             |
| AI compute guide                                         | the question              | the page's third limit (an announcement is not a build)                                                                                 | How to read a record · Limits                                                               |
| Frontier safety frameworks (document history)            | the question              | "A published framework shows what its publisher stated. It does not show implementation, compliance, effectiveness or relative safety." | How to read an edition (the former introduction) · Limits of this history                   |
| OpenAI's and Anthropic's control structures              | question and introduction | the first limit (a control right is not an ownership share)                                                                             | Limits (moved from below the summary table)                                                 |
| Control timelines side by side                           | question and introduction | none added: the introduction already states it                                                                                          | How to read the marks (was a visible section)                                               |
| External commitments                                     | question and introduction | "A commitment, a signature or a legal duty is never evidence of compliance, implementation or effectiveness."                           | Limits (moved from below the matrix)                                                        |
| Frameworks, commitments and legal obligations (question) | question and scope        | the first limit                                                                                                                         | Limits; each row's qualification behind a "Qualification" toggle                            |
| Kinds of AI and their names                              | question and date range   | the first limit ("Earliest located" is not a claim of first use)                                                                        | How to read a record · Families and names without an earliest located use                   |
| People and labs                                          | question and date range   | "The records list what sources state. They do not say why anything happened, except where …"                                            | How to read a row                                                                           |
| Papers the record cites                                  | the question              | "Neither basis is a judgement of importance, influence or quality."                                                                     | How the works are listed; in basis 1, How the count and the dates work                      |

### Words above the first content row

Visible words inside `<main>` before the first content element, counted on
the live site (before) and on this branch's build (after). Words inside a
closed drawer are not counted except its summary line; tables of contents,
filters and action buttons are counted apart ("+nav"). Measured with a
scratch script over the pre-rendered HTML; the content marker per page is
named in the last column.

| Page                                       | Before (+nav) | After (+nav) | Now in drawers | First content row       |
| ------------------------------------------ | ------------: | -----------: | -------------: | ----------------------- |
| **Laws compared**                          |      126 (45) |     128 (45) |          1,430 | the table               |
| **Compare frameworks**                     |      90 (172) |     92 (172) |            360 | the table               |
| **Model cards compared**                   |      128 (24) |     130 (24) |          2,041 | the table               |
| **Arguments about AI and biological risk** |      428 (94) |     140 (94) |          1,053 | first proposition group |
| **Eliezer Yudkowsky's arguments**          |     442 (235) |    117 (235) |          1,394 | first proposition group |
| Risk debate                                |     731 (141) |    135 (141) |          1,873 | first proposition group |
| Superintelligence                          |      544 (92) |     116 (92) |          1,537 | first proposition group |
| Economics of machine intelligence          |   1,020 (215) |    177 (215) |          2,970 | first proposition group |
| Yudkowsky by author                        |      145 (10) |      94 (10) |             68 | the mode switch         |
| Predictions on record                      |       225 (1) |      120 (1) |            130 | the chart               |
| Frontier AI frameworks and law             |      964 (38) |     693 (38) |            498 | the timeline            |
| Frameworks edition by edition              |      382 (57) |     150 (57) |            468 | first framework         |
| AI compute guide                           |      596 (32) |     495 (32) |            352 | the timeline            |
| Frontier safety frameworks (history)       |       155 (8) |       72 (8) |            449 | the edition timeline    |
| Control timelines side by side             |      247 (10) |      94 (10) |            153 | the axis                |
| OpenAI's control structure                 |       151 (8) |      196 (8) |            282 | the summary table       |
| External commitments                       |      167 (54) |     189 (54) |            379 | the signatory matrix    |
| Question: frameworks to obligations        |      130 (49) |     166 (49) |            361 | the chronology          |
| Kinds of AI and their names                |     225 (353) |    128 (237) |            337 | first family            |
| People and labs                            |     186 (364) |    118 (364) |             98 | first lab family        |
| Papers the record cites                    |      449 (31) |     136 (31) |            422 | first year of works     |

The compare pages were already content first (a 2026-11-01 first-screen
change); they gain only the "Main limit:" label. Three pages grew by 22 to 45
words: the new visible limit line, and on the control and commitments pages
the limits drawer now sits above the first table instead of below it. The
frameworks-and-law guide stays at 693 words because its orientation passages,
which cite records, were kept visible as guide content (open decision 1).

## 2. Dossier structure

- **Tab counts.** Each section tab shows its number of records:
  `Chronology (256) · People & paths (225) · Ideas & documents (491) ·
Capital & compute (26) · Governance (98)` on OpenAI. Counted as distinct
  claim IDs per section; the accessible name includes the count.
- **Qualifications.** Dossier rows already kept qualification and date notes
  behind "Qualification and date notes"; unchanged. Rows on the question
  page showed the qualification in full; it is now behind a "Qualification"
  toggle. Propositions rows show no qualification.
- **Stated entity links.** "Connected institutional dossiers" now also
  follows stored `holds_control_right`, `formed_entity`, `converted_into` and
  `unit_disbanded` records between two organisations, besides the five
  relations it used before. One entry per organisation, with every record
  that links it, placed above the scope note. Only direct records count: the
  OpenAI OpCo, LLC dossier links OpenAI LP (`converted_into`) and OpenAI GP
  LLC, not OpenAI Group PBC. 22 organisations gain links (OpenAI's legal
  entities and teams, Anthropic's Long-Term Benefit Trust, Meta, Tencent and
  others). No "family" view; no inferred relation.

## 3. Reader text hygiene

Removed from collection prose (`src/reading`), with the codes kept in data:

- Yudkowsky group description: "The codes follow the numbers of the research
  pack the records come from, which has no Y23." → "The numbering skips Y23."
- Limits removed: Yudkowsky's "Codes such as T13-a in qualifications refer to
  …; T01 corresponds to Y01."; AI and biological risk's D1–D7 / B1–B7 rename
  note; economics' "Codes such as M05-20 …"; orbital compute's O1–O11 /
  OC1–OC11 note.
- Risk debate: the sentence on the pack's R04 and R05 dropped; the sentence
  that B1 and A4 are shared with the superintelligence collection kept.

Document page, no dated claim: was "No date claim recorded yet. The source
record gives the publication date as 2023-09-22." Now
"2023-09-22 · publication date in the source record, not a dated claim".
Without a source date the line is unchanged.

## 4. Findability

- **Organisations, A–Z** (`/organisations`) and **Documents, A–Z**
  (`/documents-index`): every organisation (271) with its dossier and every
  document (1,438) with its page, by stored name, with a name filter and a
  letter index. The lists come from a build-time module
  (`virtual:record-lists`) that only these pages load, so they read no
  records. Linked from the institutions hub (under the selected dossiers)
  and the explorer's sidebar. `/documents/<id>` is taken by document
  histories, hence `/documents-index` (open decision 2).
- **Explore.** Under the name box: "Search the full text of claims, passages
  and sources →" (to `/search`) and "This box finds names and aliases only."
- **Explore counts.** Under the topic list: "The numbers count claims. All
  topics is every claim the explorer draws; the 1,573 proposition records of
  the dataset's 8,310 claims are on their collection pages and in full-text
  search." The result line now reads "290 records of the type shown · 322
  relationships …" (the "Show" control above it defaults to organisations and
  infrastructure; it said "people, organisations and other records"). The map
  default is unchanged (backlog I5).

## Tests

- New `src/prerender/reading-first.test.ts` (16 tests): drawers present,
  closed and in the pre-rendered HTML with their text, the main-limit line
  before them and the content after them, on ten pages; the compare pages'
  order; dossier tab counts; stated entity links (including that no chain is
  followed); both A–Z lists link every organisation and document; hub and
  explorer links.
- `src/domain/propositions.test.ts`: every collection's main-limit line.
- Browser specs updated for the new structure: `propositions.spec.ts`
  (drawers), `dossier.spec.ts` and `institutional-atlas.spec.ts` (tab names
  with counts), `kinds-of-ai.spec.ts` (criterion note in a drawer),
  `question-starter.spec.ts` (qualification toggle), `quick-wins.spec.ts`
  (source date line).

## Checks run

- `pnpm check:changed` (full tier), once: Prettier, ESLint and types passed;
  unit tests 1,139 of 1,140 passed. The one failure was
  `src/site/headers.test.ts`: the two new pages had no `Cache-Control` rule
  in `public/_headers`. Fixed. The run stops at the first failed step, so
  build, privacy and browser suite had not run.
- Reruns, as the planning thread asked (only what a fix touched, or what had
  not run yet), not the whole full tier:
  - `src/site/headers.test.ts` alone, after adding the two pages' rule to
    `public/_headers`: 4 of 4.
  - `pnpm typecheck` and `pnpm lint`: passed.
  - `pnpm build`, because it had not run: passed. 10,823 pages pre-rendered,
    15,264 files in `dist/`, every one of 31 page budgets within its limit
    and none raised. The new types "Organisations A–Z" and "Documents A–Z"
    measure 290.1 KB of 350 KB; Start page 101.3 of 115; Search 263.7 of
    275; By author index 241.8 of 250.
  - `pnpm check:privacy`: passed.
  - `pnpm test:browser` once, because it had not run: 392 passed, 5 failed
    (25.2 min). All five were specs that assert the old structure:
    `institutional-atlas.spec.ts` (4 tests) clicked dossier tabs by their
    exact old names, and `kinds-of-ai.spec.ts` (1 test) looked for the
    criterion note in the index, which is now in a drawer. Both specs
    updated, then only those two files rerun against the same build: 14 of 14.
- App inspection on the production preview of that build, at the pane's
  width (about 800 px) and at 390 px: a propositions page (lead, main limit,
  four closed drawers, one opened by click), a dossier (tab counts, stated
  links to OpenAI, Inc. at the top), the explorer sidebar, Documents A–Z (1,438
  rows, letter index), the document page's source-date line and the
  edition-by-edition guide. No sideways scroll at 390 px (`scrollWidth` 390).
  Console: only the analytics beacon's CORS refusals on localhost, as on
  earlier branches; nothing from the site's code.
- One fix after inspection: at phone width the explorer hides its topic
  numbers, so the new note on what they count is hidden there too (CSS and a
  class). Rerun for it: typecheck, lint, format check, build and
  `tests/browser/explorer.spec.ts` only. The first attempt stopped at the
  format check (this record was saved mid-check); after formatting, build
  (budgets as above, 10,823 pages, 15,264 files) and the explorer spec (9 of 9) passed.
- Style self-check (the guide's four searches) over the added lines: no
  match except identifiers (`anchor`).
- The letter index of Documents A–Z ends with initials outside the Latin
  alphabet (Cyrillic and Chinese titles), each its own group; titles are
  filed by stored name and not transliterated.

## Open decisions

1. **Guide orientation passages.** Frontier AI frameworks and law still has
   693 words above its timeline, mostly the orientation passages, which cite
   records. Recommendation: keep them visible; they are the guide's own
   reading, not method. If the page still reads as long, collapse all but
   the first two passages.
2. **Address of the documents list.** `/documents-index` avoids the
   `/documents/<id>` histories. Recommendation: keep it; a nicer `/documents`
   would sit beside the `documents/` folder of pages, which the host may
   redirect.
3. **Correction lines.** Propositions pages keep lines such as "headlined as
   earliest located by the research pack of 2026-10-28". Recommendation:
   keep them as dated history; they say what an earlier headline was, and
   rewording them is a data-history decision.
4. **Compare pages' order.** They show the limit line before the question
   (the 2026-11-01 first-screen design, tested at phone height).
   Recommendation: keep.
5. **Budgets for the A–Z pages** were set at the People index's 350 KB;
   measured 290.1 KB. Recommendation: keep 350 until a second measurement,
   then set about 10 % above.

## Follow-ups

- **Pack codes in data fields** (backlog I22): 335 evidence notes ("Candidate
  pack passage T01-a …"), shown in the evidence inspector; the statement of
  `yk-y02-staring-into-the-singularity-b` ("T02-d, T02-e"); the qualification
  of `cpo-orb-oc9-spacex-2026` ("OC9"). Needs an authorised data edit.
- Backlog: the "internal codes in claim text" clause of I11 moved to I22; I23
  records the decisions above. No existing backlog item was completed in
  full.
