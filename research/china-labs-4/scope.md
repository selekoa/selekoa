# China follow-ups (fourth collection): scope

A candidate research pack outside application data, for backlog item R10 ("China follow-ups"). It follows the [first](../../docs/china-atlas.md), [second](../china-labs-2/README.md) and [third](../china-labs-3/README.md) collections and works through the open leads their admission records left: [`review/china-labs-2-admission-2026-10-27.md`](../../review/china-labs-2-admission-2026-10-27.md) and [`review/china-labs-3-admission-2026-10-31.md`](../../review/china-labs-3-admission-2026-10-31.md) (§ Open leads). Nothing here is admitted. Admission needs the cross-family check ([brief](cross-family-brief-2026-11-18/00-start.md)), the maintainer's decisions and a separate authorised task.

## Questions

1. **CAC deep-synthesis filing batches 2 to 17, and the provincial lists.** When was each batch published, by whom, under what title, with how many rows; and which rows name the frontier developers already in the dataset?
2. **Legal names.** Which legal entities do official or company documents name for Moonshot AI's, ByteDance's and Alibaba's models and services?
3. **Earlier funding rounds** of StepFun and 01.AI: what is documented, by whom, and at what stage?
4. **Chinese wording** of the Beijing AI Principles (2019), the Yi commercial licence agreement and SenseTime's SenseNova 5.0 article, quoted from archive captures, where the dataset holds only paraphrases of the cross-family check's reading.
5. **The July 2025 Chinese AI safety commitment framework** and the AIIA commitments' later signatories.

## Rules

The [editorial policy](../../docs/editorial-policy.md) and the third collection's [drafting brief](../china-labs-3/drafting-brief.md) apply. In particular:

- Closest documentary source first: the CAC's own pages and attachments, a company's own legal pages, archive captures of the original pages. Reporting only where no company text or filing was found, as `sourceClass: reporting` and `sourceRole: secondary`. Wikipedia, Baidu Baike, Crunchbase and commercial registry aggregators are discovery aids only and are not cited.
- Chinese is quoted in the original. Every Chinese passage carries an English rendering marked as Selekoa's machine translation (`method: machine`, `humanVerified: false`, `by: Selekoa`).
- A filing or registration listed by a regulator records a completed procedure, not an approval or assessment; absence from a list is not recorded.
- No ownership, affiliation or group relation is inferred from a shared brand, a product name or a site. A company named on a list or in an agreement is recorded under the name printed; it is tied to a dataset record only by an exact alias or by a document of that record's own that names it.
- Reported, announced and completed rounds are kept apart; no round's amount is attributed to one investor; vague amounts (数亿美元) are recorded as worded, not converted to numbers.
- Event, publication, capture and check dates are kept apart.

## Deep-synthesis batches: the bounded rule

The CAC published nineteen batches of filed deep-synthesis service algorithms between 20 June 2023 and 30 October 2026, 8,606 rows in all. Batches 1 and 18 are already in the dataset (third collection). This pack:

- records, for each of batches 2 to 17 and 19, the CAC's publication (date, title, attachment) and the list's row count with its split by role, counted by the preparer (34 records);
- records rows only for **covered developers**: dataset organisations whose exact name (record name or alias) a list prints in its entity column. These are Zhipu AI, MiniMax, Moonshot AI, Baidu, StepFun, 01.AI, DeepSeek, iFlytek, Shanghai SenseTime, Shenzhen Tencent Computer Systems and BAAI (Shanghai AI Laboratory's names were not found);
- for each covered developer, records its **earliest row** in batches 1 to 18 and, where that row does not name the developer's model family (文心, 星火, 商量/日日新, 混元), also the earliest row that does (15 records);
- does not search batch 19 row by row (its PDF text layer breaks cells across lines);
- counts and leaves out every other covered row (70 of 85);
- counts the rows of four companies not mapped to a dataset record (北京抖音信息服务有限公司 25, 通义云启（杭州）信息技术有限公司 11, 阿里巴巴达摩院（杭州）科技有限公司 6, 杭州深度求索人工智能基础技术研究有限公司 1; 43 in all) and records two of them in the legal-names group, because a company text or a filing list names the same model or algorithm; 41 are left out.

## Provincial lists

Only Beijing's announcements were found on official channels (the municipal cyberspace office's WeChat account and the municipal government portal); their lists of services are images. The pack records the earliest and latest Beijing announcements read, with their stated counts, and no row. Shanghai's and other provinces' lists were not found on government domains.

## Left out

- Valuations; reported speech about rounds; participation records for investors named only in reporting.
- The framework's commitments I to V (restatements of the AIIA commitments), and a signatory list for it (none published in the sources read).
- Rows of the generative AI filing lists beyond the five recorded (the third collection's rule applies to those lists).
