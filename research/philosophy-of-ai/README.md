# Philosophy of AI

A candidate research pack for the thought hub ("Human thought and institutions around machine intelligence"): twelve propositions (Q01–Q12) about what machines are (understanding, the Gödelian argument, embodiment, consciousness, moral status, moral agency) and about what powerful machine intelligence means for humanity and for philosophy. For each proposition it records the earliest located articulation within a stated search, further articulating texts and contesting texts, each attributed, dated by kind and precision and quoted from its primary text; and, where a later text names an earlier one, a candidate `cites` link.

It is outside application data. It was machine-prepared by the Claude family; nothing in it is editorially accepted or human-reviewed, and the cross-family check has not been run. It changes nothing in `data/`, the application, the schema or any release. Counts are in [pack.md](pack.md); they are not copied here. The maintainer widened the scope to "philosophy and AI" on 2026-11-17 (recorded in scope.md); Q12 was added under it. Open questions and the recommended frame are in the review note, [`review/philosophy-of-ai-pack-2026-11-17.md`](../../review/philosophy-of-ai-pack-2026-11-17.md).

## Files

- [scope.md](scope.md): what is in and out, the overlap rule with the machine succession, antecedents, superintelligence and risk-debate collections, the search bounds and rules (written first).
- [propositions.json](propositions.json): codes Q01–Q12, criteria, usual names and overlaps with dataset concepts.
- [drafts/](drafts/): the three source-group drafts the pack is merged from (`qa-thinking`, `qb-consciousness`, `qc-meaning`), in the format of [`../heterodox-thought/drafts/FORMAT.md`](../heterodox-thought/drafts/FORMAT.md). Corrections are made in the drafts, never in `pack.json`.
- [pack.json](pack.json), [pack.md](pack.md): the merged pack and its readable rendering (records, links, search log, omissions, retrieval failures, sources).
- [verification.json](verification.json): every quotation matched against the retrieved text of its own source, the per-source quotation budgets, and the structural and wording checks.
- [cross-family-input-2026-11-17.md](cross-family-input-2026-11-17.md): the blind brief for the cross-family check; it is the only pack file the checker reads first. The pack's own answers are in [cross-family-verdicts-2026-11-17.json](cross-family-verdicts-2026-11-17.json), which the checker opens only after committing its blind answers.
- [cross-family-check-2026-11-17.md](cross-family-check-2026-11-17.md) and its JSON: Codex's check, merged unchanged from `codex/philosophy-of-ai-check`. Its adjudication, and the corrections applied to the drafts, are in [`review/philosophy-of-ai-check-adjudication-2026-11-17.md`](../../review/philosophy-of-ai-check-adjudication-2026-11-17.md).
- Four records on texts the check located earlier than the pack's first choices (Searle 1980, Bryson 2000, Sloman 1971, Allen, Varner and Zinser 2000) now hold the earliest-located roles, by maintainer decisions 20–23 of 2026-11-17 (`review/decisions/answers-2026-11-17.md`).
- Second pass (maintainer decision 17): [drafts/qd-second-pass.json](drafts/qd-second-pass.json) adds Seth 2025, Metzinger 2021, Bryson and Kime 1998 and McCarthy and Hayes 1969, and Shneiderman 1997 (located by the second check; Q11 earliest located by maintainer decision S1). Its own blind brief is in three files opened in turn: [cross-family-input-2-2026-11-17.md](cross-family-input-2-2026-11-17.md) (instructions and Part A1), then `-part-a2.md`, then `-part-b.md`. The pack's answers are in [cross-family-verdicts-2-2026-11-17.json](cross-family-verdicts-2-2026-11-17.json). The prompt and decisions are in [`review/philosophy-of-ai-second-pass-2026-11-17.md`](../../review/philosophy-of-ai-second-pass-2026-11-17.md). Rebuild the brief with `node research/philosophy-of-ai/tools.mjs brief2 2026-11-17`.
- [tools.mjs](tools.mjs), [build.mjs](build.mjs): retrieval, quotation checking, `fill` (copies address, status, hash and date from the cache into a draft), merge, verify, render, sample and brief. Adapted from the machine succession pack.

## Rebuild

```sh
node research/philosophy-of-ai/tools.mjs merge
node research/philosophy-of-ai/tools.mjs verify
node research/philosophy-of-ai/tools.mjs render
node research/philosophy-of-ai/tools.mjs brief 2026-11-17
```

Retrieved texts stay in the ignored cache `.local/philosophy-of-ai/`; `verify` needs it. Three sources have no text layer (Turing 1950, Dreyfus 1965, Papert 1968); their records are paraphrases read on page images, and nothing is quoted from them.
