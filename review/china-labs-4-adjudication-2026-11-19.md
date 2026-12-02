# China follow-ups (fourth collection): adjudication of the cross-family check (2026-11-19)

**Recommendation: accept the pack as corrected here and admit it after the budget change.** Codex agreed with 81 of 90 items and partly with 9; it disagreed with none. All nine partial findings were right and are adopted, as are three points of added precision from items it agreed with. None changes a count, an entity or a record's subject; they correct how amended rows and two count notes are dated.

This note adjudicates, for the preparer (Claude family), the blind cross-family check of the pack in [`research/china-labs-4/`](../research/china-labs-4/README.md). OpenAI Codex (it reports "GPT-6"; no exact build) ran the check on branch `codex/china-labs-4-check`, completed at `fb15b32d`. Its two files are merged into this branch unchanged: [`cross-family-check-2026-11-18.md`](../research/china-labs-4/cross-family-check-2026-11-18.md) and its JSON. The pack record is [`china-labs-4-pack-2026-11-18.md`](china-labs-4-pack-2026-11-18.md); it, the brief and the verdicts file are left as Codex checked them. Nothing is admitted, `data/` is unchanged, and no PR is opened.

## Coverage

| Part                                   | Items | Agree | Partly | Disagree |
| -------------------------------------- | ----: | ----: | -----: | -------: |
| A1 deep-synthesis batches (blind)      |    14 |    14 |      0 |        0 |
| A2 developer rows (blind)              |    15 |     9 |      6 |        0 |
| A3 legal names and funding (blind)     |    15 |    14 |      1 |        0 |
| A4 Chinese wording in captures (blind) |    18 |    18 |      0 |        0 |
| A5 commitments and Beijing (blind)     |     8 |     6 |      2 |        0 |
| B direct items                         |    20 |    20 |      0 |        0 |
| **Total**                              |    90 |    81 |      9 |        0 |

- **All 90 items answered**, each with retrievals, verdict and reason. The brief's 63 sources were all reached; Codex's report lists 64 distinct URLs.
- **Blind order kept**, checked in Git: six answer commits in brief order (06:33 to 07:09 on 19 November), then the comparison (07:17). Every commit touches only the two report files. The 90 answers and retrieval arrays in the final JSON are identical to those committed at `998ef2b4`, before the verdicts file was opened. **Breach:** none found.
- **Retrieval failures**, as Codex records them (13): two sandbox failures on cac.gov.cn (then HTTP 200 by direct request); eight timeouts on the two CAICT report PDFs, including two attempts through a web-reader relay, until both were fully retrieved by direct curl (HTTP 200; 3,977,963 and 7,231,012 bytes); CAICT's disclosure site, HTTP 404; its two Internet Archive captures, HTTP 200 but a script shell with no roster. No browser was used. The relay attempts failed and nothing rests on them.
- **Not inspected by Codex:** the names, if any, in an embedded figure of CAICT's January 2026 report (an image). It says so.
- **Gap in the brief, not in the check:** the pack record's decision 10 meant to ask the checker to look for CAICT's own post of the 2025 framework, but the brief's item X063 did not ask for it. Codex did not search for it. A web search restricted to caict.ac.cn on 19 November found CAICT's reports that mention the framework, not the post.
- **Two later checks** Codex ran after committing its answers, both confirming the pack: the BAAI blog capture's embedded `publishedAt` (2019-05-25), and the earliest capture of the Qwen filing statement (19 July 2025).

## Findings

For each item flagged, I went back to the pack's two retrievals of 18 November (drafting and fresh) in `.local/china-labs-4/`; Codex's retrievals of 19 November give the same text. No new HTTP request was needed for any finding; the PDF tables were re-read locally with `pdftotext -table`.

| Item | Record                                      | Codex  | Source passage checked                                                                                                                        | Finding                                                                                                                                                                                                                                  |
| ---- | ------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| X015 | `c4-ds-batch01-entry-baidu`                 | partly | Batch 1 list, row 7, remarks: 2023年8月更新应用产品，新增文心一言APP和网站                                                                    | **Codex right.** The products quoted include two added in August 2023; the June 2023 month dates the batch only. Remark added as evidence; statement and time note qualified.                                                            |
| X019 | `c4-ds-batch01-entry-zhipu`                 | partly | Batch 1 list, row 3, remarks: 2023年8月更新应用产品，新增写作蛙网站和小程序                                                                   | **Codex right.** As X015.                                                                                                                                                                                                                |
| X024 | `c4-ds-batch02-entry-tencent-model`         | partly | Batch 2 list, row 103, remarks: 原算法名称“腾讯混元助手大模型”变更为“腾讯混元大模型算法” (undated; modality and use also changed)             | **Codex right.** The algorithm name is the amended one; the change is undated. The brand rule's choice of this row stands, since the original name also carries 混元.                                                                    |
| X026 | `c4-ds-batch05-entry-moonshot-ai`           | partly | Batch 5 list, counted row 91, remarks: 2024年8月 … 算法名称由月之暗面Moonshot-1语言模型算法变更为月之暗面Moonshot语言模型算法-1，新增关联产品 | **Codex right.** Name and Kimi products date from August 2024, not April 2024.                                                                                                                                                           |
| X027 | `c4-ds-batch05-entry-stepfun`               | partly | Batch 5 list, counted row 191, remarks: 原主体名称“上海阶跃星辰智能科技有限公司”变更为“上海阶跃星辰智能科技股份有限公司” (undated)            | **Codex right.** The joint-stock name is the amended entity name; it does not show the form in April 2024. The rule's choice stands (both names are covered). See new decision 16.                                                       |
| X029 | `c4-ds-batch14-entry-baai`                  | partly | Batch 14 list, row 71, remarks: 变更内容：产品变更 (undated)                                                                                  | **Codex right.** Products are the amended set.                                                                                                                                                                                           |
| X034 | `c4-legal-ds-batch02-entry-douyin`          | partly | Batch 2 list, row 31, remarks: 2024年8月 … 算法名称由云雀大模型算法变更为豆包大模型算法，新增关联产品 … 豆包(网站)                            | **Codex right, and the most material correction.** In August 2023 the row was the 云雀 (Skylark) algorithm; the 豆包 name and the Doubao website date from August 2024. Statement, time note, qualification and searched note rewritten. |
| X067 | `c4-cm-aiia-signatories-22`                 | partly | 人民网, 18 July 2025: 7月16日，在…第十五次全会上 … then 截至目前，已有22家企业签署承诺                                                        | **Codex right.** The article does not tie its "as of now" to the plenary day. The count is now "reported on 18 July 2025", not "as of 16 July".                                                                                          |
| X069 | `c4-prov-bj-registrations-2025-03-count`    | partly | 截至3月14日，我市新增34款已完成登记的生成式人工智能服务，累计已完成46款                                                                       | **Codex right.** 新增 has no stated baseline; "since the previous announcement" removed and the gap stated.                                                                                                                              |
| X032 | `c4-legal-cac-genai-2024-04-entry-moonshot` | agree  | April 2024 list, row 16: Beijing-MoonShot-20231016, 备案时间 2023/11/3                                                                        | **Codex right (added precision).** The pack's note implied the row has no filing date; it has one. Filing time added.                                                                                                                    |
| X038 | `c4-legal-cac-genai-2024-04-entry-damo`     | agree  | April 2024 list, row 11: ZheJiang-TongYiQianWen-20230901, 备案时间 2023/9/12                                                                  | **Codex right (added precision).** Filing time added; the same done for row 3 (云雀, 2023/8/31, X033).                                                                                                                                   |
| X037 | `c4-legal-cac-genai-2026-08-entry-chuntian` | agree  | August 2026 list, row 1003: Beijing-DouBaoShouJiZhuShou- / 202603120194 (two-line cell), 备案时间 2026/7/15, between rows 1002 and 1004       | **Codex right.** The table layout aligns the number the pack had left out. Number and filing time added, with the alignment method stated; the quotation is unchanged.                                                                   |

The other 78 agreements need no change. Codex's agreed reasons on the Beijing AI Principles quotations (X051–X057), the Yi licence (X046–X050, X058–X059), SenseNova (X060–X062), funding (X041–X044) and the framework (X063–X066) restate the pack's own qualifications.

**Claude right against Codex:** none. **Unresolved:** none of the findings; the open leads are below.

## Changes to the pack

Commits `b7e7f1ed`, `6757dfde` and `62258ea9`, plus the StepFun sentence in this commit.

- [`gen-deep-synthesis.mjs`](../research/china-labs-4/gen-deep-synthesis.mjs) now reads each recorded row's remarks column and fails if a recorded row has remarks without a stated treatment. For the six rows with remarks it adds the remark as a second, `context` evidence item (a quotation with a translation), a sentence to the statement, a sentence to the time note (the batch month dates the batch, not the amended wording) and a sentence to the qualification. No other recorded row carries remarks.
- [`drafts/legal-names.json`](../research/china-labs-4/drafts/legal-names.json): the Douyin batch-2 row as above, with its remark as evidence; filing times for the three April 2024 rows; the Chuntian row's number and filing time; the Moonshot qualification no longer says StepFun's two names lack a stated change (the CAC remark states one, undated).
- [`drafts/commitments.json`](../research/china-labs-4/drafts/commitments.json) and [`drafts/provincial.json`](../research/china-labs-4/drafts/provincial.json): the two count notes (X067, X069).
- [`README.md`](../research/china-labs-4/README.md): status, passage counts and a new limit on amended list rows.
- `pack.json`, `pack.md` and `verification.json` regenerated. The pack now has 78 records and 126 evidence passages (114 on the records, 12 for admitted records; 104 quotations, 22 paraphrases), all matched against both retrievals with no problems.

The earlier wording of the amended rows is not recorded: no earlier version of the lists was retrieved. Earlier captures of the CAC attachments may exist in the Internet Archive; they are a lead, not a requirement.

## Decisions for the maintainer

1. **Deep-synthesis rule** (earliest row per developer, plus its first model-named row). _Recommend: accept._ Unchanged; Codex agreed with all 15 rows' identity and positions.
2. **Batch 19** included with its count only. _Recommend: include._ Codex reproduced the count.
3. **Tencent and SenseTime rows** tied to their operating companies. _Recommend: accept, and the same for China III's SenseTime entry._
4. **Moonshot's joint-stock name** 北京月之暗面科技股份有限公司. _Recommend: add as an alias; record no conversion._ Codex agreed (X030, X031).
5. **Doubao and Qwen companies** as separate organisations, not linked to ByteDance or Alibaba. _Recommend: accept._ Note that the Douyin company's Doubao row was named 云雀 until August 2024 (X034).
6. **Funding amounts** in words ("several hundred million"), resting on reporting. _Recommend: admit as worded; hold them if the schema needs a number._
7. **Investors named only in reporting** get no participation records; Alibaba Cloud's 2023 lead of 01.AI mapped by name. _Recommend: accept both._
8. **Quotations**: five paraphrases replaced by Chinese quotations, seven context items added. _Recommend: accept._ Codex agreed with all twelve.
9. **Earliest Chinese witness** of the Beijing AI Principles (BAAI blog capture). _Recommend: add._ Codex confirmed the post's embedded publication date, 25 May 2019.
10. **The 2025 framework text** from the cww.net.cn republication of CAICT's post. _Recommend: admit as primary with the note; add CAICT's January 2026 industry report (printed p. 56) as a second source for the release._ The original post was not asked for in the brief and not found by a later search; keep it as a lead.
11. **Later AIIA signatories**: count only (22). _Recommend: admit the count; keep the names as an open lead._ Updated: the count's date is now "reported 18 July 2025" and "as of" the January 2026 report; a figure in that report, not yet inspected, may name signatories.
12. **Beijing's October 2026 count** from a newspaper item on the city portal. _Recommend: admit, marked as reporting._ Codex agreed (X070).
13. **No same-family fresh-context audit.** _Recommend: let the cross-family check stand as the independent check._ It covered all 90 items blind or direct and found no error of identity or count.
14. **New. Amended list rows.** Seven recorded rows carry later amendments; each now quotes the remark and dates only the batch. _Recommend: accept this treatment, and apply the same remark check to the third collection's admitted rows of batches 1 and 18 when next touched._
15. **New. Filing times and one aligned number** from the generative AI lists' table layout (three filing times; the Chuntian number and filing time). _Recommend: accept._ Both families aligned them independently.
16. **New. StepFun's name change.** The CAC remark states, undated, that the filing's entity name changed from the limited to the joint-stock company. _Recommend: record it in the qualification only (as now); no conversion date._

## Files the admission would add to `dist/`

Unchanged by the adjudication: no record, document or entity was added or removed. About 135 files (range 105–160); main was at 14,940, so the budget of 18,000 comes first.

## Checks

| Check                                                              | Result                                                                                                      |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Codex answer arrays at `998ef2b4` vs final JSON (node)             | 0 of 90 changed                                                                                             |
| `node research/china-labs-4/gen-deep-synthesis.mjs`                | 49 claims, 38 sources; no long-quote warnings; remark check passed                                          |
| `node research/china-labs-4/tools.mjs merge`                       | 6 drafts: 44 entities, 63 sources, 78 claims                                                                |
| `tools.mjs verify` / `verify fresh`                                | 126 of 126 passages matched in both; no problems                                                            |
| `tools.mjs render`                                                 | pack.md: 78 records                                                                                         |
| `pdftotext -table` on the April 2024 and August 2026 lists, page 1 | Filing times for rows 3, 11, 16 and row 1003's number confirmed                                             |
| Prettier on task-owned files                                       | Passed (`prettier --check` on this note and `research/china-labs-4/`)                                       |
| Editorial review tests                                             | `vitest run src/editorial/seed-review.test.ts --maxWorkers=2`: 15 of 15 passed                              |
| `pnpm check:privacy`                                               | Passed (3,041 indexed files)                                                                                |
| `pnpm validate:data`                                               | Valid; `data/` unchanged from the pack branch and from the merge base with `main` (main has moved on since) |
