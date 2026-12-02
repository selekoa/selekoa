# Laws compared, second round: scope

Written before drafting, 2026-11-19. A candidate research pack that extends the admitted Laws compared collection (release 0.30.0) to the jurisdictions its second admission recorded as not yet read (decision 10, [`review/laws-compared-admission-2-2026-11-05.md`](../../../review/laws-compared-admission-2-2026-11-05.md)). Nothing here changes `data/`, the application, the schema or a release.

## Question and unit of record

The first round's question, fifteen questions, criteria, legend and four "partly" rules apply unchanged ([`../questions.json`](../questions.json)). One cell per instrument × question; a cell is stated, partly, not found, not applicable or not retrieved. The draft format is the first round's ([`../drafts/FORMAT.md`](../drafts/FORMAT.md)), with one addition: an instrument records its versions, amendments and implementing instruments in `versions`, separately from the cells.

## Rows, in this order

1. **Republic of Korea:** Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust (인공지능 발전과 신뢰 기반 조성 등에 관한 기본법), read with its Enforcement Decree.
2. **Japan:** Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies (人工知能関連技術の研究開発及び活用の推進に関する法律).
3. **China:** Provisions on the Administration of Deep Synthesis of Internet Information Services (互联网信息服务深度合成管理规定, 2022).
4. **China:** Provisions on the Administration of Algorithmic Recommendation of Internet Information Services (互联网信息服务算法推荐管理规定, 2021).
5. **Colorado:** SB 24-205, Consumer Protections for Artificial Intelligence, with every later act that amends or replaces it.

Rows are compared whether or not they meet the first round's inclusion rule (binding, and placing duties on developers or providers of frontier or general-purpose models); each row's standing note says how it relates to that rule, and the review note asks the maintainer which rows the page shows. Another enacted AI-specific law met while searching is added only if it clearly meets the inclusion rule; every other candidate is listed with the reason it was not added.

## Tiers

A row compares the provisions that address frontier or general-purpose models where the instrument has them. Korea's act has a tier set by training compute (Article 32) and a tier of "high-impact" systems set by field of use (Articles 33–35); the cells compare the compute tier and set the use-based tier aside by name, as the first round's EU row read only the general-purpose provisions of the AI Act. Instruments without a model-level tier are compared as written, and Q01–Q02 say whom they address.

## Rules

- **Authoritative text.** The original-language text on an official government or legislature site: law.go.kr (Ministry of Government Legislation) for Korea, e-Gov 法令検索 (Digital Agency) for Japan, cac.gov.cn or gov.cn for China, leg.colorado.gov for Colorado. Official English translations are context, never the quoted text.
- **Quotation.** Korean, Japanese and Chinese are quoted in the original with Selekoa's working translation. Each quote at most 50 words (Chinese and Japanese 100 characters; Korean counted in spaced words). Per-source budgets follow the editorial policy; none of these sources is quoted in the dataset yet.
- **Dates.** Enactment or passage, promulgation, signature, entry into force and application are different events. Amendments and enforcement decrees are recorded separately from the act, each with its number and dates. Computed dates are marked computed.
- **Not found is a finding,** bounded by the sections read and the terms searched; never an absence claim.
- No characterising words, no compliance inferences, biological and chemical provisions at policy level only.
- **Two retrievals.** Every source is retrieved twice, separately, by direct HTTP (`tools2.mjs fetch`, then `refetch`); every quotation must match both. Where direct retrieval of a search page failed, the in-app browser was used for that page only, and the pack says so.
