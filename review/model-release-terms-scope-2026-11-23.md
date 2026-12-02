# Model release terms: scope, 2026-11-23

The scoping folder [`research/model-release-terms/`](../research/model-release-terms/README.md) on branch `claude/model-release-terms-scope-92cf2f`, from `main` at `72c9eefa`. It lists the documents and editions, proposes the fixed question set, the modelling and the plan for a pack. It changes no data, code, schema or release. Prepared by Claude; nothing here has been checked by another model family, and nothing is a candidate record yet.

## What the folder holds

- [scope.md](../research/model-release-terms/scope.md): a release-terms text is one edition of a model licence, of a usage policy, or of a developer's statement that qualifies a policy for named users (government, defence). Columns are document families; texts are editions.
- [inventory.md](../research/model-release-terms/inventory.md): editions per developer (Meta, Google, Mistral, Alibaba/Qwen, DeepSeek, OpenAI, Anthropic; xAI, Cohere and Microsoft as cheap additions), with date basis, address, retrieval route and status, and what the dataset already holds.
- [questions.json](../research/model-release-terms/questions.json): 19 fixed questions, from edition date to training data, including weapons (Q11), military and warfare (Q12), surveillance and policing (Q13) and government users (Q14).
- [modelling.md](../research/model-release-terms/modelling.md): existing predicates carry documents, editions, publication, replacement and stated changes; the grid needs one minor schema release ("release-terms cells", copied from law cells) and a generalised comparison page.
- [plan.md](../research/model-release-terms/plan.md): size, pack split, retrieval for Codex, risks.

## Open questions

Answer in the form "1 yes, 2 hold, 3 as recommended".

1. **How many packs?** About 55–70 texts and 750–980 cells in all. _Recommended:_ two packs, policies and government statements first (about 300–400 cells), licences second (about 450–580), each one run with checkpoints and its own sealed brief. The alternative is five or six packs of about 150 records, by developer.
2. **Which developers?** _Recommended:_ the seven named, plus xAI, Cohere and Microsoft's Phi (few editions, open histories), plus Google's Generative AI Prohibited Use Policy as the Gemini counterpart of OpenAI's and Anthropic's policies.
3. **Chinese licences already in the dataset** (Tencent, Yi, StepFun, MiniMax, Kimi and others, about 15 texts)? _Recommended:_ a later third pack; their pinned sources need no new retrieval, and their existing military-use provisions would be cited, not recorded twice.
4. **Terms of service** (OpenAI's and Anthropic's clauses on using outputs to build competing models)? _Recommended:_ out for now. Q08 records what licences and policies say; the terms of service are a follow-up if wanted.
5. **Licence read with its usage policy?** Llama and Gemma licences put their use limits in a separate policy. _Recommended:_ yes: a licence cell may rest on the policy edition it incorporates, named in a `readWith` field, and the policy edition is also its own column.
6. **Schema change?** _Recommended:_ yes, one minor release ("release-terms cells", 19 questions `RT.Q01`–`RT.Q19`), copied from law cells with the `readWith` addition. Documents, sources, publication and stated changes go in first on existing predicates.
7. **One edition or two?** Many licences are re-issued with only the model name and date changed. _Recommended:_ treat such texts as one edition with several copies (convention C5), decided by a mechanical comparison and listed; any other difference makes a new edition.
8. **New document subtype "Usage policy"?** Policies are typed "Web page" today. _Recommended:_ yes (closed-list change, no schema change).
9. **Reported readings of changes** (for example that OpenAI "removed the military ban" in January 2024)? _Recommended:_ the cells record each edition's own words and the change is an inferred comparison; press reports are leads, and enter only as an assessment record with two sides if competent sources disagree about what the change does.
10. **Comparison page?** The Laws compared code is written for law questions only. _Recommended:_ a separate interface session after the schema admission generalises it to take a question set, rather than copying it.
11. **Roles?** _Recommended:_ Claude prepares; Codex checks blind on a sealed brief and renders the few archive captures (Anthropic 2023, OpenAI 2023) that the in-app browser cannot.
12. **Period?** _Recommended:_ from LLaMA (February 2023) to the pack's check date; OpenAI's use-case guidelines of 2021–2022 appear only through its change log.

## Findings worth knowing now

- OpenAI's Usage Policies changed again: an update announced 21 October 2026 took effect on 20 November 2026. Its change log says it clarifies restrictions on training other models and sets approval requirements for national-security and law-enforcement uses; the page also describes case-by-case exceptions for named partners.
- Anthropic's version history lists five editions (2023-09-15, 2024-06-06, 2024-06-26, 2025-09-15, 2026-11-12); captures of an Acceptable Use Policy go back to July 2023, before the first listed edition.
- New licences in 2026: Mistral released Mistral Large 4 under a new "Mistral Ecosystem Open-Weight License", and Qwen released Qwen3.8 models under a "Qwen Community License 1.0" and a "Qwen3.8-Max License". DeepSeek's releases through October 2026 give MIT.
- Google's Gemma terms have an official archive (February and April 2024) and a current edition dated 1 April 2026; Gemma 4 is under Apache 2.0, outside the Gemma terms.

## Checks run

`pnpm check:changed` (docs tier): Prettier, 17 test files (269 tests) and the coverage block passed; `pnpm check:privacy` passed. No data, build or browser checks were needed.

## Maintainer decisions

2026-11-24, in the maintainer's words: "all as recommended". Every open question above is decided as its recommendation:

1. Two packs: policies and government statements first, licences second; each one run with checkpoints and its own sealed brief.
2. Developers: Meta, Google, Mistral, Alibaba (Qwen), DeepSeek, OpenAI and Anthropic, plus xAI, Cohere and Microsoft's Phi, plus Google's Generative AI Prohibited Use Policy.
3. Chinese licences already in the dataset: a later third pack.
4. Terms of service: out for now.
5. A licence cell may rest on the policy edition it incorporates, named in `readWith`; the policy edition is also its own column.
6. One minor schema release, "release-terms cells" (`RT.Q01`–`RT.Q19`), after the records on existing predicates.
7. Texts differing only in model name and dates are one edition with several copies, decided by a mechanical comparison and listed.
8. Document subtype "Usage policy" added to the closed list.
9. Press readings of changes are leads; an assessment record with two sides only where competent sources disagree.
10. The comparison page is generalised in a separate interface session after the schema admission.
11. Claude prepares; Codex checks blind on a sealed brief and renders captures the in-app browser cannot.
12. Period from February 2023 to the pack's check date.

## Next step

A pack session for Pack 1 on a branch from `main`, with this folder as its scope (questions fixed at drafting, rules 1–4 of the plan, retrieval order of the scope). Its first step is to confirm or drop every "to confirm" edition of the policy groups.
