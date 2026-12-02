# Model release terms, Pack 1: usage policies and qualifying statements

A candidate research pack outside application data. It reads every located edition of the usage (acceptable-use, prohibited-use) policies of the developers in scope, and every located developer statement that qualifies a policy for government, national-security or defence users, against the fixed questions in [`../questions.json`](../questions.json): 13 questions for a policy, 6 for a statement. It changes nothing in `data/`, the application, the schema or any release. Scope, rules and maintainer decisions: [`../scope.md`](../scope.md), [`../plan.md`](../plan.md), [`review/model-release-terms-scope-2026-11-23.md`](../../../review/model-release-terms-scope-2026-11-23.md). The review note for this pack is [`review/model-release-terms-pack-1-2026-11-24.md`](../../../review/model-release-terms-pack-1-2026-11-24.md).

Prepared by Claude (Opus 5.5) on 2026-11-24; audited by a fresh-context pass of the same family ([audit.md](audit.md)); checked blind by Codex on a sealed brief (branch `claude/model-release-terms-pack-1-brief`; report [cross-family-check-2026-11-24.md](cross-family-check-2026-11-24.md)); the maintainer's decisions on the adjudication ([review](../../../review/model-release-terms-pack-1-adjudication-2026-11-24.md)) are applied by [adjudication-apply-2026-11-24.py](adjudication-apply-2026-11-24.py). The sealed `pack.json` and `verification.json` are those at `f82826bd`; the current files include the decisions. Nothing here is editorially accepted or human-reviewed.

## Files

- [pack.md](pack.md): the readable pack, generated from `pack.json`: an overview grid of Q11–Q14, then one section per text with its dates, expressions, silent-edit checks and cells; change records, supersession, inventory decisions, omissions, retrieval failures, open questions and the source table.
- [pack.json](pack.json): texts (editions, with `documentVersion`-style dates by kind), sources (address, archive capture or pinned commit, HTTP status, SHA-256, retrieval date, word count of the policy text), cells, `published`, `supersedes_document` and `changes_from` records.
- [verification.json](verification.json): the mechanical check: every quotation matched against its source, per-edition quotation budgets, structure, and for every not-found cell the matches of the standard search terms with the passages set aside.
- [audit.md](audit.md), [audit-sample.json](audit-sample.json), [audit/](audit/): the same-family audit and how each finding was handled.
- `cross-family-verdicts-<date>.json`: the pack's answer for every item of the sealed brief (not on the brief branch).
- [drafts/](drafts/): one file per developer group; corrections are made here, never in `pack.json`. The `gen-*.mjs` scripts wrote the first drafts once and are kept as the record of how they were made.
- [tools.mjs](tools.mjs) (retrieval, capture index, text, comparison), [terms.mjs](terms.mjs) (standard search terms per question), [build.mjs](build.mjs) and [render.mjs](render.mjs) (check, merge, verification, rendering), [brief.mjs](brief.mjs) (the sealed brief), [greps.mjs](greps.mjs).

## How to read a cell

- **stated**, **partly**, **not found** as defined in `questions.json`. A stated or partly cell rests on the text's own words, quoted (at most 50 words) or paraphrased with a locator. A not-found cell lists what was read, the terms searched (the standard terms in `terms.mjs` unless the cell gives its own) and every passage set aside with the reason; it does not show that no other agreement or page contains such a term.
- A term says what the text permits or forbids, not that it is enforced. A statement that a developer makes a model available to government users, or describes contract terms, is not evidence of a contract or deployment.
- Dates keep their kind: printed, effective, announced, version-history, commit and capture dates are different, and each text records which it has.

## Rules applied

- **Edition date (rule 1).** The printed date first; otherwise a change log, version history or announcement; otherwise the earliest commit or capture, as an attested date.
- **One edition or two (rule 3).** Meta's policies were re-issued for each model generation. Texts that differ only in model names, dates, link targets, reporting addresses, list markers and markdown are one edition with several copies (`tools.mjs cmp` with a name mask). Successive versions that a publisher dates separately are separate editions, even where the wording barely differs.
- **Silent edits (rule 4).** Every policy was compared across captures (first, middle, last and the live page at least). An edit under an unchanged date is one edition with a later attested wording, unless it bears on a question's status; then the later wording is its own edition with a change record (Anthropic's version of 26 June 2024; Cohere's C4AI policy of April 2024).

## Limits and retrieval

- Captures are Internet Archive captures retrieved by direct HTTP (`id_` form). Script-shell captures were rendered in the in-app browser only for Anthropic's 2023 console pages (and one failed attempt for Meta's Llama 3.2 page of 2024).
- Live pages were read on 2026-11-24. A live page shows what the site served on that day, not the edition's original bytes; where the pack relies on one it says so.
- The cache of retrieved texts lives in the ignored `.local/model-release-terms/doc/`. A fresh checkout must re-fetch each source from the address in `pack.json` under its key (`node research/model-release-terms/pack-1/tools.mjs fetch <key> <url>`; for captures use the `id_` form) and compare SHA-256 values; the rendered Anthropic capture is saved by hand as `<key>.txt` from the browser's text of the page's main element.

## Reproduction

From the repository root:

```sh
node research/model-release-terms/pack-1/build.mjs check        # quotes, budgets, structure, absences
node research/model-release-terms/pack-1/build.mjs all          # pack.json, verification.json, pack.md
node research/model-release-terms/pack-1/brief.mjs build <date> <packBranch>
node research/model-release-terms/pack-1/brief.mjs seal <date> <packBranch> <packCommit>
npx prettier --write research/model-release-terms/
```
