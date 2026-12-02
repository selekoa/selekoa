# Quotation basis, re-quoted law cells and backlog I22 (2026-11-26)

One data branch with three authorised parts (planning thread, 2026-11-26,
under the maintainer's "feel free to start the small interface session and
any others as well" of 2026-11-25 and the decisions of 2026-11-23 on
public-domain texts and EU texts). Release v0.43.0, schema 2.37, release
format 1.11. Prepared by Claude; no cross-family check was run on this
branch (see the open decisions).

One script makes every data change: `scripts/quotation-basis-and-i22.ts`
with the map `review/quotation-basis-and-i22-map.json` (1,022 entries) and
the before-snapshot `review/quotation-basis-and-i22-before-2026-11-26.json`
(base commit `26de2982`, first in the chain in
`src/editorial/historical-views.ts`). `--check` reproduces the stored data.

## What changed

| Part                       | Records changed                      |
| -------------------------- | ------------------------------------ |
| 1. Reuse basis (schema)    | 170 sources                          |
| 2. Laws compared re-quoted | 9 evidence records, 8 claims (cells) |
| 3. I22 pack codes          | 618 evidence notes, 4 claims         |
| Release v0.43.0            | 811 records changed against v0.42.1  |

### 1. Reuse basis on sources (schema 2.37)

- `reuse.basis` on a source: `kind` (`official_text`, `term_expired`,
  `eu_reuse_decision`) and `rule` (the provision or rule, or the dates on
  which the term expired). `src/domain/schema.ts`.
- Validation: the 50-word cap per quote and the per-document limit apply to
  every quotation whose source has no basis, as before; a source with a
  basis is exempt from both and needs no `documentWords`. A quotation from
  such a source meets the 50-word requirement of a stated law,
  release-terms, model-card or framework provision cell. An
  `eu_reuse_decision` basis must name Decision 2011/833/EU. No limit was
  raised; the 700-character cap on a passage is unchanged.
- The consistency audit's quotation-headroom check skips sources with a
  basis.
- Release format 1.11 adds the source CSV column `reuse_basis_json`; the
  JSON files carry the basis inside `reuse`. Earlier releases reproduce in
  their own formats.
- Each of the 170 sources' reuse notes now states the basis and the rule in
  words, because the source panel and the exports print the note (not the
  structured field).
- Docs: `docs/ontology.md` § Reuse basis on sources, `docs/dataset-format.md`
  (schema 2.37, format 1.11), one clause in `docs/editorial-policy.md`.
- Tests: a new test in `src/domain/quotation-assessments.test.ts` (a long
  quote passes with the basis and fails without it; an EU basis must name
  the decision); dataset-wide "every quote ≤ 50 words" assertions exempt
  sources with a basis; the schema pin moves to 2.37.

### 2. Laws compared cells re-quoted

Nine passages of eight cells had been paraphrased, or cut to the amounts,
only because of the quotation limits. Each now quotes the full provision,
checked on 2026-11-26 against the cited edition, with a fresh check date and
a note saying so. Propositions and statuses are unchanged; the paraphrase
mark is removed from all eight cells, and their qualifications drop the
sentence saying the passage is paraphrased (SB 53 Q10's first sentence now
names the printed approval line). The collection's version goes from 3 to 4.

| Cell                     | Evidence | Provision                               | Before                   | After (words / chars) |
| ------------------------ | -------- | --------------------------------------- | ------------------------ | --------------------- |
| EU AI Act Q09            | q09-1    | Art. 87                                 | paraphrase, 24 words     | quote 21 / 149        |
| California SB 53 Q05     | q05-1    | § 22757.12(a)(2)                        | paraphrase, 29 words     | quote 31 / 218        |
| California SB 53 Q06     | q06-1    | § 22757.13(d)                           | paraphrase, 16 words     | quote 25 / 170        |
| California SB 53 Q10     | q10-1    | approval and filing line of the heading | paraphrase, 16 words     | quote 14 / 90         |
| New York Ch. 96 Q09      | q09-1    | GBL § 1422(1)                           | paraphrase, 36 words     | quote 76 / 447        |
| New York Ch. 96 Q13      | q13-1    | GBL § 1427(1)                           | abridged quote, 25 words | quote 111 / 674       |
| New York Ch. 96 Q13      | q13-2    | GBL § 1428(5)                           | paraphrase, 12 words     | quote 116 / 673       |
| New York Ch. 96 Q14      | q14-1    | GBL § 1427(1)                           | paraphrase, 16 words     | quote 111 / 674       |
| US AI Diffusion Rule Q14 | q14-3    | BIS press release, 13 May 2025, para. 4 | paraphrase, 18 words     | quote 24 / 170        |

Copies read on 2026-11-26 (direct HTTP, sequential):

- EU AI Act: the Official Journal text from the Publications Office's
  repository (Cellar), SHA-256 `8f0b6563…`, the same bytes as the candidate
  pack's retrieval of 2026-11-01.
- SB 53: leginfo.legislature.ca.gov refused (HTTP 403); read in the Internet
  Archive capture of 2025-09-30 that the source links (SHA-256 `3f5f81bd…`).
  The approval line is the passage already quoted in
  `evidence-sb-enactment-2025-09-29-1`, so it counts once.
- New York: the Assembly bill-search page (SHA-256 `6a24dcfd…`); its bytes
  differ from the pack's retrieval, its bill text does not at these
  passages. The quotations join the page's line-break hyphens.
- BIS: the live release and the Internet Archive capture of 2025-08-07; the
  paragraph is identical in both (the live page's "SI" misprints are
  elsewhere).

Each passage was matched against its copy letters-only (whitespace, case,
punctuation and line-break hyphens ignored) and is at most 700 characters.

Not re-quoted:

- Illinois Q10: the bill-status record was read only in the cross-family
  checker's copy and has no basis (a status page, not the statute).
- Japan Q11, passage 3: a structured database record (the e-Gov revision
  list), paraphrased for that reason, not the limit.
- EU AI Act Q14, Art. 101(1) "(part)": the cell reuses an earlier record's
  quotation; nothing shows it was cut for the limit.
- New York Chapter 96 quotations with ellipses (Q01, Q02 twice, Q03–Q05,
  Q07, Q08, Q11 twice): the ellipses mark omitted words at the record's line
  breaks, not a cut made for the limit. See open decision 3.
- Commentary, translations and consolidations by others: none of the cells'
  sources is such a work; Selekoa's own translations beside the Chinese,
  Japanese and Korean quotations are unchanged.

### 3. Backlog I22: pack codes in data fields

- 618 evidence notes lose a research-pack passage code: 216 Yudkowsky notes
  ("Candidate pack passage T01-a." → "Candidate pack passage
  (research/yudkowsky-arguments)."), 398 economics notes ("Candidate pack
  passage M05-20 (research/economics-mainstream)." → "Candidate pack passage
  (research/economics-mainstream)."; likewise E- and G- codes) and 4
  orbital-compute notes ("earlier-text search, OC9" → "earlier-text
  search").
- Four claims: the statements of `yk-y02-staring-into-the-singularity-b`
  ("(T02-d, T02-e)" dropped), `yk-y13-sl4-2000-11-18-yudkowsky-0011-0240-b`
  ("Immediately after T13-s1" → "Immediately after that argument") and
  `ec-g09-hanson-2000-long-term-growth-exponential-modes-a` ("(G01-a)"
  dropped), and the qualification of `cpo-orb-oc9-spacex-2026` ("the
  opposite of OC9" → "the opposite of the proposition that orbital compute
  costs more than compute on Earth"). The two extra statements were found by
  a scan of all claims; the backlog's inventory had listed one statement.
- The backlog counted about 335 notes; the scan found 618 with a passage
  code after "Candidate pack passage" plus 4 orbital notes. No locator,
  quotation, date or proposition changed.
- Proposition codes that are part of the data model (Y02, O9 on the
  proposition entities) are kept. `docs/backlog.md` I22 is marked done.

## Sources given a basis (170)

**US federal works, 17 U.S.C. § 105 (65):** BIS (11: the AI Diffusion
interim final rule, the reporting NPRM, the rescission release and PDF, the
FY2025 annual report, the GP10 guidance and five Federal Register rules);
Executive Orders 14110, 14141, 14148, 14179, 14292, 14299, 14318, 14365,
14409 and Proclamation 11014; White House commitments, fact sheets, the AI
Action Plan and its release, the legislative recommendations, NSPM-11, the
2024 national security memorandum, the TSMC release; NIST (10: AISI
releases, AI 800-1 drafts, AI RMF 1.0, the CHIPS award, the 2026 incident
release); NTIA's open-weights report; OSTP's synthesis-screening framework
and the ASPR page; HHS synthesis-screening guidance (2010, 2022, 2023);
DOE (3) and NNSA; NRC (3); FCC (3); the FERC order; the Commerce bulletin;
two Daily Compilation of Presidential Documents items; three Library of
Congress bill-status records and two Senate bills as introduced.

**US state statutes, government edicts doctrine (15):** California SB 53 as
chaptered, the codified Bus. & Prof. Code §§ 22757.11, .12, .13, .15, Gov.
Code § 11546.8, Labor Code § 1107.1 and Constitution art. IV § 8; Colorado
Session Laws 2024 ch. 198, 2025 (1st Extr. Sess.) ch. 3 and 2026 ch. 131;
Illinois Public Act 104-0538; New York S6953-B (Chapter 699) and the S8828
Assembly record (Chapter 96); Texas S.B. 6 (enrolled).

**China, Copyright Law Art. 5 (62):** the deep-synthesis and algorithmic-
recommendation provisions, the generative AI measures (CAC and gov.cn
copies), the labelling measures notice, the Cybersecurity Law amendment
decision and Presidential Order No. 61, five MOFCOM announcements, the NDRC
data-centre plan (notice and PDF), the AI–energy action plan notice, and
the CAC's filing announcements with their attached filing lists (45 records
of the c3/c4 series and the two gov.cn copies).

**Korea, Copyright Act Art. 7 (3):** the AI Basic Act (consolidated and as in
force from 22 January 2026) and its Enforcement Decree.

**Japan, Copyright Act Art. 13 (1):** the AI Promotion Act on e-Gov.

**EU, Commission Decision 2011/833/EU (17):** Regulation (EU) 2024/1689 and
Regulation (EU) 2026/1744; Commission documents: Opinion C(2025) 5361, the
GPAI guidelines and their approval communication and library page, the
training-summary template, the draft implementing regulation and its "Have
your say" page, the Code of Practice pages, news item and signing Q&A, the
Signatory Taskforce vademecum, the first-draft library page, and two press
releases (InvestAI, tech sovereignty).

**Expired terms (7):** Butler, "Darwin among the Machines" (1863) and
"Lucubratio Ebria" (1865); _Erewhon_ (1872 scan and 1901 revised edition);
Butler's _Note-Books_ (1912, ed. Henry Festing Jones, d. 1928); Descartes,
_Discours de la méthode_ (1637); Menabrea/Lovelace, "Sketch of the
Analytical Engine" (1843).

The full list with each rule is in the map (`basis …` entries).

## Sources left without a basis (borderline)

These keep the limits. Each is an open decision only if the maintainer wants
it decided now; the default is to leave them.

| Group                                                                                                                                                             | Why left                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Federal Reserve Board speeches and reports (13) and the joint 2021 RFI                                                                                            | A federal agency, but whether § 105 covers the Board's works was not settled from the sources                                   |
| NIST pre-deployment evaluations of Claude 3.5 Sonnet and o1                                                                                                       | Joint US AISI–UK AISI reports; the UK part is Crown copyright                                                                   |
| Congressional hearings with outside witnesses (1955: five records; 2023 Senate; 2026 House)                                                                       | Witness statements are the witnesses' works; one is a condensation of a copyrighted book                                        |
| 1966 National Commission report, its appendix studies and comment (5)                                                                                             | The appendix studies are by outside authors; the commission's status was not checked                                            |
| UN document BWC/MSP/2025/WP.14 (US statement)                                                                                                                     | A US statement published as a UN document                                                                                       |
| NASA conference papers (Vinge 1993, Kolasinski 1989)                                                                                                              | Authors not federal employees; NTRS "public use permitted" is not on the policy's list                                          |
| State legislative records that are not statutes: bill pages, histories, status pages, journals (CA, CO, IL, NY S6953, MI, TX)                                     | The policy names statutes; the government edicts doctrine may reach them, not decided                                           |
| Michigan HB 4668 as introduced                                                                                                                                    | A bill, not a statute                                                                                                           |
| State executive and agency documents: governors' messages and releases (CA, NY, MS), Illinois EO 2026-07, AG letters (CA, DE), Louisiana PSC order, county permit | Not statutes; not on the policy's list                                                                                          |
| EU GPAI Code of Practice chapters (Safety and Security, Transparency, Copyright) and first draft                                                                  | Drafted by independent chairs and experts; published by the Commission                                                          |
| ECB (10), EBA (2), EIOPA, ESRB, EuroHPC JU                                                                                                                        | Their own reuse rules; Decision 2011/833/EU covers Commission documents                                                         |
| UK government (DSIT, Cabinet Office, GOV.UK; 20+)                                                                                                                 | Crown copyright under the Open Government Licence: a licence, not on the policy's list                                          |
| China: TC260 AI Safety Governance Framework (5), GB 45438-2025 and catalogue entries, PBC reply letter, news items on gov.cn and cac.gov.cn                       | Standards and frameworks are not clearly Art. 5 documents; news is reporting; the reply letter is likely Art. 5 but not decided |
| Japan: e-Gov revision list; G7 Hiroshima Process documents                                                                                                        | A database record; international documents                                                                                      |
| Čapek, _R.U.R._ (1923 English translation)                                                                                                                        | Out of copyright in the US only; the translator died in 1970                                                                    |
| Lighthill report (1973)                                                                                                                                           | Crown copyright, not expired                                                                                                    |
| India PIB, Deutscher Ethikrat                                                                                                                                     | Not on the policy's list                                                                                                        |

## Checks

- `pnpm -s validate:data`: valid (2,560 entities, 8,941 claims, 2,522
  sources, 11,878 evidence records).
- `pnpm tsx scripts/quotation-basis-and-i22.ts --check`: stored records
  match the map.
- `pnpm -s check:privacy`: passed (before each push).
- Focused tests while working: `quotation-assessments.test.ts` and
  `framework-provisions.test.ts` passed.
- `pnpm check:changed` (full tier, every release rebuilt): Prettier,
  ESLint and types passed; unit tests 1,162 of 1,164 passed. The two
  failures followed from the change and were fixed: a law-comparison test
  used SB 53 Q05 as its paraphrased example (now Illinois Q10), and the
  generated `review/essay-starter-gaps.md` carries the dataset date
  (regenerated with `pnpm question:gaps`); both files then passed.
- The steps after the unit tests, run once on their own: build with budgets
  passed (every page within its budget; Laws compared 310.8 of 350 KB, Year
  381.9 of 400, Dossier 338.7 of 360), privacy scan passed, browser suite
  405 of 406 passed. The failure was the same example in
  `tests/browser/laws-compared.spec.ts`; after the same switch the spec
  passed (12 of 12).
- No limit raised.

## Open decisions

1. **Borderline sources** (table above). _Recommendation:_ leave them
   without a basis. If the maintainer wants more quotable texts, the two
   most useful additions are the Federal Reserve Board (federal agency;
   confirm its site's notice first) and the EU Code of Practice chapters
   (they hold the EU Code column of Laws compared).
2. **The 700-character passage cap.** A complete article or section longer
   than about 110 words cannot be quoted, so "up to a complete article" is
   bounded by it; § 1427(1) at 674 characters is near the cap.
   _Recommendation:_ keep the cap; quote the paragraph a claim needs.
3. **New York Chapter 96 quotations with ellipses** (ten passages). The
   ellipses mark omitted words at line breaks, one of them "together with
   its affiliates" in § 1420(10). _Recommendation:_ re-quote them as
   continuous strings in a short correction; not done here because the
   limit was not the reason.
4. **Pack references left in notes.** 268 Laws compared notes name the
   pack's cell ("cell ny-ch96:Q13") and 3,539 notes name a cross-family
   check item number ("item L2-001", "item 5"). The release-terms admission
   treated both as I22 defects for its own notes. _Recommendation:_ remove
   them in a follow-up correction like this one.
5. **The S8828 Assembly record** carries a basis (statute text) but also the
   bill summary and action list, of which two short passages are quoted.
   _Recommendation:_ keep the basis; the summary and actions are
   legislative records quoted in under 50 words.
6. **Showing the basis in the interface.** The source panel and exports
   print the reuse note, which now states the basis; the structured field
   is shown only in releases. _Recommendation:_ none needed now.
7. **Cross-family check.** This branch changes notes and re-quotes
   provisions without changing any proposition or status; no pack is
   admitted. _Recommendation:_ a short cross-family check of the nine
   re-quoted passages only if the maintainer wants one before merging.

## Maintainer decisions

2026-11-27: "Merge 208, as rec." Decisions 1–7 as recommended
(`review/decisions/answers-2026-11-27.md`): borderline sources keep the
limits; the 700-character cap stays; decisions 3 and 4 become follow-up
corrections; no cross-family check of the re-quoted passages.

## Next step

The planning thread reviews the branch and opens the pull request; the
maintainer merges.
