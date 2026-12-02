# Philosophy and AI: extension pack

A candidate research pack that extends the admitted collection `#/propositions/philosophy-of-ai` (Q01–Q12, v0.38.0): records from the leads its admission held, Land's "Machine Lock" for W06 of the machine succession collection, and three proposed new propositions (Q13–Q15) on epistemic agency, democratic self-government and the meaning of human lives under machine intelligence. Machine-prepared by the Claude family on 2026-11-18; not checked yet, not accepted, not admitted. It changes nothing in `data/`, the application, the schema or any release. Counts are in [pack.md](pack.md). Decisions and the check prompt are in [`review/philosophy-of-ai-extension-pack-2026-11-18.md`](../../review/philosophy-of-ai-extension-pack-2026-11-18.md).

## Files

- [scope.md](scope.md): what is in and out, rules and the overlap rule (written first).
- [propositions.json](propositions.json): the new propositions Q13–Q15 with criteria, usual names and overlaps, and the admitted codes the pack adds records to.
- [drafts/](drafts/): four source-group drafts (`xa-held-leads`, `xb-machine-lock`, `xc-knowledge-and-democracy`, `xd-meaning-and-humanity`). Corrections are made in the drafts, never in `pack.json`.
- [pack.json](pack.json), [pack.md](pack.md): the merged pack and its rendering, with the correction candidate, search log, omissions and retrieval failures.
- [verification.json](verification.json): every quotation matched against its own retrieved source, per-source quotation budgets (counting the dataset's quotations from the same source), and merge checks run together with the admitted records.
- The blind cross-family brief, in three files opened in order: [cross-family-input-2026-11-18.md](cross-family-input-2026-11-18.md) (instructions, criteria, Part A1), `…-part-a2.md` (blind classification), `…-part-b.md` (direct checks). The pack's answers are in `cross-family-verdicts-2026-11-18.json`, opened only after the blind answers are pushed.
- [tools.mjs](tools.mjs) (copied from the first pack), [build.mjs](build.mjs) (merge, verify, render, brief).

## Rebuild

```sh
node research/philosophy-of-ai-extension/tools.mjs merge
node research/philosophy-of-ai-extension/tools.mjs verify
node research/philosophy-of-ai-extension/tools.mjs render
node research/philosophy-of-ai-extension/tools.mjs brief 2026-11-18
```

Retrieved texts stay in the ignored cache `.local/philosophy-of-ai-extension/`, which `verify` needs; an admission script should read `pack.json`, not re-verify.
