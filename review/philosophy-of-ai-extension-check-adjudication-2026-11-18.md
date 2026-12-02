# Philosophy and AI extension: adjudication of the cross-family check (2026-11-18)

This note adjudicates, for the preparer (Claude family), the blind cross-family check of the extension pack in [`research/philosophy-of-ai-extension/`](../research/philosophy-of-ai-extension/README.md). OpenAI Codex (it reports "GPT-6"; no exact build) ran the check on branch `codex/philosophy-of-ai-extension-check`: A1 `f215c736`, A2 `6c24b4d1`, Part B `bb5b855c`, completed at `b663dee5`. Its two files are merged into the pack branch unchanged: [`cross-family-check-2026-11-18.md`](../research/philosophy-of-ai-extension/cross-family-check-2026-11-18.md) and its JSON.

The pack is described in [`philosophy-of-ai-extension-pack-2026-11-18.md`](philosophy-of-ai-extension-pack-2026-11-18.md). That record, the brief files and the pack's verdicts are left as Codex checked them. Nothing is admitted, `data/` is unchanged, and no PR is opened.

## Result

| Part                                 | Items | Agreed                                                              | Changed in the pack                                                                       | To the maintainer              |
| ------------------------------------ | ----- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------ |
| A1 independent search (Q13–Q15, Q08) | 4     | Q08: no contest found by Codex; O'Connell kept                      | three bearing-on records added for Codex's earlier texts (Weizenbaum 1972, McCarthy 1976) | 17 (earliest roles), 18, 19    |
| A2 blind stances                     | 21    | 19                                                                  | Amodei on Q14 becomes an articulation (A2-15); Clark's locators; Altman's evidence        | 3 (Amodei), the rest as before |
| B1 links                             | 4     | 4 predicates (`cites`)                                              | O'Connell link: the post's identification stated                                          | 13                             |
| B2 correction candidate (Searle)     | 1     | 1 (no change)                                                       | none                                                                                      | 8                              |
| B3 roles                             | 7     | the pack's roles on Q08, Q06, Q11, W06; Q13–Q15 with qualifications | qualifications on Danaher (both), Harari 2017, Ethikrat Q14                               | 17, 18, 19                     |
| B4 hypothesis section                | 1     | no school labels, no finding                                        | the section's wording revised in this record, below                                       | 14                             |

After the changes the pack has 24 records (10 articulate, 6 contest, 8 bear on), 4 links, 1 correction candidate, 24 documents (9 already in the dataset), 21 sources and 43 quotations in records and links. [`verification.json`](../research/philosophy-of-ai-extension/verification.json) matches all 44 quotations, the correction candidate's included, against the retained copies: 0 quotation problems, 0 merge problems.

## Order and blindness

Codex kept the blind order. I checked it in Git, not only in its statement:

- Four commits, in order A1 (21:01), A2 (21:13), B1–B3 with the comparison (21:25), final B4 and source limits (21:30). Each touches only the two report files.
- The A1 answers in the final file are identical to those committed at `f215c736`. The 21 A2 classifications in the final file are identical to those committed at `6c24b4d1`. So no blind answer was revised after the next part was opened.
- Codex states that before each checkpoint it opened only the current brief part, the named admitted data, operating documents and sources, and that it opened one review file, the pack record's hypothesis section, only after the Part B push, as B4 allows. Nothing in its files shows knowledge of the drafts, `pack.md` or the verdicts before B.
- One disclosed gap: its A2 commit omitted some acquisition and quotation metadata through a serialisation error, which the B commit added. The classifications themselves did not change.

**Breach:** none found. **Effect on conclusions:** none.

**Copies.** Codex opened no unauthorised scan of a book or paywalled article and attempted no bypass. Two of its copies are not authorised as evidence here, though they are not scans: a full Danaher manuscript on a Caltech faculty member's personal pages, and an abridged teaching adaptation of the same article hosted for an MIT site. Neither is the author's or publisher's copy and neither states permission. Codex's conclusions that rest on them (Danaher as Q15's most developed; the A1 Danaher passage) are not adopted (decision 18). Its other copies are publisher, author or institutional pages and are lawful.

## Agreements and disagreements

### A2: the 21 blind stances

| Item  | Record                        | Pack               | Codex                      | Ruling                                                                                                                                                                                                                                                                        |
| ----- | ----------------------------- | ------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A2-1  | Metzinger 2021, Q06           | articulates        | articulates                | Agree; conditional claim already qualified.                                                                                                                                                                                                                                   |
| A2-2  | Metzger 2014, Q08             | bears on           | bears on                   | Agree. Codex's 403s; quotations verified in the pack's retained copy.                                                                                                                                                                                                         |
| A2-3  | O'Connell 2025, Q08           | contests, contrary | contests, contrary         | Agree.                                                                                                                                                                                                                                                                        |
| A2-4  | Licklider 1960, Q11           | bears on           | bears on                   | Agree; Codex confirms the reprint's permission (PDF p. 4).                                                                                                                                                                                                                    |
| A2-5  | Danaher 2018, Q13             | bears on           | bears on                   | Agree.                                                                                                                                                                                                                                                                        |
| A2-6  | Harari 2018, Q13              | articulates        | articulates                | Agree. Codex got 429/403; both quotations verified in the pack's capture of 30 Aug 2018.                                                                                                                                                                                      |
| A2-7  | Coeckelbergh 2022, Q13        | articulates        | articulates                | Agree. Codex matched the abstract in Crossref; the pack read the full open-access article.                                                                                                                                                                                    |
| A2-8  | Ethikrat 2023, Q13            | articulates        | articulates                | Agree; Codex confirms German text and translations.                                                                                                                                                                                                                           |
| A2-9  | Clark 2025, Q13               | contests, premise  | contests, premise          | Agree. **Locators corrected** (Codex was right): the paragraphs begin "Yet we humans seem strangely resistant" and "But looked at another way".                                                                                                                               |
| A2-10 | Danaher 2016, Q14             | articulates        | articulates                | Agree. Codex matched both strings in the Galway abstract.                                                                                                                                                                                                                     |
| A2-11 | Harari 2018, Q14              | articulates        | articulates                | Agree; quotations verified in the pack's capture.                                                                                                                                                                                                                             |
| A2-12 | Coeckelbergh 2022, Q14        | articulates        | articulates                | Agree.                                                                                                                                                                                                                                                                        |
| A2-13 | Ethikrat 2023, Q14            | bears on           | articulates (with §§93–98) | **Pack kept**, as Codex's own comparison recommends. I read §§93–94: they concern algorithmic curation on platforms, not machine intelligence, and say the effects cannot yet be judged. Noted in the qualification as a lead.                                                |
| A2-14 | Landemore 2023, Q14           | contests, premise  | contests, premise          | Agree; IMF page still unreachable (403).                                                                                                                                                                                                                                      |
| A2-15 | Amodei 2024, Q14              | bears on           | articulates                | **Codex followed.** Section 4 calls AI's likely boost to propaganda and surveillance "worrying" and says democracy's triumph is "not guaranteed, perhaps not even likely". That is a conditional threat, which Q14 admits. Not a headline role, so settled here (decision 3). |
| A2-16 | Danaher 2016, Q15             | articulates        | articulates                | Agree.                                                                                                                                                                                                                                                                        |
| A2-17 | Harari 2017, Q15              | articulates        | articulates                | Agree. The pack's quotations rest on the capture of 9 May 2017, which Codex could not reach (429).                                                                                                                                                                            |
| A2-18 | Amodei 2024, Q15              | contests, premise  | contests, premise          | Agree.                                                                                                                                                                                                                                                                        |
| A2-19 | Altman 2025, Q15              | contests, premise  | contests, premise          | Agree. **Evidence extended** as Codex asked: "I have no doubt they will feel incredibly important and satisfying to the people doing them".                                                                                                                                   |
| A2-20 | Davis 2026, Q15               | contests, contrary | contests, contrary         | Agree.                                                                                                                                                                                                                                                                        |
| A2-21 | Land 2014 "Machine Lock", W06 | bears on           | bears on                   | Agree. Codex got 429; I checked the pack's capture: the post body never uses "intelligence" (only the blog's tag list does).                                                                                                                                                  |

### A1: Codex's own earliest texts

| Proposition | Codex's earliest                                                      | Pack's earliest                   | Ruling                                                                                                                                                                                                                                                                                                                                                            |
| ----------- | --------------------------------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q13 art.    | Weizenbaum, "Alptraum Computer" (ZEIT, 21 Jan 1972)                   | Harari 2018                       | **Bears on, not articulation (override → decision 17).** Read in the Weizenbaum-Institut's abridged reprint. The passage is about large decision programs ("Supersysteme") in government and the military, not AI. The settled rule (Heidegger on cybernetics, 2026-11-17): a text about computers in general bears on an AI proposition. Recorded as bearing on. |
| Q13 contest | Licklider 1960                                                        | Clark 2025                        | Agree with Codex's own caution: an antecedent, since Licklider sets symbiosis apart from AI. Not recorded on Q13.                                                                                                                                                                                                                                                 |
| Q14 art.    | Weizenbaum 1972                                                       | Danaher 2016                      | **Bears on (override → decision 17).** Politicians handing decisions "einer ihnen unverständlichen Technologie": computer technology in general, about responsibility, not democracy. Recorded as bearing on.                                                                                                                                                     |
| Q14 contest | McCarthy, "An Unreasonable Book" (1976)                               | Landemore 2023                    | **Not recorded (override → decision 17).** "data banks will be a minor convenience" answers a question on the misuse of computers, not machine intelligence. Codex itself said it should not displace Landemore.                                                                                                                                                  |
| Q15 art.    | Danaher 2016 (teaching adaptation)                                    | Danaher 2016 (publisher abstract) | Agree on the text. The adaptation is not used as evidence.                                                                                                                                                                                                                                                                                                        |
| Q15 contest | McCarthy 1976, "Science would then be a sport like mountain climbing" | Amodei 2024                       | **Bears on, not contest (override → decision 17).** The next words are "I wouldn't like that": the author does not dispute that the outcome loses something. Recorded as bearing on.                                                                                                                                                                              |
| Q08 contest | none found; Weizenbaum 1998 and Lanier 2000 as near misses (bears on) | O'Connell 2025                    | Agree. The two near misses stay leads.                                                                                                                                                                                                                                                                                                                            |

### B: links, correction, roles

| Item                              | Codex                                                                  | Ruling                                                                                                                                                                                                        |
| --------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Papert → Dreyfus 1965             | `cites`; abstract matched; PDF 429; title identification rests on date | Agree. The pack's qualification already says so. Page image still unchecked (decision 13).                                                                                                                    |
| Coeckelbergh → Danaher 2016       | `cites`; reference matched in Crossref; keep "Danahar"                 | Agree. The pack read the inline sentence (p. 1343) and reference 16 in the open-access article; the spelling is already kept.                                                                                 |
| Metzger → Musk 2014               | conditionally `cites`; 403                                             | Agree; verified in the pack's retained copy.                                                                                                                                                                  |
| O'Connell → Musk 2025             | `cites`; the column does not date the post                             | Agree. **Qualification added:** identification with the post of 2 April 2025 rests on the quoted wording, which matches the dataset's record.                                                                 |
| Searle 1980 term (correction)     | no change; archived draft 429                                          | Agree (decision 8).                                                                                                                                                                                           |
| Q14 earliest, date                | Danaher's blog post of 23 Dec 2015 predates the online date            | **Agree it is a lead, not a move.** The post's earliest capture is 22 Mar 2017, after the journal's 9 Jan 2016. Its pre-print abstract says "algorithm-driven decision-making". Noted in the qualification.   |
| Q15 earliest, date                | blog post of 2 Mar 2016 predates 11 Mar 2016                           | **Lead, not a move.** Earliest capture 3 Apr 2016. Noted in the qualification.                                                                                                                                |
| Q15 term                          | Harari's TED excerpt (24 Feb 2017) already says "useless class"        | **Term role stays with the Guardian essay (decision 19).** The excerpt, reprinted with Harper's permission, speaks of people without "economic, political or even artistic value", not of meaning or purpose. |
| Q15 most developed                | Danaher 2016 from the full manuscript                                  | **Stays open (decision 18).** The manuscript Codex read is not an authorised copy.                                                                                                                            |
| Q13 most developed (Coeckelbergh) | plausible; Codex read the abstract only                                | Agree. The pack read the full open-access article.                                                                                                                                                            |

## Corrections applied

All in the drafts, then `merge`, `verify` and `render`:

1. **Amodei 2024 on Q14** (`xc`): now `articulates_proposition`, role articulation, id `pa-q14-amodei-2024-machines-of-loving-grace` (was `…-context`). A third quotation: "the triumph of liberal democracy and political stability is not guaranteed, perhaps not even likely". The qualification states the essay's optimism, the section's case that AI could also strengthen democracies, and the check's reading.
2. **Clark 2025** (`xc`): both locators corrected.
3. **Altman 2025** (`xd`): second quotation added; locators name the paragraphs.
4. **Danaher 2016, Q14** (`xc`) and **Danaher 2016, Q15** (`xd`): the blog posts and their capture dates in the qualifications.
5. **Harari 2017** (`xd`): the TED excerpt's earlier use of the name, and the open question, in the qualification.
6. **Ethikrat 2023 on Q14** (`xc`): §§93–94 described in the qualification as a lead.
7. **O'Connell → Musk link** (`xd`): how the post is identified.
8. **New draft `xe-check-adjudication.json`:** Weizenbaum 1972 bearing on Q13 and Q14 (German, with Selekoa's translations), McCarthy 1976 bearing on Q15, two new documents and sources, the search note, three omissions and two retrieval failures.
9. **`build.mjs`:** the pack's status line now says the check has run and been adjudicated.

The pack's verdicts file and brief keep the old Amodei id, as Codex checked them.

## The hypothesis section, revised

Codex agreed that the hypothesis should not be stated as a finding, and asked for four changes. I accept them. The section in the pack record stays as checked; this is the version an admission or later note should use:

- No text read is given a school label, and the texts read are no sample of philosophical traditions.
- The texts arguing that machine intelligence erodes something human (Coeckelbergh 2022, Danaher 2016, Harari 2017 and 2018, the Ethikrat 2023) argue from political epistemology, legitimacy theory, history and a humanist ethics framework. The full Coeckelbergh text and the Danaher abstracts show argument templates built from named concepts. Whether any of them also dismantles an inherited concept was not assessed systematically.
- The contesting texts include a philosopher of cognitive science (Clark), who criticises an inherited self-image and builds a model in the same argument; a political theorist proposing AI-assisted deliberation (Landemore); chief executives of AI developers (Amodei, Altman) and an essayist (Davis). Occupation is not evidence of an analytic milieu, so the earlier remark that "that half of the hypothesis has some support" is withdrawn.
- Amodei's essay is on both sides: it contests Q15 and articulates a conditional threat under Q14.
- The Ethikrat describes its frame as an "analytische Matrix" and grounds itself in humanist philosophy; that is a description of method, not membership of a school.
- Hui (2023) criticises other philosophers for affirming machine feedback loops; the affirmation is theirs, not his.
- Land's "Machine Lock", Heidegger's interview and French texts remain unread or unverified at the points that matter, so nothing here generalises about continental philosophy.

## Retrieval notes

Fetched by direct HTTP, one request at a time, at least 8 seconds apart per host, on 2026-11-18. The pack's retained copies (`.local/philosophy-of-ai-extension/doc`) were reused for every source the pack had read; they were not re-fetched.

| Address                                                                      | Result                                                                                                    |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `jw.weizenbaum-institut.de/wp04`                                             | 200. Abridged reprint of "Alptraum Computer", with the ZEIT date. Lawful: the institute's own exhibition. |
| `zeit.de/1972/03/albtraum-computer`                                          | 403 (as for Codex).                                                                                       |
| `jmc.stanford.edu/…/reviews/weizenbaum.pdf` (HTTP)                           | 200. McCarthy's own pages; typeset copy headed "1976". HTTPS fails its certificate check.                 |
| `philosophicaldisquisitions.blogspot.com` (posts of 23 Dec 2015, 2 Mar 2016) | 200 each, current pages.                                                                                  |
| Wayback timestamp redirects for the two posts                                | 302 to captures of 22 Mar 2017 and 3 Apr 2016: the nearest, so no earlier capture of either.              |
| `ideas.ted.com/the-rise-of-the-useless-class/`                               | 200. Excerpt reprinted with Harper's permission, dated 24 Feb 2017.                                       |
| `research.universityofgalway.ie` publication search                          | 403.                                                                                                      |
| `researchrepository.universityofgalway.ie` search                            | 200, no hit for the Danaher article.                                                                      |

Not attempted again, since both families failed and nothing suggests a change: Spiegel (404), JSTOR (challenge), pdcnet (403), science.org (403), Cambridge printed pages (paywall), IMF (403), PhilArchive (403). No unauthorised scan was opened. The in-app browser was not used.

**Leads recorded, not read:** A. Aneesh's earlier use of "algocracy" for governance by code in work organisation (from background knowledge; whether it states Q14 is open); the Hebrew edition of Homo Deus (2015) for "useless class"; Wiener and Dubarle (about 1948–50) on machine government; Stiegler in French on deskilling and proletarianisation; Weizenbaum's 1998 interview and Lanier's "One Half a Manifesto" (2000) as Q08 near misses; Ethikrat §§93–94.

## Decisions for the maintainer

Reply in one line, for example: "1 yes, 2 yes, 3 yes, … 17 bears on, 18 open, 19 keep, 20 yes". Decisions 1–16 are those of the pack record, revised where the check changed them.

1. **Three new propositions (Q13–Q15).** Codex found each criterion well formed and distinct from R09, R12, Q08 and Q09. _Recommended:_ yes; testimony stays a lead.
2. **Q13 wording and usual name "deskilling".** Codex agrees; the Ethikrat's use is the earliest found, not the first use of the word. _Recommended:_ yes.
3. **Q14 wording and usual names; Amodei now an articulation.** Codex read Amodei's section on democracy as stating a conditional threat, and I agree; the record is changed. _Recommended:_ yes.
4. **Q15 wording and usual name "useless class".** _Recommended:_ yes.
5. **Records on abstracts and an excerpt.** Codex confirmed the Danaher algocracy and Coeckelbergh abstracts in the author's and publisher's own records, but could not lawfully read the full Danaher articles or the IMF page either. _Recommended:_ yes, with the qualifications as written.
6. **Q06 term lead (Basl 2013, 2014).** Unchanged. _Recommended:_ a later small task.
7. **"Machine Lock" bears on W06.** Codex read it blind the same way. _Recommended:_ bears on; admit it with this extension.
8. **Searle 1980: no change.** Codex agrees. _Recommended:_ no change.
9. **O'Connell 2025 as Q08's first contesting text.** Codex agrees and found no other. _Recommended:_ yes.
10. **German quotations with Selekoa's translations.** Codex confirmed the Ethikrat translations. If you answer "bears on" to 17, Weizenbaum 1972 adds two more German passages. _Recommended:_ yes.
11. **Unread leads stay leads**, now with the new leads listed under retrieval notes. _Recommended:_ yes; add them to `review/thought-spine-leads.md` at admission.
12. **Licklider 1960.** Codex confirmed the reprint's permission. _Recommended:_ yes.
13. **Papert → Dreyfus link.** Codex matched the abstract but could not open the memo's page images either (429). _Recommended:_ yes, as qualified (the link rests on MIT's record of the abstract).
14. **The hypothesis.** _Recommended:_ yes, in the revised wording above; still not stated in any record.
15. **Admission shape.** _Recommended:_ one admission session and one minor release, after decision 20.
16. **No same-family audit.** The cross-family check read every record, link and the correction. _Recommended:_ yes.
17. **Codex's earlier texts (new; an override, so yours to decide).** Codex proposed Weizenbaum 1972 as the earliest text for Q13 and Q14, and McCarthy 1976 as the earliest contest of Q14 and Q15. I read them as being about computers in general, not machine intelligence (the rule used for Heidegger), and McCarthy's Q15 passage ends "I wouldn't like that". So I recorded Weizenbaum 1972 (Q13, Q14) and McCarthy 1976 (Q15) as bearing on, and left the earliest roles where they were. _Recommended:_ "bears on". The alternative, "Codex": Weizenbaum 1972 becomes the earliest articulation of Q13 and Q14, and McCarthy 1976 the earliest contest of Q15 (and is added on Q14). Answer "hold" to leave all three out.
18. **Q15's most developed text (new).** Codex proposed Danaher 2016 after reading a full manuscript, but that copy is on a third party's pages without stated permission. _Recommended:_ "open": no most-developed record for Q15 until the article is read in an authorised copy. The alternative, "Danaher", rests on a copy the pack does not cite.
19. **"Useless class" term date (new).** Harari's TED excerpt of 24 February 2017 uses the phrase before the Guardian essay of May 2017, but about people without economic, political or artistic value, not about meaning. _Recommended:_ "keep" the term role on the Guardian essay. The alternative, "move", records the excerpt on Q15 and gives it the term role.
20. **File budget first (new).** The admission adds about 58 files to `dist/` (below), which would leave main at about 14,998 of its 15,000. _Recommended:_ yes: a separate interface task first raises the budget or packs files, so this admission does not fail the build.

## Admission plan

After your answers, a short apply step on this branch (for 17–19 only if you choose the alternative), then the admission in a fresh session from `origin/main`.

- **Schema:** no change (2.35). Existing predicates, roles, engagement and the `translation` field; codes Q13–Q15 fit the existing pattern.
- **Release:** minor, v0.39.0 if main is still at v0.38.0.
- **Placement:** Q13–Q15 and the Q records join the `philosophy-of-ai` collection; Land's record joins `machine-succession` (W06). No new collection, so no new collection or stances page.
- **Before-snapshot and historical view:** as the operating guide requires.
- **Script:** reads `research/philosophy-of-ai-extension/pack.json`; reuses the 9 existing documents.

**Dist files.** From `src/prerender/pages.ts` and `src/domain/slices.ts` on main: each claim has one page and its slice goes into one of 128 fixed bucket files; each new document has one page and one slice file; thought-spine authors do not get person pages; Q13–Q15 have no pages of their own; every year concerned (1972, 1976, 2014–2026) already has an "ideas" page, so no year or topic pages are added.

| Added                            | Files                     |
| -------------------------------- | ------------------------- |
| 24 record claims + 4 link claims | 28 pages                  |
| 15 new documents                 | 15 pages + 15 slices = 30 |
| **Total**                        | **about 58**              |

Main is at 14,940 of 15,000 after PR 192, so the admission would land at about 14,998. With decision 17 "hold" (3 claims and 2 documents fewer) it is about 51 (14,991). Either way the margin is a handful of files, and any other merge that adds a page breaks the build. **A budget change must come first** (decision 20). The admission must still count `dist/` in its own build, since this is an estimate from the code, not a build.

## Checks

| Check                                                                                           | Result                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tools.mjs merge`                                                                               | 24 records, 4 links, 1 correction candidate, 24 documents, 21 sources from 5 drafts; no merge problems.                                                                                                    |
| `tools.mjs verify`                                                                              | 44 quotations, 0 quotation problems, 0 merge problems.                                                                                                                                                     |
| `tools.mjs render`                                                                              | `pack.md` written.                                                                                                                                                                                         |
| Blind order in Git                                                                              | Four commits in order; A1 and A2 answers unchanged in later commits.                                                                                                                                       |
| Prettier on task-owned files, ESLint on `build.mjs`, `pnpm check:privacy`, `pnpm validate:data` | Prettier `--check` passes on `research/philosophy-of-ai-extension/` and this record; ESLint clean; privacy scan passed; data valid and unchanged (no diff to `data/` from the pack base or `origin/main`). |

## Next step

You answer 1–20. Then the apply step here, the budget task (20), and the admission in a fresh session.
