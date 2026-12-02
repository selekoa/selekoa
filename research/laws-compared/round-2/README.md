# Laws compared, second round

A candidate research pack that adds six rows to the admitted Laws compared collection: the jurisdictions the second admission recorded as not yet read (decision 10). It uses the first round's fifteen questions, criteria, legend and "partly" rules unchanged ([`../questions.json`](../questions.json)) and the first round's draft format ([`../drafts/FORMAT.md`](../drafts/FORMAT.md)). Review note: [`review/laws-compared-pack-2-2026-11-19.md`](../../../review/laws-compared-pack-2-2026-11-19.md).

Machine-prepared by one model family (Claude), 2026-11-19. Checked blind by another family (Codex, 2026-11-19: [`../cross-family-check-2-2026-11-19.md`](../cross-family-check-2-2026-11-19.md)) and adjudicated on 2026-11-20 ([`review/laws-compared-2-adjudication-2026-11-20.md`](../../../review/laws-compared-2-adjudication-2026-11-20.md)); the corrections are applied by [`adjudication-apply-2026-11-20.py`](adjudication-apply-2026-11-20.py), and one cell is held for the maintainer. Not editorially accepted; no human review. It changes nothing in `data/`, the application, the schema or any release.

## Rows

| Row                           | Instrument                                                                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `kr-ai-basic-act`             | Korea, Framework Act on the Development of AI and the Establishment of a Foundation for Trust (Act No. 20676), with its decree |
| `jp-ai-promotion-act`         | Japan, Act on the Promotion of Research, Development and Utilisation of AI-Related Technologies (Act No. 53 of 2025)           |
| `cn-deep-synthesis`           | China, Provisions on the Administration of Deep Synthesis of Internet Information Services (Order No. 12, 2022)                |
| `cn-algorithm-recommendation` | China, Provisions on the Administration of Algorithmic Recommendation of Internet Information Services (Order No. 9, 2021)     |
| `co-sb24-205`                 | Colorado SB 24-205 (Chapter 198, 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session)                 |
| `co-sb26-189`                 | Colorado SB 26-189 (Chapter 131, 2026), repealing and re-enacting the part SB 24-205 added                                     |

## Files

- [scope.md](scope.md): rows, tiers and rules, written before drafting.
- [drafts/](drafts/): `instruments.json` (rows, standing, and each row's versions, amendments and implementing instruments), `sources.json` (registry, with both retrievals and archive listings), one draft per group (`korea`, `japan`, `china`, `colorado`) and `integrator.json` (other candidates met). Corrections are made in the drafts, never in `pack.json`.
- [pack.json](pack.json) and [pack.md](pack.md): the merged pack and its readable rendering (overview grid, then each row with its versions and cells, candidates, omissions, retrieval failures and open questions, sources).
- [verification.json](verification.json): every quotation matched against two separate retrievals of its source, per-source quotation budgets and structural checks.
- [tools2.mjs](tools2.mjs) and [brief2.mjs](brief2.mjs): retrieval, word counts (Korean in spaced words; Chinese and Japanese in characters), checks, merge, rendering and the cross-family brief.
- `cross-family-verdicts-2026-11-19.json`: the pack's answer for each blind item of the cross-family brief, which is in [`../cross-family-brief-2026-11-19/`](../cross-family-brief-2026-11-19/00-start.md). The checker opens the verdicts only after committing its own answers.

## Reproduction

From the repository root:

```sh
node research/laws-compared/round-2/tools2.mjs fetch <key> <url>   # first retrieval, into .local/laws-compared/doc/
node research/laws-compared/round-2/tools2.mjs refetch            # second retrieval of every source, into doc-2/
node research/laws-compared/round-2/tools2.mjs sources            # retrieval records, word counts, archive listing
node research/laws-compared/round-2/tools2.mjs checkcells <group>.json
node research/laws-compared/round-2/tools2.mjs all                # merge, verify, render
node research/laws-compared/round-2/tools2.mjs brief 2026-11-19   # do not regenerate once the checker has started
```

The cache is ignored. A fresh checkout re-fetches each source from `drafts/sources.json` (`url`) under its key and compares SHA-256 values; leg.colorado.gov bill pages change bytes on every request, the other sources served identical bytes in both retrievals of 2026-11-19.
