# Size and plan

Estimates from [inventory.md](inventory.md) as of 2026-11-23. Ranges, because several editions are "to confirm" and some may turn out to be one edition (rule 3 below).

## Size

| Group                                          | Texts (columns' editions)                                                                                                   | Questions answered per text            | Cells       |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ----------- |
| Licences                                       | Meta 6–7, Google Gemma 3, Mistral 4–5, Qwen 5–8, DeepSeek 1–2, Apache 2.0 and MIT 2; cheap: xAI Grok 2 1–2, Cohere 1, Phi 1 | 19                                     | 450–580     |
| Policies                                       | Meta 4–6, Gemma 1, Google generative AI 2–3, OpenAI 5 and gpt-oss 1, Anthropic 5–6, Mistral 1–2; cheap: xAI 1–2, Cohere 1   | 13 (Q02, Q04–Q07 and Q10 do not apply) | 270–360     |
| Statements qualifying a policy for named users | Meta 1–2, OpenAI 2, Anthropic 2–3                                                                                           | 6 (Q01, Q11–Q14, Q17)                  | 30–40       |
| **Cells**                                      | **about 55–70 texts**                                                                                                       |                                        | **750–980** |

Besides the cells: about 60–75 document entities and as many sources, one `published` record per text, about 25–35 `changes_from` records (publisher-stated changes from OpenAI's change log, Google's archive notes, Mistral's and DeepSeek's switches; inferred comparisons for the rest), statements naming the licence of about 30 releases, and a handful of new organisations (none expected: every developer is in the dataset). In all about 950–1,250 records.

Licence cells for questions Q11 to Q13 of a licence that incorporates a policy (Llama, Gemma) cite the policy edition's cell instead of a second record (the Laws compared "cited" mechanism), which removes about 30 cells. Licences and policies are short (roughly 700 to 4,000 words), so each text is read in full and a "not found" cell's premises are the whole text and the search terms: absence cells are cheaper than for laws.

## Split

Two packs, split by kind of text, prepared one after the other; each is one consolidated run with checkpoints, as the maintainer prefers (one big run per project rather than many small packs).

1. **Pack 1, policies and government terms** (about 300–400 cells): every policy edition and qualifying statement, all developers. It answers the headline questions (weapons, military, surveillance, government users) across 2023–2026 and holds the OpenAI change of January 2024, Anthropic's government-contract wording, OpenAI's case-by-case exceptions of November 2026 and the Llama military clause. It goes first because licences rest on it: Llama and Gemma licence cells read their incorporated policy (`readWith`), which must exist first.
2. **Pack 2, licences** (about 450–580 cells): every licence edition, the two shared open licences, and the release statements naming a licence.

Each pack has its own sealed cross-family brief of about 120 items: every Q11 to Q14 cell, every change record, every "to confirm" date, every absence on Q11 to Q14, and a seeded random sample of the rest. Admission follows the two-part rule: Pack 1's documents, sources, `published`, `supersedes_document` and stated changes first on existing predicates; then schema 2.36 with Pack 1's cells and the collection; Pack 2 later as an addition of columns to the same collection, with no further schema change (patch or minor by the operating guide's rule). The interface (a generalised comparison page) is a separate session after the schema admission.

If the maintainer prefers the operating guide's limit of about 150 records per pack, the same order splits into five or six packs by developer group; the inventory's sections are the natural boundaries.

## Rules the pack applies

1. **Edition date.** The text's printed date first (Q01); otherwise the change-log or version-history date with its basis; otherwise the earliest commit or capture as an attested date. A commit date is never an edition date.
2. **Pairing.** A licence cell that rests on the incorporated policy names that policy edition. The pairing is the policy edition served with the licence at its release (the same commit for Llama; the policy version current at the terms' date for Gemma, chosen from captures).
3. **One edition or two.** Two texts whose wording differs only in the model name and the printed dates are one edition with two expressions (convention C5); any other difference makes two editions. The pack decides by a mechanical diff after normalising names and dates, and lists every decision.
4. **Silent edits.** A text that changed without a new printed date (Llama 2 licence, three days after release; possibly the Gemma Prohibited Use Policy and the live Llama policy pages) is one edition with an attested later wording: the cell quotes the wording it read, names the expression, and the change is a `changes_from` record only if the difference bears on a question.

## Retrieval

Most texts are in Git (Meta's GitHub repositories, Hugging Face histories for Qwen, DeepSeek, Mistral, xAI, Microsoft, OpenAI's gpt-oss) or on official pages with their own archives (OpenAI's revision page and change log, Google's Gemma terms archive, Anthropic's version history, Mistral's version selector). The pack session retrieves those by direct HTTP. The Internet Archive's capture index and raw captures answered from this machine on 2026-11-23.

What needs more than direct HTTP:

| Item                                                                      | Why                                                                            | Route                                                                                       |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Anthropic Acceptable Use Policy 2023 (A0, A1)                             | captures of `console.anthropic.com/legal/aup` are script shells                | render the capture in the in-app browser; otherwise Codex                                   |
| Anthropic Usage Policy 2024–2025 (A2–A4)                                  | no official address for earlier editions; captures to be checked for full text | raw captures first; render if empty                                                         |
| OpenAI usage policies 2023 (O2)                                           | the raw capture holds only the top-level list; sub-items are expandable        | a rendered capture or the nearest capture with a static list                                |
| OpenAI 2024-01 and 2025-01 editions (O3, O4)                              | official revision addresses redirect to the current page                       | captures nearest after each change-log date                                                 |
| Meta LLaMA licence of 2023 (M1); Meta's national-security statement (M14) | the weights licence was attached to an access form, not to the repository      | captures; record as not retrieved if none holds the text                                    |
| Gemma Prohibited Use Policy wording over time; Llama live policy pages    | possible silent edits under unchanged dates                                    | policy text in captures at each Gemma terms date and each Llama release, compared by script |
| Gated Hugging Face copies (Llama, Gemma, Mistral Large 2, Command R)      | file contents and commit lists need a signed-in account                        | use GitHub and official pages; the gated copies are not needed                              |
| Qwen 2023 licence as released (Q1)                                        | Hugging Face history starts seven weeks after release                          | GitHub copy and captures of the model page                                                  |

If the in-app browser cannot render a capture, those few items go to Codex in one retrieval brief with the cross-family check.

## Risks

- **Undated texts.** Many licences and policies print no date (Meta's policies, Qwen's and DeepSeek's licences as far as known). Their cells are dated by the edition's attested date with its basis, never by a guessed release date.
- **Silent edits.** Pages edited in place under an unchanged "last modified" date. Capture comparison finds some; a text that cannot be compared says so.
- **Licence versus policy.** The two are separate documents with separate dates; a licence can incorporate "the policy as updated from time to time", so the policy in force for a licence is a moving target. Rule 2 fixes which edition a cell reads, and Q10 records the update clause.
- **Scope statements.** Mistral's Usage Policy says it does not cover open models; Google's generative AI policy covers services, not Gemma. A cell never borrows a policy outside its stated scope.
- **Announced versus effective.** OpenAI's latest edition was announced on 21 October 2026 and took effect on 20 November 2026; Anthropic's version history gives effective dates only. Each text keeps both dates where both are known, and the effective date decides order.
- **Region-specific editions.** Anthropic's page is served with a region identifier; an EU or other regional edition must be ruled out before the column is treated as one text.
- **Model-card metadata.** Repository badges disagree with licence files (Qwen3's file was added three months after release; DeepSeek-R1's badge is already recorded as inconsistent). Both are recorded; neither overrides the other.
- **Contracts.** Government exceptions are stated as possible ("may enter into contracts", "case-by-case exceptions"). No record says that any contract or exception exists unless its text, or an official statement of it, is inspected.
- **Characterisation.** Reporting on the military and government changes is heavily framed. Reports are leads; a characterisation (for example "removed the ban on military use") enters only as an assessment record with two sides, never in a cell.
- **Quotation budgets.** About 10% of a short text; see [modelling.md](modelling.md#quotation). Budgets bind on every Llama and Gemma text.
- **Machine load.** Retrieval is light; drafting is reading short texts. The pack's own checks are the docs tier plus its mechanical verification; no build or browser run is needed before admission.
