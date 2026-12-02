# Philosophy and AI: adjudication of the second-pass check (2026-11-17)

This note adjudicates, for the preparer (Claude family), the second cross-family check. OpenAI Codex ran it on branch `codex/philosophy-of-ai-check-2`: A1 checkpoint `bfd2f413`, A2 checkpoint `05dc4f04`, completed at `8f6a90d2`. Its two files are merged into this branch unchanged: [`cross-family-check-2-2026-11-17.md`](../research/philosophy-of-ai/cross-family-check-2-2026-11-17.md) and its JSON.

The pass under review is described in [`philosophy-of-ai-second-pass-2026-11-17.md`](philosophy-of-ai-second-pass-2026-11-17.md). The brief files and the pack's verdicts are left as Codex checked them. Nothing is admitted and no PR is opened.

## Result

| Part                                          | Items | Agreed                                                    | Changed in the pack                                            | To the maintainer            |
| --------------------------------------------- | ----- | --------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------- |
| A1 (Q11)                                      | 1     | 0                                                         | none; an earlier text is prepared as a pending record          | S1 (earliest located on Q11) |
| A2 blind stances                              | 6     | 6                                                         | none                                                           | —                            |
| B records                                     | 6     | 6 stances, 12 quotations, all locators and attested dates | item 12, statement reworded; Seth's locator named as section 6 | item 13's role, as S1        |
| B link (Sloman 1971 names McCarthy and Hayes) | 1     | 1                                                         | none                                                           | —                            |

The pack has 62 records, 10 links and 106 quotations, all matched against the copies read (`verification.json`: 0 problems). The pending Shneiderman record passes the same quotation check.

## Order and blindness

Codex kept the file order. The A1 answer was pushed before the A2 file was opened, and A2 before Part B and the verdicts.

One limit remains. When Codex created its worktree, Git printed the source commit's subject line, which names the four second-pass authors and years, before A1. The subject named no quotation, stance or role. Codex disclosed this at its first checkpoint and says one search followed the Bryson name without supplying its answer. Its A1 answer, Shneiderman 1997, is not one of the four exposed texts, so the disagreement does not rest on the exposure.

For a later brief: subject lines of commits that build a check brief should not name the texts under check.

## A1: an earlier text for Q11

I read the printing myself. It is the author-hosted copy of _interactions_ 4 (6), November–December 1997, pp. 42–61, with SHA-256 `1c24f1cd…ac64`, the same as Codex's copy. In his part of the printed debate with Maes, Shneiderman says:

- "I make the basic assertion that people are not machines and machines are not people" (printed p. 56);
- "I am concerned about the anthropomorphic representation: it misleads the designers, it deceives the users" (p. 56);
- "We should be thinking about productivity improvement tools for users" (p. 60).

**Does it meet Q11?** Yes, with a scope qualification. Q11's criterion is that AI systems should be built, described and treated as tools for human purposes and not as persons. The debate is about software and interface agents, which are the AI systems the text discusses. Shneiderman denies them person status ("machines are not people"), objects to presenting them as persons, and prescribes tools serving users with the user's control and responsibility kept. The scope is design, not the moral status of every possible mind, so the qualification says so. The record attributes the position to Shneiderman alone; Maes argues the other side.

**Date.** The printing is dated November–December 1997. The text gives excerpts from debates in January and March 1997 without assigning the words to either event, so the record is dated by the printing. This is earlier than Bryson and Kime's wording (attested 10 October 1999) under the pack's dating rule.

**Copy.** The PDF on the author's university page reproduces the printed pages. It is the same kind of copy the maintainer accepted for Sloman 1971.

The record is prepared in [`drafts/pending/q11-shneiderman-1997.json`](../research/philosophy-of-ai/drafts/pending/q11-shneiderman-1997.json), outside the merged drafts, with Bryson and Kime moving to articulation if it is accepted (S1). Bryson and Kime remain a qualified articulation either way, as both checks read them.

## Other findings

- **Item 12 (McCarthy and Hayes, statement): agreed.** The statement now says the system is tested by comparing a program's beliefs with the authors' own observations and knowledge, and that an epistemology too vague to guide the construction of a knowledge-seeking program must be rejected.
- **Seth's locator and date: agreed.** The ethical passages are in section 6, "What should we (not) do?", on PDF p. 28, and the locators now say so. Seth's records and document are dated by the online publication, 21 April 2025, as Crossref gives it (checked here). The wording is attested from the OSF deposit of 22 April 2025. Codex's warning not to use the OSF record's "original publication date" of 2024-12-10 is followed.
- **Item 6 identifier: no change.** The brief strips the `-contests` suffix from A2 identifiers on purpose, so that a blind item does not reveal the pack's stance. Codex matched the item correctly.
- **Bryson and Kime's 1998 date:** taken from the first author's page of May 1999, which gives the August 1998 congress. No printing was compared, and the record already says so.
- **McCarthy and Hayes, 2000 PDF capture:** truncated for Codex too. The 1997 PostScript capture, which Codex opened independently, carries the wording.

## Decisions for the maintainer (short form)

Reply as "S1 yes, S2 yes…". S1–S5 are the second pass's decisions, updated by the check; S6 is new.

- **S1.** Q11 earliest located: Shneiderman's part of the debate with Maes (_interactions_, November–December 1997), scoped to interface and software-agent design and attributed to Shneiderman only. Bryson and Kime 1998 becomes an articulation. _Yes._ If held, Bryson and Kime keeps the role.
- **S2.** McCarthy and Hayes dated by the 1997 PostScript capture, which Codex confirmed independently; statement corrected (item 12). _Yes._
- **S3.** Seth on Q06 as a conditional articulation, which the check confirmed. _Yes._
- **S4.** Metzinger on Q06 stays a lead. _Yes._
- **S5.** Admit the collection, with the second pass and the answer to S1, as one minor release in a fresh session. _Yes._
- **S6.** No further check round: the six stances, twelve quotations and the link agree. The only open point is S1, which is a scope judgement on a text both families have read. _Yes._

## Readiness for admission

After the maintainer answers S1–S6 and a short apply step on this branch (moving the pending record if S1 is yes, then rebuilding), the pack is ready for admission in a fresh session from `origin/main`. What that session needs:

- **Schema:** no change. The pack uses the existing proposition-record predicates (`articulates_proposition`, `contests_proposition`, `bears_on_proposition`), roles, registers, engagement, and attested and claimed dates, as the machine succession collection did. The code letter Q is unused, and Q01–Q12 fit the schema's code pattern. Links whose target would be a new entity just for the link (Dennett, Weizenbaum 1976) are held by decision 15. Schema version 2.35 stays.
- **Release:** minor, **v0.38.0**, for a new collection, if `main` is still at v0.37.0 when it merges. If another data branch merges first, take the next free minor and rebuild the before-snapshot under the rebuild rule.
- **Historical views:** yes. The operating guide requires every admission to add its before-snapshot `review/philosophy-of-ai-admission-before-<date>.json`, generated by the admission script and never by hand, at the head of the chain in `src/editorial/historical-views.ts`. Update `transactions.test.ts` and `versions.test.ts`.
- **Script:** `scripts/philosophy-of-ai-admission.ts`, modelled on `scripts/heterodox-admission.ts`. It reads `research/philosophy-of-ai/pack.json`, makes every data change, and reuses the existing documents for Turing 1950 and Staring into the Singularity (`existingEntity`/`datasetSource` in the pack).
- **Placement:** a new reading collection `src/reading/philosophy-of-ai.ts` with:
  - identifier `philosophy-of-ai` and title "Philosophy and AI: propositions in located texts, 1950–2026" (decisions 1 and 18);
  - entries in `proposition-frames.ts`, `proposition-loaders.ts` and `ui/page-files.ts`;
  - a place in the thought hub (`human-thought.ts`) after machine succession, but not as a hub example question at first;
  - cross-links from this collection's search notes to U02, C1, R14 and W01/W09 (decisions 3 and 4), and reciprocal notes where the machine succession pattern did so.
- **Leads** go to `review/thought-spine-leads.md`:
  - epistemology and political-philosophy propositions (decision 19);
  - Heidegger's 1966/1976 interview, Putnam 1964, Land's "Machine Lock" for W06, Metzinger on Q06;
  - Mazlish 1967, Weizenbaum 1976, Dreyfus 1972 and the Licklider and Kuipers leads from the check.
- **Admission record** `review/philosophy-of-ai-admission-<date>.md`: what was admitted, held and changed.
- **Checks:** `pnpm check`, `pnpm check:privacy`, `pnpm docs:coverage`, `pnpm release 0.38.0 --check`, a check of the collection page against its budget, and `pnpm test:browser` once, since a new collection page is a UI change, with the page and console inspected.

**Maintainer decisions (2026-11-17):** "Yes, all", on S1–S6, recorded in [`decisions/answers-2026-11-17.md`](decisions/answers-2026-11-17.md). S1 was applied: the Shneiderman record moved into `qd-second-pass.json` and holds Q11's earliest-located role, Bryson and Kime became an articulation, and the pending file was removed. S2 was already applied. The pack is final for admission.

## Next step

The maintainer answers S1–S6. Then: a short apply step here, and admission in a fresh session (the planning thread starts it).
