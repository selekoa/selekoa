# Held persons

A candidate research pack for backlog D12 (key papers: held persons) and the printed-name part of D13 (people: deferred passes), with the D13 items named beside them: heads of Chinese developers from filings, Writer roles from institutional pages, and the split of the Frontier Safety Framework 2024 announcement post with Allan Dafoe. It finds an identifying source for printed names that earlier admissions kept as names, or records why none was found.

Nothing in `data/`, the application, the schema or a release changes. Prepared by Claude (Opus 5.5); checked blind by Codex on a sealed brief ([report](cross-family-check-2026-11-27.md)). The review note is [`review/held-persons-pack-2026-11-27.md`](../../review/held-persons-pack-2026-11-27.md). The check was adjudicated on 2026-11-27 ([`review/held-persons-adjudication-2026-11-27.md`](../../review/held-persons-adjudication-2026-11-27.md)), and its outcomes are applied to the scripts and drafts here; the sealed verdicts file is unchanged.

## Files

- [scope.md](scope.md): scope, cut-off and rules, written first.
- [inventory.mjs](inventory.mjs) → [inventory.json](inventory.json): the held names against `data/` at the base commit, the two earlier packs, and a union listing every dataset text that prints each form. [scope.json](scope.json) holds the forms in scope, the citation cut-off and the names below it. [citations-extra.json](citations-extra.json) holds the Semantic Scholar counts matched by title.
- [fetch-bylines.mjs](fetch-bylines.mjs) → [bylines.json](bylines.json): the expression read for every text in scope, retrieved again, with SHA-256 compared to the dataset source's.
- [affiliations.mjs](affiliations.mjs) → [drafts/affiliations.json](drafts/affiliations.json): for every name and text, the passage that ties the printed name to an institution, or why there is none. The spec at the top of the script is authored from each byline.
- [drafts/pages.json](drafts/pages.json): identifying pages (Hinton's publication page, the Nobel facts page and the Nobel Committee's scientific background, Dafoe's research page; from the adjudication, the own pages of Hibbard, Vickers and Mullainathan, the Google profiles of Ed H. Chi and Adam Roberts, the Commission's list of Code of Practice chairs and Verity Harding's ai@cam profile). Google Research's LaMDA page is kept as discovery only. [drafts/roles.json](drafts/roles.json): Chinese heads from filings, Writer roles from MIRI's captured team pages and Stanford pages.
- [discovery.mjs](discovery.mjs) → [discovery.json](discovery.json): Semantic Scholar author records, a discovery aid only.
- [build.mjs](build.mjs) → [pack.json](pack.json), [verification.json](verification.json); [render.mjs](render.mjs) → [pack.md](pack.md).
- [brief.mjs](brief.mjs) → `cross-family-brief-2026-11-27/` (no answers) and [cross-family-verdicts-2026-11-27.json](cross-family-verdicts-2026-11-27.json) (the pack's answers, sealed).
- [tools.mjs](tools.mjs): retrieval (curl, paced), text extraction, quote matching; adapted from `research/people/tools.mjs`.

## How to read a person record

- **Identity, not role.** A person record says which texts credit the name and what ties the name to them. A printed affiliation is never a role.
- **Basis.** Each identity item names its basis: affiliation line; institutional e-mail address in the text's own author block (a weak basis); an institutional profile; the appointing body's own page; or the person's own page. From the adjudication, an institution's copyright line, the byline of its own post and its publication page identify no author and join no texts (adjudication decisions 1–3).
- **Joining.** Texts are joined only when one page lists them, or their affiliation lines name the same institution within six years (where pages identify the person, within six years of an accepted credit at that institution). Where the in-scope texts print different institutions, a unique largest group of two or more credits at one institution within six years stands as the person. Variant forms join only through a page or source that ties both.
- **Held.** A name kept as printed, or a credit not joined, carries its reason in `pack.json` (`held`).

## Reproduction

From the repository root, with the cache in the ignored `.local/held-persons/`:

```sh
node research/held-persons/inventory.mjs
node research/held-persons/fetch-bylines.mjs           # paced; one request at a time
node research/held-persons/tools.mjs fetch <key> <url> # the other sources, keys as in pack.json
node research/held-persons/affiliations.mjs
node research/held-persons/build.mjs
node research/held-persons/render.mjs
node research/held-persons/brief.mjs 2026-11-27
pnpm exec prettier --write research/held-persons/
```

A fresh checkout re-fetches each source from the address in `pack.json` under its key and compares SHA-256; web pages served again may differ in bytes.
