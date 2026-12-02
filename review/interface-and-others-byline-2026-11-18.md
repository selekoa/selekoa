# Interface: "and others" read as an author (2026-11-18)

Follow-up noticed in `review/interface-stances-slice-2026-11-18.md`. On `/stances/philosophy-of-ai`, the "By author" view listed an author heading "and others". Branch `claude/jolly-mestorf-fab8ba` from `main` at 1ca7d385 (v0.38.0). Code only: no record was added, changed or removed, no release was cut, no budget was changed, and nothing was deployed.

## Cause

A source's `authors` array prints the byline as recorded. When a long author list is cut short, the last entry is the mark "and others". This is stored as an array element, for example `["Patrick Butlin", "Robert Long", "and others"]`. Seven sources carry it: six as "and others" and one as "and others (Google DeepMind)".

The "By author" view (`propositionStances` in `src/domain/proposition-stances.ts`) groups rows by each entry of a text's byline, keyed by `authorKey`. Nothing told it that the mark is not a name. So every text whose byline ends with the mark went under one author heading, "and others", with its own anchor (`#author-and-others`) and a letter "A" in the A–Z bar.

The brief's guess was partly right. Commit 5d2acbac (v0.38.0) rewrote two Philosophy and AI bylines from "et al." to "and others" so they would match the risk debate's form. But "and others" is older than v0.38.0: four risk-debate sources already used it. The risk debate's "By author" view had the same false heading, covering four texts, before this admission.

The same comparison of byline entries is made in two other places:

- `laterContests` (`src/domain/propositions.ts`) finds later texts by an author of an articulating text that contest the same proposition. Two texts whose bylines both end with the mark would have counted as sharing an author. No current pair is linked only through the mark, so no page showed a false link.
- `personTextsIndex` (`src/domain/person-texts.ts`, I20 "Texts in the record") matches byline entries against person names and aliases. No person or alias has the key "and others", so no person page listed a text through the mark.

## Fix

- `isCutShortMark(name)` and `bylineNames(authors)` in `src/domain/propositions.ts`. The mark is "and others" alone, or with a bracketed group ("and others (Google DeepMind)"), in any letter case. "and others in the field" or a name such as "Anders Sandberg" is not the mark.
- `propositionStances` groups authors by `bylineNames(r.bylines)`. The row still prints its byline in full, including the mark ("Patrick Butlin; Robert Long; and others"), and the CSV's `byline` column is unchanged.
- `laterContests` and `personTextsIndex` compare `bylineNames` only.
- Tests in `src/domain/proposition-stances.test.ts`, for every propositions collection: no author heading or other printed form is the mark, and no byline is the mark alone (a row with such a byline would sit under no author and not in the unattributed list). A test checks that the risk debate's and Philosophy and AI's rows still print the mark, and a unit test checks what counts as the mark.

Nothing in the data needs to change. The stored byline keeps what the source shows, and the mark is a byline convention, not an author.

## Pages affected

Every propositions collection was checked through `propositionStances`, and the whole person texts index through `personTextsIndex`, before and after the fix.

| Page                                 | Before                                                                                                                                        | After           |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `/stances/philosophy-of-ai`          | Heading "and others": 3 rows (Butlin, Long and others 2023, twice; Long, Sebo and others 2024)                                                | No such heading |
| `/stances/risk-debate`               | Heading "and others": 4 rows (Brundage and others 2018; Solaiman and others 2019; Eiras and others 2024; International AI Safety Report 2025) | No such heading |
| Other 9 propositions collections     | No heading from the mark                                                                                                                      | Unchanged       |
| Person pages ("Texts in the record") | No text listed through the mark                                                                                                               | Unchanged       |
| "Later contests" on collection pages | No link made only through the mark                                                                                                            | Unchanged       |

The Google DeepMind source with "and others (Google DeepMind)" is in no propositions collection.

## Page check

`pnpm preview` of this branch's build in the in-app browser. The pane was hidden, so screenshots came back blank; the checks used the DOM and the console.

- `/stances/philosophy-of-ai` at 1,440 px, "By author": 43 author sections (44 in `review/interface-stances-slice-2026-11-18.md`, the difference being "and others"). No heading contains "and others", no `#author-and-others` anchor, and the A–Z bar still shows "A", for authors whose names start with it. Patrick Butlin, Robert Long and Jeff Sebo each have a section. "By proposition": the three rows still print "Patrick Butlin; Robert Long; and others" and "Robert Long; Jeff Sebo; and others". No horizontal scroll.
- `/stances/philosophy-of-ai#author-patrick-butlin` at 375 px: opens in "By author" at Butlin's section; 43 sections, none for the mark; no horizontal scroll.
- `/stances/risk-debate` at 1,440 and 375 px, "By author": 331 sections, none for the mark, no `#author-and-others` anchor. Brundage, Solaiman, Eiras and Bengio each have a section. "By proposition": 6 rows still print the mark. No horizontal scroll.
- `/person/miles-brundage` at 1,440 and 375 px: "Texts in the record" lists 5 texts, including the two whose bylines end with the mark. The stances link carries `#authors=miles brundage`. No horizontal scroll.
- Console: no errors except the Cloudflare Web Analytics beacon, which the browser blocks on a localhost origin (CORS). This is unchanged by the branch.

## Checks

| Check                                                     | Result                                                                                                                                                                                                                |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check` (format, lint, typecheck, unit tests, build) | Format, lint and typecheck passed. Unit tests: 1,090 passed, 2 timed out under load with no assertion failure (`hydration.test.ts` at 600 s, `search-source.test.ts` at 300 s), so the chain stopped before the build |
| The two timed-out files with `--maxWorkers=1`             | Both passed (11 of 11). The same files timed out under load on the previous branch (`review/interface-stances-slice-2026-11-18.md`)                                                                                   |
| `pnpm build`                                              | Run on its own after the tests: passed, 10,585 pages, 0 needing the relation core, every budget met (`/stances` index 242.7 of 250 KB, unchanged)                                                                     |
| Focused tests                                             | `proposition-stances.test.ts`, `propositions.test.ts`, `person-texts.test.ts`: 107 passed                                                                                                                             |
| `pnpm test:browser`                                       | 395 passed, once (installed Edge, production preview of this build)                                                                                                                                                   |
| `pnpm check:privacy`                                      | Passed                                                                                                                                                                                                                |
| `pnpm release 0.38.0 --check`                             | "v0.38.0 reproduces byte for byte from the data"                                                                                                                                                                      |

## Open decisions

None for this fix: it changes no record, release file or budget.

One data question for the maintainer, noticed while checking, not changed here (the brief keeps data changes for the maintainer):

- **Bylines stored as one descriptive string.** Six sources in the AI and biology and risk-debate collections hold a whole publication description as their single "author", with the people inside it. Each becomes one "By author" heading, and the people named in it are matched to no person page:
  - "arXiv (preprint, Emily H. Soice, Rafael Rocha, Kimberlee Cordova, Michael Specter, Kevin M. Esvelt)"
  - "arXiv (preprint, Jonas B. Sandbrink, Nuffield Department of Medicine, University of Oxford)"
  - "arXiv (preprint, Elizabeth Seger and 21 other authors; Centre for the Governance of AI and others)"
  - "arXiv (preprint; workshop paper, Regulatable Machine Learning at NeurIPS 2023)" (Moulange and others)
  - "arXiv (preprint, Sayash Kapoor, Rishi Bommasani and others)"
  - "arXiv (preprint, Aidan Peppin, Anka Reuel, Stephen Casper and others)"

  Recommendation: rewrite these six `authors` arrays as the names the texts print, ending with "and others" where the list is cut short, and leave the venue in `publisher`. This needs a data task with the sources open, and it changes the next release. Other bracketed bylines (pseudonyms such as "Cellarius (Samuel Butler)", translators, institutions with a unit, original-script names with a transliteration) are deliberate and stay.

## Follow-ups noticed, not changed

- The CSL export (`cslName` in `src/domain/citation.ts`) writes the mark as an author with `{"literal": "and others"}`. `release/v0.38.0/sources.csl.json` has seven such entries (six "and others", one "and others (Google DeepMind)"). A reference manager would show "and others" as a final author. The CSL-JSON way to mark a cut-short list has no standard form; dropping the entry loses the fact that the list is cut short. Changing it changes future release files, so it is a maintainer decision for the next release, not part of this fix. `pnpm release 0.38.0 --check` must still reproduce, and it does.
