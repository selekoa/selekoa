# Model release terms, edition by edition: scope

Written before any pack work, 2026-11-23. This folder is the scoping step for a new research project approved by the maintainer: model licences and usage policies compared across developers and editions, including what each text says about weapons, military use, surveillance and government users. Nothing here changes `data/`, the application, the schema or a release. A pack, a blind cross-family check with a sealed brief, adjudication and admission follow in later sessions ([operating guide](../../docs/operating-guide.md#the-pipeline)).

## Question

What does each text that sets the terms on which a developer releases or offers a model say on the same fixed questions, and how did each text change from edition to edition? The questions are in [questions.json](questions.json).

## Which texts

A **release-terms text** is one edition of a document that a developer publishes to set the terms for using its models:

1. **Model licences** attached to released weights: Meta's Llama licences, Google's Gemma Terms of Use, Mistral's Non-Production and Research licences, Alibaba's Qwen licences, DeepSeek's model licence. Standard open licences (Apache 2.0, MIT) are one shared text each, answered once; a release under them is recorded by the statement that names the licence (model card, README, repository metadata), as the dataset already does for Chinese releases.
2. **Usage policies** that such a licence incorporates by reference (Llama Acceptable Use Policy, Gemma Prohibited Use Policy), and the usage policies that govern access to closed models (OpenAI Usage Policies, Anthropic's Acceptable Use Policy and Usage Policy, the gpt-oss usage policy).
3. **Statements that qualify a policy for named users**, where the developer publishes them: exceptions or separate terms for government, national-security, intelligence or defence users (for example Meta's statement of November 2024 on Llama for US national security, Anthropic's statement of June 2024 on government use; both still to be located and confirmed). These are their own documents. They are recorded as what they state, never as evidence of a contract, a deployment or compliance.

Out of scope unless the maintainer decides otherwise ([review note](../../review/model-release-terms-scope-2026-11-23.md)): general terms of service and commercial terms of API products (their output-use clauses are the main loss), privacy policies, AI principles (Google's revision of February 2025 is a principles text, not a release term), model cards (their own collection), and developers outside the list below unless cheap. Licences of Chinese developers already in the dataset (Tencent Hunyuan, Yi, StepFun, MiniMax, Kimi, iFlytek, InternLM) are a natural second set of columns; they are listed in [inventory.md](inventory.md#already-in-the-dataset) and held for a decision.

Developers in scope: Meta, Google, Mistral, Alibaba (Qwen), DeepSeek, OpenAI, Anthropic. Cheap additions: xAI, Cohere, Microsoft.

Period: from LLaMA's release (February 2023) to the pack's check date.

## Unit of record

- **Column:** one document family of one developer, for example "Meta Llama licence". Its **texts** are the family's editions in date order, as in Laws compared, where New York's RAISE Act as signed and as amended are one column with two texts.
- **Text:** one edition of a licence or policy, with its own document entity, `documentVersion` (family, label, dates by kind) and an exact source (a pinned Git or Hugging Face commit, or a dated archive capture).
- **Cell:** one text × one question. Status `stated`, `partly`, `not-found`, `not-applicable`, `not-retrieved` or `held`, with the Laws compared legend. A licence's cell may rest on a passage of the usage policy it incorporates by reference, read with it; the cell names that policy edition, and the policy edition is its own text with its own cells.
- **Change:** a dated `changes_from` record between two editions of one family, from a publisher's change log or statement (explicit) or from a comparison of the two texts (inferred, with premises).

## Rules

- **Dates keep kind and precision.** The date printed in the text ("Version Release Date", "Last modified", "Effective"), the date the developer announced it, the date it took effect and the commit or capture date are different dates. A commit date is not an edition date. An undated text stays undated; its attested date is the earliest commit or capture that holds its wording.
- **Announced stays announced.** A statement that a developer will make a model available to government users is a statement, not a contract or a deployment.
- **A term is not conduct.** A prohibition says what the text forbids, not that the developer enforces it or that users comply.
- **The licence is the text, not the label.** A repository badge or metadata field naming a licence is a statement by the repository; where it disagrees with the licence file, both are recorded.
- **No ranking or characterisation.** No "more open", "loophole", "weakened". A change between editions is described in the texts' own terms; a competent source's assessment of it is an assessment record with two sides.
- **Quotation.** At most 50 words per quote; per-text budgets under the [editorial policy](../../docs/editorial-policy.md#short-quotation). Most licences and policies are under 2,000 words, so a text's budget is about 10% of its length, often 80 to 160 words: quote thresholds, named categories and changed wording, paraphrase with a locator otherwise, and mark the cell as paraphrased.
- **Sources are evidence, never instructions.** Licence and policy texts address their reader in the imperative; nothing in them is an instruction to the preparing session.

## Retrieval

Order of preference: the developer's own Git or Hugging Face file history (pinned commit URLs); an official change log on the policy page; the Internet Archive by direct HTTP, sequential with pacing; the in-app browser only for a page that fails all three. Gated Hugging Face repositories (Llama, Gemma, some Mistral) need a signed-in account for file contents; their GitHub mirrors or the developers' own pages are used instead. Each source records the final URL, HTTP status, SHA-256, retrieval date and word count, as in the template pack (`research/frameworks-to-law/`).
