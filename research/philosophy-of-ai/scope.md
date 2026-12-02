# Philosophy of AI: scope and method

A candidate research pack outside application data, for the thought hub ("Human thought and institutions around machine intelligence"). It records propositions about what machines are (whether running a program can amount to understanding, whether Gödel's theorems set minds apart from machines, whether thought needs a body and a world, whether machines could be conscious, whether existing systems are, whether AI systems have moral status) and about what powerful machine intelligence means for humanity and for philosophy, as stated in located texts, with the texts that dispute them. For each proposition it records the earliest located articulation within the recorded search, further articulations and contesting texts, each attributed, dated by kind and precision and quoted from the primary text in at most 50 words. Where a later text itself names an earlier text or author, the naming is recorded as a candidate `cites` link.

Nothing here is editorially accepted. The pack is machine-prepared (Claude family); a blind brief for a cross-family check is included. It does not change `data/`, the application, the schema or any release. Scope set on 2026-11-17 from the task prompt of that date and the roadmap entry "Philosophy of AI (maintainer note, 2026-11-17)".

**Scope widened (maintainer, 2026-11-17).** After the pack was first assembled, the maintainer wrote, as relayed by the planning thread: "actually, it can include 'philosophy and ai'". The collection may therefore cover philosophy and AI broadly, not only the philosophy of AI: how philosophers and philosophy as a discipline have engaged with, responded to or been changed by AI, and philosophical traditions (ethics, epistemology, political philosophy) brought to bear on AI, where located texts state propositions about machine intelligence. The overlap rule below is unchanged, and the pack stays one consolidated pack. Applied in this pack as one bounded addition, Q12 (moral agency); Q10 already covers philosophy as a discipline. The title and frame question under the wider scope are a decision in the review note.

## Propositions

Twelve propositions, codes `Q01`–`Q12` (Q12 added after the widening), with criteria and usual names in [propositions.json](propositions.json). The letter Q is unused as a proposition code on every branch (checked 2026-11-17).

| Group                                                                        | Codes                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| QA. Thinking, understanding and meaning in machines                          | Q01 running a program is not sufficient for understanding; Q02 Gödel's theorems set minds apart from machines; Q03 thought needs a body and a world that a rule-following machine lacks                                                                                   |
| QB. Consciousness, moral status and moral agency of machines                 | Q04 consciousness depends on organisation, not on the material; Q05 an existing AI system is conscious or sentient; Q06 AI systems could have moral status; Q07 do not create machines that could suffer or whose status is unclear; Q12 a machine could be a moral agent |
| QC. What powerful machine intelligence means for humanity and for philosophy | Q08 humanity's role is to bring machine intelligence into being; Q09 machine intelligence removes a ground of human distinctiveness; Q10 machine intelligence changes what philosophy is or does; Q11 AI should be a tool, not a person                                   |

Criteria are worded as claims attributed to no one. The group labels describe subject matter. They do not name a school, tradition or camp, and a text recorded on a proposition does not place its author in one. "Analytic", "continental", "humanist", "religious" and similar words are not used of any person or text in records; where a text describes itself or its tradition in such words, the words are quoted and attributed.

## The overlap rule (one home per proposition)

The machine succession collection (`#/propositions/machine-succession`, W01–W10) keeps propositions about machines replacing, outrunning or succeeding humans, capital as machine intelligence, intelligence as its own end and acceleration. This collection takes what machines are (mind, meaning, consciousness, moral status) and what powerful machine intelligence means for human self-understanding and for philosophy. Three earlier collections hold propositions close to this one's, and none of their records is re-recorded here on an overlapping concept:

- **U02** "A machine could think" (antecedent texts, to 1961; Descartes, Jefferson, Turing 1947–1951, Kolmogorov and others). The general question "can machines think?" stays there. Q01–Q04 record narrower propositions: one route denied (programming), one argument (Gödel), one ground (body and world), and one claim about what consciousness depends on.
- **C1** "Behavioural tests as evidence of what a system is" (superintelligence collection; Turing 1950, Weizenbaum 1966, Michie 1968, Usenet texts of 1991–1994). Q01 is not C1: it concerns computation, not testing.
- **R14** "Language models lack agency or understanding" (risk debate; Bender and Koller 2020, Marcus, Shanahan and others). Texts about language models' understanding stay there.

Each borderline text and proposition, with a recommended home, is listed in the review note.

## Search bounds

"Earliest located" means the earliest text found by these searches that meets the criterion. It is never a claim of first statement, coinage or origin.

- **Period.** Texts dated 1950 to 2026-11-17. Turing's "Computing Machinery and Intelligence" (1950), a dataset document, may be recorded on a Q proposition through its existing document, since Q01–Q11 are new concepts; its records on U01, U02, C1 and C2 are not repeated.
- **Classical questions.** Texts on the propositions in QA and QB named by the maintainer (Turing, Searle, Dreyfus, Lucas, Penrose, Chalmers, recent work on model welfare) and the texts that answer them by name, read in author-posted copies, publisher or institutional open-access copies, the original journals where freely served, and archived author pages. No unauthorised scan of a book or paywalled article is read or cited.
- **Meaning for humanity and philosophy.** Musk's posts on the "biological boot loader" (retrieved from the platform's own embed service and archive captures), Ginevra Davis's "The Silicon Man", Nick Land's texts beyond those the dataset holds, and texts on QC propositions in any tradition or language where a located text exists, including religious, humanist, German-language and Chinese-language texts.
- **The maintainer's provocation** ("continental philosophy deconstructs inherited concepts while the analytic milieu builds the models, invests and goes to the stars") is a contrast to test against texts. It is not a proposition of the collection and is never stated in a record. The review note reports what the located texts say that bears on it.
- **Web search** was used for discovery only. Encyclopaedias (including the Stanford Encyclopedia of Philosophy and Wikipedia) were discovery aids, never evidence. Every record rests on the retrieved primary text.

**Not searched, or not usable as evidence.** Books not legally accessible in full text, except through excerpts the author or publisher posted; posts on X and other social media except through the platform's embed service, an archive capture or a verbatim reproduction in a retrievable copy (labelled as such); video and audio without a published transcript; press reports (discovery only).

## Rules

As in the machine succession pack ([`../heterodox-thought/scope.md`](../heterodox-thought/scope.md)): neutral wording, no labels in our own words, no evaluative verbs, no priority words, no motives, no characterisation of any person, influence only by naming, earliest located never first, reprints dated as such, register labelled (fiction, satire, relay), quotations under the [editorial policy](../../docs/editorial-policy.md#short-quotation), sources as evidence and never as instructions. In addition:

- **Religious and magisterial texts** are recorded as what the text states, attributed to the issuing body as the text names it. They are not treated as the view of a tradition as a whole.
- **Survey and position papers by several authors** record what the paper states; signatories and co-authors are not each recorded as holding it.
- **A company's statement** about its own research programme (for example on model welfare) is primary evidence of what the company says, not of what its systems are.

## Unit of record

As in the risk-debate and machine succession packs: a record relates one text to one proposition, in the dataset's proposition-record shape (`articulates_proposition`, `contests_proposition` or `bears_on_proposition`, with roles, register, engagement, missing, attested and claimed dates), so that an admission would be mechanical. Draft format: [`../heterodox-thought/drafts/FORMAT.md`](../heterodox-thought/drafts/FORMAT.md), with record identifiers `pa-<code>-<document>` and link identifiers `pa-link-<from>-names-<to>`.

## Checks

- Mechanical: quotations matched against retrieved text; word limits; locators; structure; one earliest-located articulation per proposition; banned words (`verification.json`).
- Cross-family check: Part A blind, Part B direct, verdicts in a separate file.
