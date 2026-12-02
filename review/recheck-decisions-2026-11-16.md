# Re-check decisions 1–4 of 2026-11-16: applied

Applies the maintainer's answers to the four decisions of the re-check retrieval ([`recheck-apply-2026-11-16.md`](recheck-apply-2026-11-16.md), "Decisions for the maintainer"; backlog D30). The maintainer's words: "nine decisions: all as recommended" (2026-11-16), recorded in [`decisions/answers-2026-11-16.md`](decisions/answers-2026-11-16.md). Released with model cards part 6 in **v0.36.0** ([admission record](model-cards-admission-6-2026-11-16.md)). Every record added or changed is a seed; no human review.

- **Roles.** Codex (OpenAI, GPT family) retrieved and read the texts (`research/recheck-retrieval-2026-11/codex-report.md` on `codex/recheck-retrieval-2026-11`; saved copies in the ignored `.local/recheck-retrieval/` of the primary checkout). A Claude session (Opus 5.5) applied the decisions here and read again every passage it cites.
- **Re-hashed.** Every saved copy cited here was re-hashed on 2026-11-16 and matches the SHA-256 in Codex's report: the arXiv preprint for O10 (`99581169…a2c9`), the BIS annual report (`28ce5f9d…b515`), the House hearing record (`4dc9e4c8…5743`), NVIDIA's release (`43eb167a…584b`) and the _Life_ page image (`93d433a2…88ba`). Grudin's chapter, which the re-check apply session read but did not save, was retrieved again from the Internet Archive capture of 2026-10-11 (`https://web.archive.org/web/20261011015335id_/…/HCIhandbook3rd.pdf`); its SHA-256, `1c8c8ad8220857e6d4841078271f7e46ec87ce6c65e2981226f6edfd4d3f73dd`, is the one that session recorded. The copy is kept in the ignored `.local/recheck-decisions-2026-11-16/`.
- **Passages.** Every text passage was matched again by machine in the saved copy's text layer (pdftotext; whitespace, typographic quotation marks and PDF line-break hyphens ignored). Sun and others' third passage differs only by a line-break hyphen ("fine-‖tuning"). The _Life_ passage was read in the page image, which has no text layer.
- **Mechanics.** One script, [`scripts/recheck-decisions-2026-11-16.ts`](../scripts/recheck-decisions-2026-11-16.ts) (the entry operations of `scripts/recheck-apply-2026-11-16.ts`, with a map-set schema version), reading [`recheck-decisions-2026-11-16-map.json`](recheck-decisions-2026-11-16-map.json) (34 entries; each `set` names the stored old value). Before-snapshot [`recheck-decisions-2026-11-16-before-2026-11-16.json`](recheck-decisions-2026-11-16-before-2026-11-16.json), second in the chain in `src/editorial/historical-views.ts` (`preRecheckDecisions1116Raw`), under part 6 of the model-cards admission. Its `--check` reproduces the stored records only beneath part 6, which the chain reverts first; part 6's own `--check` reproduces the stored data.

## 1. W10 (decision 1b)

- `cosmic-expansion`: the under-re-check note is removed.
- `ht-w10-degaris-1989-what-if-ai-succeeds`: role `earliest-located`; the qualification says the role is restored by the attested-date rule and names Moravec's essay in _Analog_, February 1979 (pp. 77–78 and 82), as known but not read in a copy Selekoa cites, with the University of Iowa's holding (Dal Coger collection, MsC1021, box 32). A library read that confirms the passage moves the role as a correction (backlog D31).
- `ht-w10-moravec-1979-todays-computers`: qualification updated to match.
- Collection page (machine succession, version 10): a correction names the replaced state ("under re-check", before that de Garis), the reason and the date.

## 2. O10 (decision 2a)

- `oc10-ground-bandwidth`: the under-re-check note is removed.
- `cpo-orb-oc10-suncatcher-blog-2025`: re-filed as context (`bears_on_proposition`, role `context`, with what is missing: which workloads ground links limit). Same claim ID, as for the re-filings of 2026-11-07.
- `cpo-orb-oc10-turyshev-2026`: role `earliest-located`; qualification updated.
- Added `sun-sdc-2026` (document), `source-cpo-orb-sun-2026` (arXiv:2605.12681v1, 12 May 2026) and `cpo-orb-oc10-sun-2026` (articulation), with three passages from p. 3: §III.A on link capacity and the workloads it constrains, and §II.B on latency-tolerant workloads suited to offloading. The qualification says the paper excludes no workload outright.
- Collection page (orbital compute, version 5): a correction for O10, dated 2026-11-16. The headline moves to a text five months later than the one withdrawn, which the decision sheet flagged.

## 3. NVIDIA H20 (decision 3a)

- Added `cpo-ch-bis-h20-licence-requirement`: `regulator_decision`, subject the Bureau of Industry and Security, object "Export restriction on NVIDIA H20 and equivalent chips". Dated 9 April 2025, with no basis, by NVIDIA's statement that it was informed that day (compute pack decision 4 allows this when the regulator's own record gives no date).
- Evidence: the BIS FY 2025 Annual Report, p. 3 (supports; the agency's retrospective account, no date or destination); NVIDIA's release of 28 May 2025 (context; the notice and its date); the House hearing of 12 June 2025, printed p. 12 (context; a member's question naming the H20). Three new documents and sources.
- The qualification says no operative instrument was read, so the record states no wording, authority, scope or conditions; that the destination (China) is NVIDIA's account; and that NVIDIA's own two statements stay held.
- Placed in the compute guide's export controls, United States (guide version 4).

## 4. _Life_, 20 November 1970 (decision 4a)

- Added `pr-a-minsky-1970-life-three-to-eight-years`: `states_prediction`, form `reported-statement`, predictor Marvin Minsky (`marvin-minsky`) "as reported by Brad Darrach", reporter Brad Darrach. Event "a machine with the general intelligence of an average human being"; horizon "In from three to eight years", relative, from the undated conversation. Dated by the issue.
- Evidence: Darrach's article, printed p. 58D, right column, read in the page image (supports); Grudin, "A Moving Target" (revision of the 2012 handbook chapter), printed p. 14: "Minsky later suggested to me that he was misquoted" (context, secondary).
- Added documents `darrach-1970-life-shaky` (only pp. 58C–58D were read; the title page was not, so no title is given) and `grudin-2012-moving-target`, with their sources.
- Predictions page (version 3): the lead is removed from "Not recorded"; "How we searched" says when and how the page was read; the form and mark texts now cover a named predictor.

### Schema 2.35

Until 2.34 validation required a reported statement to have an unnamed predictor. The decision names Minsky, so schema 2.35 lets a `reported-statement` name a `person` (or `persons`) as predictor, with the reporting author as `reporter`; every reported statement has a reporter, and an unnamed predictor belongs to a reported statement. No field changes, so the release format stays 1.10 ([`docs/dataset-format.md`](../docs/dataset-format.md), [`docs/ontology.md`](../docs/ontology.md)). The schema change makes the release a minor one.

## Totals

Added 6 entities, 3 claims, 6 sources and 8 evidence rows; changed 2 entities and 4 claims; removed nothing.

## Not done here

- The library reads (backlog D31) are unchanged; W10's correction waits on the _Analog_ read.
- NVIDIA's two own statements (`cpo-ch-nvidia-h20-licence-requirement`, `cpo-ch-nvidia-h20-no-china-sales-q2` in the compute pack) stay held.
