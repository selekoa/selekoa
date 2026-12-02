# Model release terms, Pack 2: licences

A candidate research pack outside application data: backlog R17b (the licences of Meta, Google, Mistral, Alibaba's Qwen, DeepSeek, xAI, Cohere and Microsoft, and the shared Apache 2.0 and MIT texts under which Google, Mistral, Qwen, DeepSeek, OpenAI's gpt-oss, xAI and Microsoft also release models) and R17c (licences of Chinese developers already in the dataset), in one run as the maintainer asked on 2026-11-26. Every licence text is read against all nineteen questions in [`../questions.json`](../questions.json), including the six put to licences alone (Q02, Q04–Q07, Q10). It changes nothing in `data/`, the application, the schema or any release. Scope and rules: [`../scope.md`](../scope.md), [`../plan.md`](../plan.md), [scoping decisions](../../../review/model-release-terms-scope-2026-11-23.md#maintainer-decisions). Review note: [`review/model-release-terms-pack-2-2026-11-26.md`](../../../review/model-release-terms-pack-2-2026-11-26.md).

Prepared by Claude (Opus 5.5) on 2026-11-26. No same-family audit has been run. The cross-family check (Codex, GPT-6, 2026-11-27) ran blind on a sealed brief (branch `claude/model-release-terms-pack-2-brief`); its report is [cross-family-check-2026-11-26.md](cross-family-check-2026-11-26.md). The adjudication of 2026-11-27 ([review note](../../../review/model-release-terms-pack-2-adjudication-2026-11-27.md)) reread every disputed cell and applied its outcomes to the drafts with [`adjudication-apply-2026-11-27.mjs`](adjudication-apply-2026-11-27.mjs), adding two texts the check found missing; the sealed verdicts file and the check’s files are unchanged. Nothing here is editorially accepted or human-reviewed.

## Files

- [pack.md](pack.md): the readable pack, generated from `pack.json`: an overview grid, one section per text (dates, expressions, pairing, copies, cells), change records, supersession, inventory decisions, release statements, omissions and sources.
- [pack.json](pack.json), [verification.json](verification.json): texts, sources, cells, `published`, `supersedes`, `changes`, `releases`; the mechanical check.
- `cross-family-verdicts-<date>.json`: the pack's answer for every item of the sealed brief (not on the brief branch); `cross-family-brief-<date>/` is the brief itself.
- [drafts/](drafts/): one file per developer group, written by the `gen-*.mjs` scripts (kept as the record of how the drafts were made; corrections go in the drafts).
- [lib.mjs](lib.mjs) (drafting helpers, `withPolicy`), [terms.mjs](terms.mjs) (Pack 1's search terms plus the licence questions), [build.mjs](build.mjs) and [render.mjs](render.mjs) (check, merge, render), [brief.mjs](brief.mjs) (sealed brief). Retrieval uses Pack 1's [tools.mjs](../pack-1/tools.mjs) and its ignored cache in `.local/model-release-terms/doc/`.

## What is new against Pack 1

- **Licence read with its policy (`readWith`).** Where a licence incorporates a usage policy by reference (Llama, Gemma, Grok 2 and xAI Community, Cohere), cells Q11–Q15 rest on the admitted Pack 1 policy edition paired with the licence: the edition of the same commit (Llama), or the edition in force at the licence's date (Gemma, xAI, Cohere). Such a cell names the edition (`readWith`), the policy cell it rests on (`policyCell`), and repeats that cell's passages, so no new quotation of a policy is made; `build.mjs check` verifies the repetition. A licence's own passage on the same question comes first.
- **Shared licences.** Apache 2.0 and MIT are one text each, answered once; a release under them is a release statement (`releases`): the developer's own licence file or metadata, compared with the standard text.
- **Licences already in the dataset (R17c).** Each text is the existing dataset document (`datasetDocument`), read from its pinned dataset source (re-fetched on 2026-11-26; every SHA-256 matches the dataset). A cell whose proposition an existing claim already records cites the claim (`cites`) and reuses its evidence passage verbatim (`evidence`); the check verifies the evidence exists with the same quotation, and the quotation budget counts the dataset's existing quotations of that source.
- **Chinese texts.** Quotations keep the Chinese; a translation is given beside it and marked as the pack's (`translationBy`). Quote matching ignores line-wrapping whitespace next to Chinese characters.

## Reproduction

From the repository root (the cache must hold every source; fetch each with `node research/model-release-terms/pack-1/tools.mjs fetch <key> <url>`, captures in the `id_` form):

```sh
node research/model-release-terms/pack-2/gen-meta.mjs   # and the other gen-*.mjs, once each
node research/model-release-terms/pack-2/build.mjs check
node research/model-release-terms/pack-2/build.mjs all
node research/model-release-terms/pack-2/brief.mjs build <date> <packBranch>
node research/model-release-terms/pack-2/brief.mjs seal <date> <packBranch> <packCommit>
npx prettier --write research/model-release-terms/pack-2/
```
