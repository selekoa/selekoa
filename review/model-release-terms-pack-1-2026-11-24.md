# Model release terms, Pack 1: review note, 2026-11-24

Pack 1 of the project "Model release terms, edition by edition" ([scope](../research/model-release-terms/scope.md), [plan](../research/model-release-terms/plan.md), maintainer decisions of 2026-11-24 in [the scoping note](model-release-terms-scope-2026-11-23.md#maintainer-decisions)): every located edition of the usage policies of the developers in scope, and every located developer statement that qualifies a policy for government, national-security or defence users. The pack is in [`research/model-release-terms/pack-1/`](../research/model-release-terms/pack-1/README.md) on branch `claude/strange-jemison-32c378`, from `main` at `91299054`. It is a candidate pack: nothing in `data/`, the application, the schema or a release changes. Prepared by Claude (Opus 5.5); audited by a fresh-context Claude pass; the cross-family check (Codex) is pending on a sealed brief (see below).

## What the pack holds

- **42 texts in 15 columns**: 32 policy editions and 10 qualifying statements, from Meta, Google, Mistral AI, OpenAI, Anthropic, xAI and Cohere (the inventory lists no usage policy for Alibaba or DeepSeek; their licences are Pack 2). Each text has its dates by kind, its expressions (pinned GitHub commits, Internet Archive captures, official revision pages, PDFs and live pages read on 2026-11-24) and a record of the captures compared for silent edits.
- **476 cells**: 13 per policy, 6 per statement; 186 stated, 13 partly, 277 not found. On the headline questions: weapons (Q11) 30 stated, 12 not found; military and warfare (Q12) 27 stated, 15 not found; surveillance and policing (Q13) 24 stated, 18 not found; government users (Q14) 12 stated, 5 partly, 25 not found.
- **80 sources** with address, HTTP status, SHA-256, retrieval date and the word count of the policy text; **42 `published`** records; **22 `supersedes_document`** records; **28 `changes_from`** records (21 inferred from document comparison, 3 from OpenAI's change log, 4 from publisher statements: Anthropic's update posts of 2025 and 2026 and OpenAI's update note on its Department of War statement).
- Mechanical verification ([verification.json](../research/model-release-terms/pack-1/verification.json)): every quotation matched in its source; every edition within its quotation budget; one cell per text and applicable question; every not-found cell has a recorded search, and every not-found cell whose text matches a standard search term sets at least one passage aside with a reason. 0 problems.

## Inventory decisions

Every "to confirm" policy and statement edition of the inventory was confirmed, merged or dropped; the full table is in [pack.md](../research/model-release-terms/pack-1/pack.md#inventory-decisions). The points that change the inventory:

- **Meta** (M3–M13): two editions, not six. The Llama 2, Llama 3 and Llama 3.1 policies are one wording (July 2023); the Llama 3.2, 3.3 and Llama 4 policies are another (September 2024). No Meta policy prints a date; the dates are the release commits. Statements: the newsroom post of 2024-11-04 (M14) and a later one of 2025-09-23 extending access to named allies, NATO and EU institutions.
- **OpenAI** (O2–O10): seven editions of the Usage Policies, two of them not in OpenAI's change log ("Updated March 17, 2023" and "Updated March 23, 2023", found in captures). Statements: the national-security post of 2024-10-24, OpenAI for Government (2025-06-16), the Department of War agreement post (2026-02-28) with its dated update of 2026-03-02 as a second edition, and the Principles for National Security Partnerships PDF (undated; announced 2026-07-08).
- **Anthropic** (A0–A6): six editions. A0 is Version 1.3, "Effective July 8, 2023", rendered from the 2023 console capture; it is not on Anthropic's version history. A3 (version history: 2024-06-26) still prints "Effective June 6, 2024"; it differs from A2 by the paragraph on contracts with governmental customers. Statements: "Expanding access to Claude for government" (2024-06-26), Claude Gov (2025-06-06) and Dario Amodei's statement on the Department of War (2026-02-26).
- **Mistral** (X8): five editions from February 2025 (two from captures, three from Mistral's version list). Before February 2025 the prohibited uses were part of the Terms of Use, which are out of scope.
- **Google** (G4, G6): one Gemma policy edition (unchanged February 2024 to November 2026); two editions of the Generative AI Prohibited Use Policy (March 2023, December 2024).
- **xAI** (XA3): four editions (September 2024 to August 2026; the last issued under the name SpaceXSI). **Cohere** (CO1 policy part, CO2): the C4AI/Cohere Labs policy in two wordings (March and April 2024, undated; the April edit adds a ban on commercial synthetic data), the Usage Policy of November 2024, and the earlier Usage Guidelines (2023–2024), whose address now redirects to the Usage Policy.

## Findings worth knowing now

These are what the texts say, not assessments of them.

- OpenAI's edition of January 2024 has no passage naming military or warfare; the March 2023 edition listed "Military and warfare". The pack records this as an inferred comparison of the two texts; OpenAI's change log describes the update only as "clearer" with "service-specific guidance". The October 2025 edition forbids "national security or intelligence purposes without our review and approval"; the November 2026 edition adds law enforcement and case-by-case exceptions for approved partners.
- Anthropic's policy carried an exception for US law-enforcement organisations from September 2023, a paragraph on tailored contracts with governmental customers from 26 June 2024, and its 2026 edition names weapons software including "targeting, fire control, or engagement".
- Google's two policies name no weapons and no military use; both forbid tracking or monitoring people without consent.
- Meta's two policy wordings forbid "Military, warfare, nuclear industries or applications, espionage"; Meta's statements of 2024 and 2025 say Llama is made available for defence and national-security uses without naming the policy or an exception to it. The live Llama 3.2 policy page (2026) differs from the 3.2 release file in two items, including the two US weapons statutes; which wording the page carried in 2024 could not be retrieved.
- Mistral's usage policy, from its November 2025 edition, says it does not apply to Mistral's open models or to deployments on customers' or partners' infrastructure.

## Same-family audit

A fresh-context Claude pass checked 73 of 476 cells (43 targeted: every stated or partly Q14 cell, every partly cell, the borderline absences, two dates of uncertain kind, changed wording; 30 random, seeded) and 9 of the change records ([audit.md](../research/model-release-terms/pack-1/audit.md)). 61 cells confirmed, 9 corrected, 3 uncertain; 7 change records confirmed, 2 corrected. No sampled status was wrong. The corrections were locators, notes and one paraphrase that went beyond the text, and one material slip: the Q14 cell of OpenAI's updated Department of War statement had been copied from the earlier edition and missed the update; the edition's other cells were re-read. The law-enforcement change in Anthropic's 2025 edition is now two records: what Anthropic's post says (explicit) and what the texts show (inferred). Of the uncertain cases, Meta's two statements stay partly on Q14; xAI's "spying" and "stalking" items are now read as surveillance and tracking (Q13 stated in three editions). All corrections are applied by [audit/apply-fixes.py](../research/model-release-terms/pack-1/audit/apply-fixes.py); the pack was rebuilt and re-verified with 0 problems.

## Retrieval failures

- Meta: the Llama 3.2 policy page of 2024–2025 holds no text in the raw captures and did not render in the in-app browser.
- Anthropic: versions of the Acceptable Use Policy before Version 1.3 (2023) were not located.
- xAI: one capture (2026-09-05) returned an encoding error; the live page was read instead.
- Leads not pursued: OpenAI's posts "Strengthening democratic oversight in national security" and "Bringing ChatGPT to GenAI.mil"; xAI's government offering page. All are in the brief's retrieval list.

## Open questions, with recommendations

Answer in the form "1 yes, 2 hold, 3 as recommended".

1. **Rule 3 normalisation.** The pack treats texts as one edition when they differ only in model names, dates, link targets, reporting addresses, list markers and markdown (this widens the plan's "model name and dates"). _Recommended:_ accept; none of these changes a term.
2. **Successive dated versions.** Separately dated versions of one policy are kept as separate editions even where the wording barely changes (Mistral February/May 2025; xAI June/August 2026). _Recommended:_ accept; rule 3 is for re-issues across models.
3. **Meta's live Llama 3.2 page.** It diverges from the release file in the weapons-statute and sensitive-information items. _Recommended:_ keep the file as the edition's primary expression and record the live page as a divergent expression; no change record, because the order of the wordings is unknown.
4. **Anthropic's version of 26 June 2024.** It prints the June 6 date. _Recommended:_ keep it as its own edition, dated by the version history, with the printed date in Q01.
5. **Undated edits that bear on a question** (Cohere C4AI, April 2024). _Recommended:_ record the later wording as its own edition with an attested date and a change record, as rule 4 allows only when a question's status changes.
6. **New texts outside the inventory.** Cohere's Usage Guidelines (2023–2024), OpenAI's March 2023 editions, Anthropic's Version 1.3, OpenAI's and Anthropic's Department of War statements, Meta's 2025 statement. _Recommended:_ keep all; they are in period and in scope.
7. **Statements that describe contract terms** (OpenAI's Department of War post quotes contract language; Anthropic's statement describes what its contracts never included). _Recommended:_ keep them as qualifying statements with Q14 stated as the developer's account, never as evidence of a contract.
8. **Borderline readings for the checker:** OpenAI October 2025 Q14 (a review-and-approval route for national-security purposes, stated); Meta's statements Q14 (partly); xAI's espionage, spying and stalking items (not counted under Q12 or Q13); Anthropic's "unsupported locations" and Supported Regions items (Q15 partly). _Recommended:_ keep as drafted and let the cross-family check decide; where the families disagree, hold the cell for the maintainer.
9. **Next step after the check.** _Recommended:_ adjudicate; then the first admission on existing predicates (documents with subtype "Usage policy", sources, `published`, `supersedes_document`, explicit `changes_from`), and Pack 2 (licences) from this pack's policy editions.

## Cross-family check

Sealed brief on branch `claude/model-release-terms-pack-1-brief` (commit `d5ae9b2e`), cut from `origin/main` and holding only [`research/model-release-terms/cross-family-brief-2026-11-24/`](../research/model-release-terms/cross-family-brief-2026-11-24/00-start.md) and its `seal.json`. 95 items, none quoting the pack's answers:

- Part A, 42 text items: for every policy edition and statement, its dates (printed, issued, effective, with basis) and questions Q01, Q11, Q12, Q13 and Q14, which covers every Q11–Q14 cell (stated and absent) and every date to confirm;
- Part B, 28 change items: one for every change record;
- Part C, a seeded sample of 25 cells on the other questions;
- Part D, the retrieval list (texts not retrieved, leads not pursued).

Seal (also in `seal.json`): pack branch `claude/strange-jemison-32c378` at commit `f82826bddfb32bcb73248288ce662d5f650f2ad2`; SHA-256 of `research/model-release-terms/pack-1/cross-family-verdicts-2026-11-24.json` `5b08b31606a283ad8cb5c6ac6e7d0be37fb8e830e0b972c6bb226dd3d2629e83`, `pack.json` `bd91c27173f5f2e633bcbd57edf1bd5a87a22d093ebece664d735a332079e29d`, `verification.json` `9f5135283ab327126c36004bf9ffa64864c2f4b73b184063ed3b04bb86711040`. Part B items name the questions the change bears on, which points to where the pack found a change but not what it found.

**Ready-to-paste Codex prompt:** the text block in the brief's `00-start.md`, section "Ready-to-paste prompt" (on the brief branch). The maintainer's step: paste it, then say "codex done".

## Coverage

The check ran on `codex/model-release-terms-pack-1-check` (OpenAI Codex, "GPT-6; exact serving build not exposed"), completed at `e79f9a01`. Its report is in [`cross-family-check-2026-11-24.md`](../research/model-release-terms/pack-1/cross-family-check-2026-11-24.md) and its JSON; the adjudication is [`model-release-terms-pack-1-adjudication-2026-11-24.md`](model-release-terms-pack-1-adjudication-2026-11-24.md).

**Seal verified from Git** (adjudicating thread, 2026-11-24), replacing reliance on the checker's statement:

- **Answer commits hold no pack files.** The six answer commits (`5fb2d57c` 17:58, `605a3464` 18:03, `2009f830` 18:10, `95a3ecbf` 18:13, `8c047381` 18:15, `8f89ea5a` 18:25 on 24 November) descend from the brief commit `d5ae9b2e` alone. None of their trees holds `research/model-release-terms/pack-1/` (so no `pack.json`, verdicts file, `verification.json` or audit) or this review note. Each commit touches only the brief folder's answer files (`answers-0N-*.md` and `answers.json`).
- **Pack merged after the last answer.** The merge `d327fbb3` (18:25:49) has the last answer commit `8f89ea5a` (18:25:10) as first parent and the sealed pack commit `f82826bd` as second. The merge carries the pack exactly as sealed: no difference between `f82826bd` and `d327fbb3` under `research/model-release-terms/pack-1/` or `review/`.
- **No answer changed after the merge.** `git diff 8f89ea5a e79f9a01` shows no change in the brief folder. The final commit `e79f9a01` adds only the two report files. Within the blind phase, none of the 95 answer entries in `answers.json` was revised in a later answer commit after it first appeared.
- **Hashes match.** The SHA-256 values of the verdicts file (`5b08b316…`), `pack.json` (`bd91c271…`) and `verification.json` (`9f513528…`) at `f82826bd` equal those in `seal.json` on the brief branch.

Git shows what each commit contained and their order, not what the checker read; that the checker opened no other branch during the blind phase still rests on its statement. **Breach:** none found.

**Agreement.** 95 items compared: 81 agree, 13 partly, 1 disagree. 235 cell statuses compared, 226 the same (96%), 9 different. Part A (42 texts): 34 agree, 8 partly (all on Q13 or Q14). Part B (28 change records): 23 agree, 5 partly (premises and derivation, no claimed change denied). Part C (25 sampled cells): 24 agree, 1 disagree. No date was disputed; the checker kept printed, effective, announced and capture dates apart as the pack does. Part D: 8 retrieval groups, 4 still not retrieved and 4 retrieved, three of them new leads.

## Maintainer decisions

2026-11-24, on decisions 1–7 of the [adjudication](model-release-terms-pack-1-adjudication-2026-11-24.md#decisions-for-the-maintainer), relayed by the planning thread: **"All as recommended"**.

1. Meta's two statements, Q14: **stated** (the checker's reading).
2. OpenAI's national-security post (2024), OpenAI for Government (2025) and Claude Gov (2025), Q14: **partly** (the pack's reading; the checker read stated). This releases the three held cells under the override rule.
3. xAI's espionage, spying and stalking items, Q13, three editions: **not found**, with the items set aside by name; the note that quoted "spying" for the 2026 editions is gone with the cell.
4. Cohere Usage Guidelines, Q08: **partly**.
5. New texts the checker found: **left out of the admission** and listed as known gaps (below).
6. The change-record corrections (Mistral scope premise; OpenAI January 2025 biometric change split into the change log's account and a text comparison; xAI June 2026 summary and premise; xAI August 2026 attestation premise; Cohere C4AI premise) and the xAI capture of 2026-11-03 as a second copy of the August 2026 edition: **applied**.
7. The pack's open questions 1–7 and 9 above: **as recommended** there. Question 8 is answered by decisions 1–4.

**Applied** by [`adjudication-apply-2026-11-24.py`](../research/model-release-terms/pack-1/adjudication-apply-2026-11-24.py) in the drafts (every replaced value asserted); the pack was rebuilt and re-verified with 0 problems. Now: 476 cells, 185 stated, 12 partly, 279 not found (was 186, 13, 277); Q14 14 stated, 3 partly, 25 not found; Q13 21 stated, 21 not found; Q08 10 stated, 1 partly, 21 not found; 81 sources; 29 `changes_from` records (22 inferred, 7 explicit); 316 quotations matched. The sealed state stays at `f82826bd`. The findings above are superseded in two places: Meta's statements are now stated on Q14, and the audit's xAI reading (Q13 stated in three editions) is reversed.

**Known gaps for the admission record** (decision 5; also in the pack's omissions):

- OpenAI's post on bringing ChatGPT to GenAI.mil, an in-scope qualifying statement (its post on democratic oversight is context only);
- Anthropic's Supported Regions Policy (edition effective 12 November 2026 read by the checker; earlier editions not captured), which bears on Q15;
- xAI's government announcement of 14 July 2025 (x.ai/news/government, linked from x.ai/grok/government), an in-scope qualifying statement.

They go to a supplement pack with its own blind check. Also for the admission: the checker retrieved ai.meta.com/llama/use-policy with HTTP 200 (the pack had HTTP 400); record it in the Llama 2 source notes.

## Checks run

`pnpm check:changed` (docs tier: Prettier, ESLint on the pack's scripts, editorial tests, coverage block, privacy) passed; `pnpm check:privacy` passed; the pack's own `build.mjs check` reports 0 problems. The lint fixes after sealing touched only scripts (`tools.mjs`, `brief.mjs`, `build.mjs`, the one-off generators); the three sealed files are unchanged. No data, build or browser checks: nothing outside `research/` and `review/` changed.
