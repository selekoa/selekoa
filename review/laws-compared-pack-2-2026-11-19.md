# Laws compared, second round: candidate pack, 2026-11-19

Review note for the candidate research pack [`research/laws-compared/round-2/`](../research/laws-compared/round-2/README.md). It reads the jurisdictions that the second admission listed as not yet read (decision 10 of [`laws-compared-admission-2-2026-11-05.md`](laws-compared-admission-2-2026-11-05.md)): Korea first, then Japan, China's deep-synthesis (2022) and algorithmic-recommendation (2021) provisions, and Colorado SB 24-205. Same questions, criteria, legend, "partly" rules and cell format as the first round.

- **Prepared by:** Claude (Opus 5.5), one session, 2026-11-19, on branch `claude/laws-compared-2-pack-edd310`. Korean, Japanese and Chinese read in the original.
- **Checked by:** not yet. The blind brief for Codex is ready: [`research/laws-compared/cross-family-brief-2026-11-19/00-start.md`](../research/laws-compared/cross-family-brief-2026-11-19/00-start.md), which opens with a ready-to-paste start prompt.
- **State:** candidate pack outside application data. `data/`, the application, the schema and releases are untouched. Nothing is human-reviewed or admitted.

## Rows and coverage

90 cells (6 rows × 15 questions): 42 stated, 20 partly, 23 not found, 5 not applicable, none not retrieved. 79 passages: 78 quotations and one paraphrase of a structured record.

| Row                                                                                       | Standing                                                                  | Stated | Partly | Not found | Not applicable |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -----: | -----: | --------: | -------------: |
| `kr-ai-basic-act`: Korea, AI Basic Act (Act No. 20676), with its decree                   | binding; in force 22 January 2026                                         |      8 |      3 |         3 |              1 |
| `jp-ai-promotion-act`: Japan, AI Promotion Act (Act No. 53 of 2025)                       | binding; in force 4 June 2025 (Chapters 3–4 from 1 September 2025)        |      4 |      1 |         9 |              1 |
| `cn-deep-synthesis`: China, Deep Synthesis Provisions (Order No. 12)                      | binding; addressed to service providers and technical supporters          |      6 |      6 |         2 |              1 |
| `cn-algorithm-recommendation`: China, Algorithmic Recommendation Provisions (Order No. 9) | binding; addressed to service providers                                   |      9 |      3 |         2 |              1 |
| `co-sb24-205`: Colorado SB 24-205, as amended by SB 25B-004                               | binding; part 17 repealed and re-enacted by SB 26-189 from 1 January 2027 |      9 |      5 |         1 |              0 |
| `co-sb26-189`: Colorado SB 26-189                                                         | binding; in force 1 January 2027 (listed provisions on passage)           |      6 |      2 |         6 |              1 |
| **Total**                                                                                 |                                                                           | **42** | **20** |    **23** |          **5** |

**Per jurisdiction.**

- **Korea.** The act's duties fall on "AI business operators" (인공지능사업자). Article 32 requires operators of AI systems above a training-compute threshold to identify, assess and mitigate risks over the life cycle, to build a risk management system, and to submit the results to the Minister of Science and ICT. Enforcement Decree Article 24 sets the threshold at 10^26 floating-point operations, together with two further conditions (state-of-the-art technology; wide and serious risk to life, safety and fundamental rights). The cells compare this compute tier. The "high-impact AI" tier (Articles 33–35), defined by field of use, is set aside by name. Breach of Article 32 carries no fine of its own: a fine of up to 30 million won applies to not complying with a corrective order (Article 43(1)(3)). Amendments and the decree are recorded apart from the act, with their numbers and dates: Act No. 21065 (2025-10-01), Act No. 21311 (2026-01-20), Presidential Decrees No. 36053, 36506 and 36580. No incident-reporting or whistleblower provision was found.
- **Japan.** A promotion act. Its only business duty is that businesses developing, providing or using AI (活用事業者) must cooperate with state and local measures (Article 7). It sets no threshold and no penalties, and no body enforces it. Nine cells are not found, each with its search. Article 13 (guidelines in line with international norms) is the Q15 passage.
- **China, deep synthesis.** Duties fall on providers and technical supporters. Periodic review of algorithmic mechanisms applies to all of them; a security assessment, done in-house or by an entrusted professional institution, applies to models and templates with listed functions (Article 15). Filing runs through the Algorithmic Recommendation Provisions (Article 19). Penalties are by reference to other laws.
- **China, algorithmic recommendation.** Its scope covers generative and synthetic algorithms (Article 2). It requires periodic assessment of algorithmic mechanisms, models, data and results (Article 8), and filing within ten working days with an algorithm self-assessment report (Article 24). Authorities carry out security assessment of the services (Article 28). The fine is up to 100,000 yuan where other laws are silent (Article 31).
- **Colorado.** SB 24-205 addresses developers and deployers of "high-risk" AI systems, defined by use in consequential decisions. Developers must publish a risk statement, give deployers documentation, and report algorithmic discrimination to the Attorney General within ninety days. An affirmative defence refers to the NIST AI RMF and ISO/IEC 42001. SB 25B-004 moved the start of the duties from 1 February 2026 to 30 June 2026. SB 26-189 repeals and re-enacts the part from 1 January 2027 around "covered ADMT". It keeps developer documentation for deployers and drops the risk statement, the Attorney General reporting and the framework references. Session Laws chapters are the quoted texts; the signed-act PDFs are scans.

**Other candidates.** Viet Nam's Law on Artificial Intelligence (No. 134/2025/QH15) came up in a discovery search. It is reported as in force on 1 March 2026, but whether it addresses general-purpose models could not be told without its official text, so it was not added: a candidate for the next round. Six other laws the preparer knows of were not searched or read (`integrator.json`).

## Verification

Every source was retrieved twice, separately, by direct HTTP on 2026-11-19 (`tools2.mjs fetch`, then `refetch` into a second cache). All 78 quotations match both retrievals ([`verification.json`](../research/laws-compared/round-2/verification.json)). Every source except the three Colorado bill pages served identical bytes both times. The bill pages change on every request (a session token), and their quotations still matched. No quotation exceeds 50 words, or 100 characters of Chinese or Japanese. No source exceeds its quotation budget: the highest are cn-algorec at 382 of 400 characters and cn-deepsynth at 331 of 400. The two Chinese drafts first quoted 574 and 581 characters and were cut to the operative words. Printed page numbers in the Colorado locators were checked against the PDFs; six locators were corrected.

## Retrieval failures and limits

- **law.go.kr (Korea).** The public law page loads its text from a body address (`lsInfoR.do`), which the pack cites, with the public page as `officialUrl`. The administrative-rule search returned an empty shell to direct HTTP (GET and POST). Its title search was made in the in-app browser, for that page only: neither ministerial notice that the act and decree call for was located (Article 32(3) on implementation; decree Article 24(2) on calculating compute). No National Assembly record was retrieved, so the date of passage is not recorded. The decree's attached tables, including the fine schedule, were not read. The KLRI English translation was not used.
- **e-Gov (Japan).** The keyword search API returned error 500001, so the Cabinet Order fixing 1 September 2025 was not located. That date rests on e-Gov's revision record. No Diet record was retrieved.
- **China.** CAC pages served without failures. No search for amending orders was made beyond the CAC pages themselves, and the gov.cn copies were not retrieved.
- **Colorado.** The signed acts are scans: SB 25B-004 has no text layer, and the other two have OCR text with errors. The Session Laws chapters were used instead, with the bill pages for history. leg.colorado.gov answers HTTP 406 without a browser-like `Accept` header, which the tool now sends. In the SB 25B-004 chapter the text layer keeps struck words beside inserted ones, so quotations use inserted or unchanged words only. Not retrieved: the Consumer Protection Act's penalty section (6-1-112), the state constitution's safety-clause rule, Attorney General rules, and court proceedings.
- **Internet Archive.** The availability service lists captures for some sources; none was opened.
- **Word counts.** Korean is counted in spaced words and Chinese and Japanese in characters, as the first round counted Chinese. `documentWords` include some page chrome, so they over-count. Every source is above 2,000, so its limit is 400 either way, except the Colorado SB 25B-004 chapter (1,819 words; limit 181; 15 used) and the bill pages.
- **Model families.** One family (Claude) drafted, integrated and verified. No same-family fresh-context audit was run (decision 9).

## Files the admission would add to `dist/`

About 85 cell records (90 cells less 5 not applicable), about 8 instrument and version records, and 8 document pages: the Korean act and decree, the Japanese act, the two Chinese provisions, and Colorado SB 24-205, SB 25B-004 and SB 26-189. The question pages and the collection page already exist. The first round's part 2 added 189 files for 145 cells (about 1.2 files a record, after the page and question pages). On that ratio, this admission adds about **120 files** (range 95–160). Main is at about 15,000 and China IV adds about 135, so the total after both is about 15,255, within the budget of 18,000.

## Decisions for the maintainer

1. **Which rows the page shows, and how they are grouped.** Korea meets the first round's inclusion rule through Article 32. Japan places no developer duties beyond cooperation. The Chinese provisions address service providers, as the first round's Chinese rows do (decision 8a). Colorado addresses AI in consequential decisions, not frontier or general-purpose models.
   - **a.** Korea, Japan and both Chinese rows in the main table, each with its standing. Colorado as one row in a separate group, "Laws on AI in consequential decisions", after the main table: SB 26-189 by default, and SB 24-205 as amended as its earlier version, as New York's two chapters are shown (decision 3a).
   - **b.** Korea and the Chinese rows only; Japan and Colorado recorded as read and excluded, with their cells kept in the pack.

   _Recommendation: a._ It answers the question decision 10 left open and keeps the two kinds of law apart.

2. **Korea's tiers.** The cells compare the compute tier (Article 32 with decree Article 24) and set the use-based high-impact tier aside by name, as the EU row reads only the general-purpose provisions. _Recommendation:_ accept.
3. **Korea's decree read with the act.** One row, with the decree as a source read with it and recorded separately in the versions list, as the EU row reads the Digital Omnibus. _Recommendation:_ accept.
4. **Korea Q08 and Q13.** Q08 is partly: the Article 32(2) submission has no stated content or trigger, both left to a notice that was not located. Q13 is stated, with a note that the fine attaches to not complying with a corrective order. _Recommendation:_ accept both as drafted.
5. **Japan Q15.** Stated, because Article 13 refers to state guidelines in line with international norms. _Recommendation:_ keep stated, with the relation "refers to". If Q15 should cover only codes or standards that bear on compliance, make it not found.
6. **China, Algorithmic Recommendation Q06.** Stated: Article 28(1) makes security assessment of the services a task of the authorities. _Recommendation:_ keep stated, with the note that the assessment is of the service. Make it partly if an assessment of a service falls short of one of a model.
7. **China Q07 and "promptly" (及时).** Both Chinese rows are partly. The reports concern discovered illegal content, not incidents. In the Deep Synthesis Provisions "及时" qualifies the report itself, and rule 3 covers "without undue delay". _Recommendation:_ keep partly, because the subject is content, not incidents. Do not extend rule 3 to "及时" without a further case.
8. **Colorado SB 24-205 Q05.** Partly: a duty of reasonable care and a duty to describe how the system was evaluated, with no stated duty to evaluate. _Recommendation:_ keep partly. Make it not found if the first round's EO 14110 reading (reporting is not testing) applies strictly.
9. **No same-family audit.** _Recommendation:_ let the cross-family check, which covers all 90 cells blind, stand as the independent check, as for China IV.
10. **Viet Nam.** _Recommendation:_ read Law No. 134/2025/QH15 in the next round from the official Vietnamese text. Add a row only if it places duties on developers or providers of general-purpose models.
11. **Admission shape.** No new schema appears to be needed: law cells, translations and paraphrased cells exist since schema 2.31. Admission adds the rows to the collection definition, a group for Colorado if decision 1a, and the versions as document and standing records. _Recommendation:_ one admission, after the cross-family check and its adjudication.

## Checks

| Check                                                                                      | Result                                                                                                      |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `node research/laws-compared/round-2/tools2.mjs checkcells <group>.json` (each group)      | No problems for korea, japan, china, colorado after the Chinese trims and the Colorado page corrections     |
| `node research/laws-compared/round-2/tools2.mjs all`                                       | 90 cells, 6 instruments; 78 of 78 quotations matched in both retrievals; 0 problems, 0 budget overruns      |
| `node research/laws-compared/round-2/tools2.mjs brief 2026-11-19`                          | 158 items (A 90, B 68); rerun with `all` and Prettier gives no change to the committed files                |
| `npx prettier --write` / `--check` on `research/laws-compared/` (task files) and this note | Passed                                                                                                      |
| `npx vitest run src/domain/law-comparison.test.ts src/editorial --maxWorkers=2`            | 11 files, 60 tests passed                                                                                   |
| `pnpm validate:data`                                                                       | Valid (2,478 entities, 8,148 claims, 2,342 sources, 10,902 evidence records); `data/` unchanged from `main` |
| `pnpm check:privacy`                                                                       | Passed (3,076 indexed files)                                                                                |

## Next step

1. **Maintainer:** paste the start prompt in [`00-start.md`](../research/laws-compared/cross-family-brief-2026-11-19/00-start.md) into a Codex session (branch `codex/laws-compared-2-check`).
2. Adjudication of the check against the pack, then the decisions above, then one admission.
