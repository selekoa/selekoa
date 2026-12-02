# China follow-ups (fourth collection): candidate pack, 2026-11-18

Pack: [`research/china-labs-4/`](../research/china-labs-4/README.md). Preparing family: Claude. Checking family: GPT (Codex), not yet run. Backlog item R10.

## Counts

78 candidate records and 12 evidence items for 9 admitted records; 119 passages, all matched in two retrievals; 63 sources; 27 new entities (21 documents, 5 organisations, 1 public body). Deep-synthesis: 19 batches, 8,606 rows; 15 developer rows recorded, 70 covered rows and 41 unmapped rows left out (rule in `scope.md`). Five records rest on reporting alone. Details in the pack README.

## Retrieval failures

WeChat verification page (网信北京 post of 2 April 2024, not passed); CAICT disclosure site HTTP 404, captures a script shell (later AIIA signatories unnamed); registry sites (gsxt, MIIT ICP) not used; CAICT's own framework post, 01.AI's October 2026 announcement, Qwen's user agreement and Shanghai's lists not located; doubao.com, tongyi.aliyun.com and qianwen.com home pages script shells. No CAC connection failures. In-app browser not used.

## Decisions for the maintainer

1. **Deep-synthesis rule.** Record only each covered developer's earliest row (plus its first model-named row). _Recommend: accept._
2. **Batch 19** (October 2026) was published after the task was set; it is included with its count only. _Recommend: include._
3. **Tencent and SenseTime rows** are tied to their operating companies (the names printed), not the group records. _Recommend: accept; same for China III's SenseTime entry (D6 item 3)._
4. **Moonshot's second name** 北京月之暗面科技股份有限公司 (a joint-stock company, 2026 pages). _Recommend: add as an alias; record no conversion._
5. **Doubao and Qwen companies** (北京抖音信息服务有限公司, 北京春田知韵科技有限公司, 阿里巴巴达摩院（杭州）科技有限公司) become separate organisations, not linked to ByteDance or Alibaba. _Recommend: accept._
6. **Funding amounts** are only "several hundred million" in the sources; they are recorded as words, not numbers, and rest on reporting. _Recommend: admit as worded; if the schema needs a number, hold them._
7. **Investors named only in reporting** (StepFun's B round) get no participation records; Alibaba Cloud's 2023 lead of 01.AI is mapped by name. _Recommend: accept both._
8. **Quotations.** Replace five admitted paraphrases with direct Chinese quotations and add seven context items. _Recommend: accept._
9. **Earliest Chinese witness** of the Beijing AI Principles: BAAI's blog capture of July 2019, a new source. _Recommend: add._
10. **The 2025 framework text** comes from a republication (cww.net.cn) of CAICT's post. _Recommend: admit as primary with a note; ask the checker to look for the original._
11. **Later AIIA signatories**: only the count (22) is documented. _Recommend: admit the count; keep the names as an open lead._
12. **Beijing's October 2026 count** rests on a newspaper item on the city portal. _Recommend: admit, marked as reporting._
13. **No same-family fresh-context audit** was run. _Recommend: let the cross-family check stand as the independent check._

## Files the admission would add to `dist/`

About 104 pages (78 claim pages, 21 document pages, 5 dossiers); at about 1.3 files per page (recent builds), roughly **135 files** (range 105–160). Main is at 14,940, so the admission needs the budget of 18,000 first.

## Checks

| Check                               | Result                                                        |
| ----------------------------------- | ------------------------------------------------------------- |
| `tools.mjs verify` / `verify fresh` | 119 of 119 passages matched; no problems                      |
| XML recount of rows                 | agrees for all batches                                        |
| `pnpm check:privacy`                | Passed (planning thread, 2026-11-19)                          |
| Prettier on task-owned files        | Passed after formatting `verification.json` (planning thread) |
| `pnpm validate:data`                | Valid; `data/` unchanged from `main`                          |
