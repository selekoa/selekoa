# Model release terms, Pack 1 supplement: three texts found by the cross-family check

A candidate research pack outside application data. It reads the three in-scope texts that the cross-family check of Pack 1 found and the pack lacked (that check's retrieval list, items D06–D08), which the maintainer decided to add in a short supplement with its own blind check (adjudication decision 5 of 2026-11-24; backlog R17a). It uses Pack 1's questions ([`../questions.json`](../questions.json)), criteria, tools and conventions ([`../pack-1/README.md`](../pack-1/README.md)). It changes nothing in `data/`, the application, the schema or any release. The review note is [`review/model-release-terms-supplement-2026-11-25.md`](../../../review/model-release-terms-supplement-2026-11-25.md).

Prepared by Claude (Opus 5.5) on 2026-11-25; audited by a fresh-context pass of the same family ([audit.md](audit.md)); cross-family check (Codex) on a sealed brief (branch `claude/model-release-terms-supplement-brief`), adjudicated in [`review/model-release-terms-supplement-adjudication-2026-11-25.md`](../../../review/model-release-terms-supplement-adjudication-2026-11-25.md); the maintainer's decisions of 2026-11-25 ("all as rec.") are applied by [`adjudication-apply-2026-11-25.py`](adjudication-apply-2026-11-25.py), except the patch to admitted records, which belongs to the admission. Nothing here is editorially accepted or human-reviewed.

## Texts

| Lead | Developer | Text                                                                                                     | Kind                 |
| ---- | --------- | -------------------------------------------------------------------------------------------------------- | -------------------- |
| D06  | OpenAI    | “Bringing ChatGPT to GenAI.mil” (post of 2026-02-09)                                                     | qualifying statement |
| D07  | Anthropic | Supported Regions Policy, three editions (version history: effective 2023-05-12, 2025-09-04, 2026-11-12) | policy               |
| D08  | xAI       | “Announcing xAI for Government” (post of 2025-07-14, first published as “… Grok for Government”)         | qualifying statement |

## Files

- [pack.md](pack.md): the readable pack, generated from `pack.json` (overview grid of Q11–Q15, one section per text, change records, supersession, inventory decisions, omissions, open questions, sources).
- [pack.json](pack.json), [verification.json](verification.json): as in Pack 1 (texts, sources with SHA-256 and `documentWords`, cells, `published`, `supersedes`, `changes`; the mechanical quotation, budget, structure and absence checks).
- [regions-lists.json](regions-lists.json), written by [regions-lists.mjs](regions-lists.mjs): counts of the places listed in each capture of Anthropic's supported-regions page that was read, and the places added or removed between them (the lists themselves are not reproduced).
- [audit.md](audit.md), [audit/](audit/): the same-family audit of every cell and record, and how each finding was handled.
- `cross-family-verdicts-<date>.json`: the pack's answer for every item of the sealed brief (not on the brief branch).
- [drafts/](drafts/): one file per developer; corrections are made here, never in `pack.json`. `gen-xai.py`, `gen-anthropic.py` and `gen-anthropic-cells.py` wrote the first drafts once and are kept as the record of how they were made (the OpenAI draft was written by hand).
- [build.mjs](build.mjs), [render.mjs](render.mjs): Pack 1's build and render scripts, reused with Pack 1's `tools.mjs` and `terms.mjs`; [brief.mjs](brief.mjs): the sealed brief.

## Retrieval

Live pages were read on 2026-11-25 (all HTTP 200, including both x.ai pages, which returned 403 to the Pack 1 checker). Captures are Internet Archive captures retrieved by direct HTTP (`id_` form), one request at a time with pauses; the in-app browser was not needed. The cache of retrieved texts lives in the ignored `.local/model-release-terms/doc/`; a fresh checkout re-fetches each source from the address in `pack.json` under its key (`node research/model-release-terms/pack-1/tools.mjs fetch <key> <url>`, `id_` form for captures) and compares SHA-256 values.

## Reproduction

From the repository root:

```sh
node research/model-release-terms/pack-1-supplement/build.mjs check
node research/model-release-terms/pack-1-supplement/regions-lists.mjs
node research/model-release-terms/pack-1-supplement/build.mjs all
node research/model-release-terms/pack-1-supplement/brief.mjs build <date> <packBranch>
node research/model-release-terms/pack-1-supplement/brief.mjs seal <date> <packBranch> <packCommit>
npx prettier --write research/model-release-terms/pack-1-supplement/
```
