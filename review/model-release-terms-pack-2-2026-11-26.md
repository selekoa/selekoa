# Model release terms, Pack 2 (licences): review note, 2026-11-26

Pack 2 of the project "Model release terms, edition by edition", run as one pack for backlog R17b (licences) and R17c (Chinese licences already in the dataset), as the maintainer asked on 2026-11-26 ("licences next"; one combined run). Scope and rules: [scope](../research/model-release-terms/scope.md), [plan](../research/model-release-terms/plan.md), [scoping decisions](model-release-terms-scope-2026-11-23.md#maintainer-decisions) 1, 2, 3, 5 and 7. The pack is [`research/model-release-terms/pack-2/`](../research/model-release-terms/pack-2/README.md) on branch `claude/licences-pack-302567`, from `main` at `26de2982`. It is a candidate pack: nothing in `data/`, the application, the schema or a release changes. Prepared by Claude (Opus 5.5). No same-family audit was run (open question 14). The cross-family check (Codex) is pending on a sealed brief.

## What the pack holds

- **42 licence texts in 25 families**, each read against all nineteen questions: 28 texts for R17b (Meta 6, Google 4, Mistral AI 4, Alibaba's Qwen 6, DeepSeek 1, xAI 3, Cohere 1, Microsoft 1, and the shared Apache 2.0 and MIT texts) and 14 for R17c (Tencent 4, 01.AI 3, StepFun 1, MiniMax 3, Moonshot AI 2, iFlytek 1).
- **798 cells**: 414 stated, 13 partly, 371 not found. The six licence questions have cells for the first time: Q02 42 stated; Q04 17 stated, 3 partly, 22 not found; Q05 41 stated, 1 partly; Q06 40 stated, 2 not found; Q07 42 stated; Q10 17 stated, 25 not found. Headline questions: weapons (Q11) 8 stated; military (Q12) 16 stated; surveillance and policing (Q13) 10 stated; government users (Q14) none; places excluded (Q15) 7 stated, 5 partly.
- **Read with the policy (`readWith`).** 16 cells rest on an admitted Pack 1 policy edition (Llama Q11, Q12 and Q15; Gemma Q13; xAI Q11) and repeat that policy cell's passages; every other cell of a licence that incorporates a policy records the policy cell it searched (`policyCell`).
- **Existing records cited (R17c).** 28 cells cite existing dataset claims (`cites`) and reuse their evidence passages: Tencent's military, territory, threshold and training items; Yi's non-commercial, derivatives, military, competing-products and registration items; StepFun, MiniMax, Kimi and iFlytek items. Nothing already in the dataset is recorded twice.
- **95 sources** (address, pinned commit or capture, HTTP status, SHA-256, retrieval date, word count); **40 `published`**, **6 `supersedes`** and **14 change records** (13 inferred from document comparison, 1 from Google's archive note); **11 release statements** under Apache 2.0 or MIT (Gemma 4, Mistral 7B and Small 3, Qwen2-7B and Qwen3, DeepSeek-R1 and V3-0324, gpt-oss, Grok-1, Phi-2's MIT file, Phi-4).
- **Verification** ([verification.json](../research/model-release-terms/pack-2/verification.json)): 179 quotations matched in their sources (51 of them reuse a policy cell's or a dataset claim's passage); every text within its quotation budget, the dataset's existing quotations included; one cell per text and question; every not-found cell has a recorded search, and every one whose text matches a standard search term sets a passage aside with its reason. 0 problems.

## Inventory decisions

The full table is in [pack.md](../research/model-release-terms/pack-2/pack.md#inventory-decisions). The points that change the inventory:

- **Meta.** The LLaMA licence of February 2023 (M1, "to locate") is printed inside the access-request form linked from the repository README, and survives in Internet Archive captures, in two wordings: the February text and, from a capture of 13 March 2023, a text with an export-control and sanctions item. The Llama 3.1, 3.2, 3.3 and 4 licences have one wording; 3.1 is kept apart because it incorporates a different policy edition (open question 1).
- **Google.** Four editions of the Gemma Terms of Use, not three: a "Last modified: March 24, 2025" edition sits between April 2024 and April 2026 in the captures and is not on Google's archive page.
- **Mistral AI.** The modified MIT licences of Devstral 2 and Mistral Medium 3.5 are one text (the year differs). Mistral Large 4's repository history starts on 2026-10-29, not September 2026. The MNPL was edited on its release day.
- **Qwen.** Q1, Q3 and Q4 are one text: the Qwen1.5-72B and Qwen2-72B licence files are byte-identical to Qwen-7B's, still printing "Release Date: August 3, 2023".
- **xAI.** The Grok 2 licence has three texts: 23 August 2025, a wording of 24 August under the same printed date, and the renamed xAI Community License Agreement of 4 November 2025.
- **Microsoft.** Phi-2's research licence was replaced by MIT on 2024-01-05, not 2024-02-06.
- **Cohere.** The licence page is the whole CC BY-NC 4.0 legal code with an Acceptable Use Addendum, unchanged except for the 2026 rename to Cohere Labs.

## Findings worth knowing now

What the texts say, not assessments of them.

- **Military use.** Named as forbidden in LLaMA (2023), the Llama 2 to 4 licences through their policies, DeepSeek's licence ("For military use in any way"), the Tencent Hunyuan and Hy licences, all three Yi agreements, and MiniMax's MiniMax-01 and M3 licences. No Gemma, Mistral, Qwen, xAI, Cohere, Microsoft, StepFun, Kimi or iFlytek licence names it. No licence names an exception for any user, and no licence has a Q14 passage.
- **Training other models.** The texts range from bans (Llama 2 and 3, the 2023 Tongyi Qianwen agreements, Grok 2 and xAI Community, MiniMax-01, Tencent) through permission on a naming or display condition (Llama 3.1 onward, the 2024 Qwen agreements) to bringing distilled models within "derivatives" (Gemma, DeepSeek, Yi, StepFun, iFlytek).
- **Places.** Tencent's licences exclude the European Union (from HunyuanVideo also the United Kingdom and South Korea); the Llama 3.2 policy excludes EU-domiciled persons from its multimodal models; LLaMA's February 2023 wording forbids access from an embargoed country and its March wording names sanctioned jurisdictions and restricted-parties lists; Qwen and iFlytek name China and the United States as places whose export controls may apply.
- **Changes binding on posting.** iFlytek's agreement takes effect on publication and treats continued use as acceptance; Yi's agreements reserve the right to update; 01.AI's commercial agreement notifies by email; no Western licence in the pack reserves a right to change its own text, though the Llama, Gemma, xAI and Cohere policies they incorporate change at a fixed address.

## Retrieval

Everything was retrieved by direct HTTP: pinned GitHub and Hugging Face files, official pages, and Internet Archive captures in the `id_` form, sequential and paced. No failure. The in-app browser was not needed. The 18 dataset sources of R17c were re-fetched and every SHA-256 matches the dataset. Leads not pursued: Mistral's statement of January 2025 moving models to Apache 2.0 (X4), Qwen-Image-2.1's research-licence file, and Gemma 4's release date (all in the brief's Part D).

## Open questions, with recommendations

Answer in the form "1 yes, 2 hold, 3 as recommended".

1. **Llama 3.1 against 3.2–4.** The licences have the same wording after masking names and dates but incorporate different policy editions (July 2023 and September 2024). _Recommended:_ keep two editions; the pairing rule makes the licence as read differ on Q11 and Q15.
2. **Cohere's pairing.** The licence was first captured in March 2024 with the March policy wording; from April 2024 the same address served the April wording, which adds a ban on commercial synthetic data (Q08). _Recommended:_ pair with the March wording (release-time pairing, as for Gemma and xAI) and keep the April wording in the Q08 note; no second licence edition, since the licence text did not change.
3. **Copyright and attribution years.** Mistral's two MIT-style licences, Qwen's 2026 licences, StepFun, MiniMax M2 and M3 and the Kimi licences print only a year ("Copyright (c) 2026 Qwen", "Attribution notice: 2025 - Mistral AI"). _Recommended:_ Q01 not found, with the year in the version metadata; the brief asks the checker the same question.
4. **gpt-oss.** Released under the plain Apache 2.0 text with a separate usage policy file. _Recommended:_ no licence cell is read with the gpt-oss policy, because the Apache text does not incorporate it; the release statement names both, and the policy keeps its own Pack 1 column.
5. **Release statements.** The plan foresaw about 30; the pack records 11 representative ones (one or two per developer). _Recommended:_ accept for this pack; a fuller list belongs with the table work if wanted.
6. **Kimi K2-Thinking.** Its licence file is identical to Kimi K2's, model name included, but the dataset holds it as a separate document (`kimi-k2-thinking-licence`). _Recommended:_ at admission, version `kimi-k2-licence` as the edition with both files as expressions, and leave `kimi-k2-thinking-licence` unversioned (no column); merging the entities is a separate correction.
7. **Silent edits as editions.** LLaMA's March 2023 wording (export-control item) and Grok 2's wording of 24 August 2025 (commercial condition) are kept as their own editions; MNPL's same-day edit and Llama 2's one-phrase edit are not. _Recommended:_ accept, by rule 4 (an edit that changes a question's status makes an edition).
8. **Export-control wording (Q15).** Qwen's and iFlytek's notices naming China and the United States are partly; general duties to comply with export or sanctions law (Llama, Grok, Phi, StepFun) are not found. _Recommended:_ accept and let the checker decide; hold where the families disagree.
9. **Use restrictions inside the licence (Q10).** Tencent's Exhibit A ("Acceptable Use Policy", updatable) and MiniMax-01's "Prohibited Uses Policy" count as an incorporated policy; DeepSeek's Attachment A ("Use Restrictions") and MiniMax M3's appendix ("Prohibited Uses") do not. _Recommended:_ accept: the criterion asks for a named policy, and the text's own label decides.
10. **Thresholds that trigger a display (Q04).** Qwen Community 1.0, MiniMax M2 and Kimi K2 set users-or-revenue thresholds whose consequence is displaying a name, not a licence. _Recommended:_ partly, as drafted; where a text has both kinds (StepFun, Kimi K3, Qwen3.8-Max), stated.
11. **Shared licences as columns.** Apache 2.0 and MIT are answered once each. _Recommended:_ admit them as two columns in a "Shared open licences" group at the end of the table, with The Apache Software Foundation and the Open Source Initiative as publishers (new organisations, or publisher literals if the maintainer prefers), and the release statements as `published`-style links from each developer's release.
12. **Apache copies already in the dataset.** The dataset holds Apache 2.0 files as separate documents for some Chinese releases (Yi-34B, Step3, Hy3, Intern-S1, ERNIE 4.5). _Recommended:_ leave them; linking them to the shared text is a separate correction, not this admission.
13. **Width of the table.** 25 new families double the column count (backlog I25). _Recommended:_ the admission adds the columns grouped by developer; layout, `readWith` display and the page budget are the interface session's (I25), measured after admission.
14. **Same-family audit.** The pipeline names a fresh-context audit by the preparing family; this session did not run one. _Recommended:_ go ahead with the Codex check now (86 items, every text and every change), and run a bounded Claude audit only of the cells the check disputes, in the adjudication.
15. **Next step.** _Recommended:_ paste the brief's prompt to Codex; adjudicate; then one admission on existing predicates (documents with versions, sources, `published`, `supersedes`, `changes_from`) and the cells, as a patch or minor release by the operating guide's rule, after any other data branch has merged.

## Cross-family check

Sealed brief on branch `claude/model-release-terms-pack-2-brief` (commit `28f8e32e`), cut from `origin/main` at `26de2982` and holding only [`research/model-release-terms/pack-2/cross-family-brief-2026-11-26/`](../research/model-release-terms/pack-2/cross-family-brief-2026-11-26/00-start.md) and its `seal.json`. 86 items, none quoting the pack's answers:

- Part A, 42 text items: for every licence text, its dates and Q01, Q04, Q08 and Q11–Q15, read with the incorporated policy where there is one (the developer's admitted policy editions are listed as candidates, without the pack's pairing);
- Part B, 14 change items: one for every change record;
- Part C, a seeded sample of 30 cells on the other questions (seed 20261133);
- Part D, the release statements, and the omissions to test.

Seal (also in `seal.json`): pack branch `claude/licences-pack-302567` at commit `bdaf4dad048cda32c054e90b4940961074f0ca9e`; SHA-256 of `research/model-release-terms/pack-2/cross-family-verdicts-2026-11-26.json` `d88d2f8263a750ff1932bbe59580b570abaa3636cab89f5c65abc86689eac8ce`, `pack.json` `02bbbda530ded9a4a85b5e4dd9f38da17c7f00b3ed508ac6411af41e833d2248`, `verification.json` `2ba27e16075d4d8b3f89b277d90599233f48a8b4cde098e26500a166c056666f`. Part B items name the questions the change bears on, which shows where the pack found a change but not what it found.

**Ready-to-paste Codex prompt:** the text block in the brief's `00-start.md`, section "Ready-to-paste prompt" (on the brief branch). The maintainer's step: paste it, then say "codex done".

## Adjudication

The check ran on 2026-11-27 (Codex, GPT-6; report [`cross-family-check-2026-11-26.md`](../research/model-release-terms/pack-2/cross-family-check-2026-11-26.md)). Its adjudication, with the blindness verified from Git (no breach; 3 of 3 sealed hashes match), the disputed cells reread and one combined list of decisions replacing the open questions above, is [`model-release-terms-pack-2-adjudication-2026-11-27.md`](model-release-terms-pack-2-adjudication-2026-11-27.md). Its outcomes are applied to the drafts; the maintainer’s answers go under "Maintainer decisions" below when given.

## Checks run

`node research/model-release-terms/pack-2/build.mjs all`: 798 cells, 0 problems. ESLint and Prettier on the pack folder passed. `pnpm check:changed` (docs tier) passed: Prettier, ESLint on the pack's scripts, 25 test files (350 tests, 1 skipped), the coverage block and `check:privacy`. No data, build or browser checks: nothing outside `research/` and `review/` changed.
