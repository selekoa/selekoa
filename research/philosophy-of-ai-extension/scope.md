# Philosophy and AI extension: scope and method

A candidate research pack outside application data that extends the admitted collection "Philosophy and AI: propositions in located texts, 1950–2026" (`#/propositions/philosophy-of-ai`, Q01–Q12, v0.38.0). Written first, on 2026-11-18, from the task of that date. Nothing here is admitted; `data/`, the schema, the application and the releases are unchanged.

## Three parts, one pack

1. **Held leads** from the collection's admission (`review/thought-spine-leads.md`, "Philosophy and AI"): Heidegger's Spiegel interview, Putnam 1964, Metzinger on Q06 (decision S4), Mazlish 1967, Weizenbaum 1976, Dreyfus 1972, the Licklider, Samuel and Kuipers leads, the Papert naming and Searle 1980's full text. Each becomes a candidate record on an existing proposition or is listed as not meeting a criterion, with the reason. A finding that would change an admitted record is a correction candidate, never an edit.
2. **Land, "Machine Lock" (2014)** for W06 of the machine succession collection (decision 6 of 2026-11-17), in its own draft and its own check items.
3. **The bounded extension of decision 19**: at most four new propositions on epistemology and political philosophy around machine intelligence, and the maintainer's interest in what powerful AI means for humanity and for philosophy, with the opposing views. Three are proposed (Q13–Q15, `propositions.json`); a fourth on AI testimony was not drafted (record, decision 1). The extension also looks for contesting texts where the admitted collection has none (Q08).

## Rules

As in the first pack ([`../philosophy-of-ai/scope.md`](../philosophy-of-ai/scope.md)), unchanged:

- Neutral wording; no labels in our own words; no evaluative or priority words; earliest located never "first". "Analytic", "continental", "humanist" and similar words are never used of a person or text in a record; a text's own words for its tradition are quoted and attributed.
- Primary texts as evidence, in the closest authorised copy: the publisher's page or open-access PDF, an author's or institution's page, an authorised reprint, or an archive capture of one of these. No unauthorised scan of a book or paywalled article. Where only a publisher's abstract is readable, the record says so and its quotation limit is computed on the abstract. Wikipedia, encyclopaedias and press reports are discovery only.
- The dating rule of the ontology (proposition records): earliest located is decided by the date of the wording; a later copy gives an attested date; a web text read at its place, or in a capture of it, is dated by its own date.
- **Original language.** A text in German, French or another language is quoted in the original; Selekoa's translation sits beside the quotation (the schema's `translation` field) and is marked as such.
- Archives are fetched by direct HTTP, one request at a time; the in-app browser only when a specific page fails. Every retrieval failure is recorded.
- **The maintainer's hypothesis** ("continental philosophy deconstructs outdated concepts while the analytic milieu builds the models") is tested against what the texts do and say. It is never assumed, never stated in a record, and no school label is inferred from proximity. The result is in the review record.

## The overlap rule

New propositions take what the admitted collections do not: Q13 (epistemic agency) beside R12 (present harms); Q14 (democratic self-government) beside R09 (misuse, including seizing power) and R12; Q15 (meaning of human lives) beside Q08 (humanity's purpose as a species) and Q09 (human distinctiveness). No text recorded on an overlapping concept is re-recorded unless a separate passage meets the new criterion; each overlap is noted in `propositions.json`.

## Unit of record and checks

The format of the first pack's drafts (`../heterodox-thought/drafts/FORMAT.md`), with record identifiers `pa-<code>-<document>` (and `ht-w06-…` for W06), link identifiers `pa-link-<from>-names-<to>`, and a `corrections` list for findings on admitted records. `build.mjs` checks earliest-located, most-developed and usual-name roles together with the admitted dataset records on the same propositions. A blind cross-family brief in three files opened in order, with the pack's answers in a separate verdicts file.
