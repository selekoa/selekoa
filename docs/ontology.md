# Ontology v2

## Four records, one dataset

| Record   | Purpose                                    | Required core                                                                                                                 |
| -------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Entity   | Stable referent                            | ID, canonical name, type, aliases, neutral description, identity source IDs                                                   |
| Claim    | One scoped assertion                       | ID, subject, predicate, entity or literal object, topic, temporal record, derivation, resolution, qualification, evidence IDs |
| Source   | Bibliographic object and inspected version | ID, authors/publisher, publication date, canonical and evidence URLs, version, access date, reuse notes                       |
| Evidence | Source passage used for one claim          | ID, claim/source IDs, source and support roles, quote/paraphrase, locator, verification state, check date                     |

Separate JSON files store these records. Metadata records schema version, scope, update date and configurable research anchors. Zod validates shapes and cross-record integrity at build time and loading. Definitions live in `src/domain/schema.ts`; relation semantics and endpoint constraints live in `src/domain/predicates.ts`.

Entity types include organisations, people, concepts, documents, infrastructure, models, public bodies and funds. A document node identifies a work or version; its Source record identifies the inspected bibliographic expression. Concepts denote propositions or vocabulary, not endorsement.

## Predicates and direction

Arrows run from subject to object. There is no generic related-to or influenced-by edge. Authorship, publication, explicit citation, intellectual credit, organisational combination and role snapshots remain distinct.

A directed multigraph permits multiple claims between the same endpoints. Microsoft’s announced investment in OpenAI and OpenAI’s cloud provision through Microsoft are separately inspectable claims. Literal objects, such as a round total, appear in lists and inspection instead of becoming fabricated entity nodes.

Discussion does not establish earliest use. Citation does not imply agreement. Explicit credit has a narrower scope than a general influence claim. Comparable language without transmission evidence must not become an unlabeled influence edge.

## Time

Dates retain precision: `1965`, `2023-09` or `2023-09-25`. Calendar values are validated. Interval ordering rejects only impossible chronology: a month-specific start and year-only end within that same year remain possible.

- **Event:** dated publication, announcement or transaction.
- **Snapshot:** state reported at a date, without inferred start or end.
- **Interval:** at least one known validity boundary. An omitted end means unknown, not still active.
- **Unknown:** no defensible temporal boundary.

Source publication/version dates, evidence checks and record creation dates are separate. An accession date does not become a publication date. A mutable page does not authenticate an earlier version by itself.

**Through year** accumulates claims by event/snapshot date or the earliest supplied interval boundary. It does not answer which relationships were active then. Unknown dates remain included, labelled and sorted last. Temporal overlap and as-of queries should be separate functions when introduced.

## Epistemics, evidence and review

These dimensions answer different questions. None is a numeric confidence score.

| Dimension               | Values and meaning                                                                                                                                                                                                                                                                                                   |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claim `derivation`      | `explicit`: a source states the proposition. `inferred`: reasoning from evidence; `inferenceRationale` must state the premises and reasoning. `posed` (schema 2.10): Selekoa frames the proposition as a question that sources take positions on or give context for; no source is recorded as stating it as framed. |
| Claim `resolution`      | `supported`: recorded evidence supports the scoped proposition. `contested`: an open dispute with both supporting and contradictory evidence. `unresolved`: the available evidence does not settle the question.                                                                                                     |
| Evidence `support`      | `supports`, `contradicts` or `context`: the passage's relationship to this proposition.                                                                                                                                                                                                                              |
| Evidence `sourceRole`   | `primary` or `secondary`, relative to this particular claim.                                                                                                                                                                                                                                                         |
| Claim `editorialState`  | `seed` or `accepted`: whether a human editor has accepted this record for inclusion.                                                                                                                                                                                                                                 |
| Evidence `verification` | `machine_checked` or `human_reviewed`: how the evidence record was checked. Human review requires an identified pseudonymous reviewer.                                                                                                                                                                               |

An explicit claim can be supported by excellent secondary scholarship. A corporate primary announcement can support the proposition that a commitment was announced without establishing payment, implementation, effectiveness or continuity. Source role is neither a truth rank nor a restriction on claim resolution.

Supported is a scoped assessment of the recorded evidence, not objective truth or a statement that no contradiction exists. Resolution is an assessment, not a count: addressed counterevidence can remain attached to a supported claim, with the reasoning explained in its qualification. An open dispute is contested. Do not hide counterevidence to obtain a label.

Supported and contested records require at least one supporting evidence item, of either source role. Contested also requires contradictory evidence. Unresolved records still require linked evidence, and all of it must be context; validation rejects supporting or contradicting evidence on an unresolved record. Derivation remains independent: an inference can be supported, contested or unresolved. From schema 2.10 an unresolved record cannot be explicit, because no linked passage states it, and a posed question is never supported. Only inferred records carry an inference rationale.

Editorial acceptance is a separate human decision; human-reviewed linked evidence is a necessary validation condition, never automatic approval. Reviewed contested or unresolved records can be accepted as representations of disputes or open questions. Evidence checking alone never changes editorial state. Genesis records remain seeds with machine checks only.

The Inspector derives labels and unique-source counts from these fields. It does not store redundant display labels or equate multiple sources with independent corroboration.

### Foundation migration

Schema 2.0 replaces the mixed claim-status field with derivation and resolution. All 28 genesis claims migrate to `explicit` / `supported` while remaining `seed`. No proposition, qualification, predicate, entity, date, source or evidence record changes. `pnpm check:migration` compares these invariants with the immutable genesis commit; it is a historical migration check, not a gate for future authorised editorial corrections.

## Transactions and revisions

### Personnel continuity extension (schema 2.1)

Source publication dates may explicitly be `null` when unknown. Access dates and website copyright years must not substitute for a biography's publication date. The inspector and review pack label this uncertainty. Existing 2.0 records remain readable.

Five predicates distinguish the new propositions: `co_founded` (founding participation), `departure_announced` (role-specific announcement, not an inferred last working day), `launched` (public debut, not incorporation), `acquired` (acquisition), and `unit_of` (internal organisational membership). No transition or influence relation is derived from two roles. A departure announcement requires an event date and role; founding, launch and acquisition records use event or unknown time.

The personnel slice includes an explicitly sourced 2011–2012 role interval, historical snapshots, announcement events and undated prior roles. “Through year” includes unknown dates and accumulates interval records from their earliest supplied boundary; it never computes current employment. A role spanning units does not merge their identities.

The genesis review pack remains a historical working copy with 28 YES decisions and attributed machine-audit notes. Those decisions did not promote claims or evidence. Each increment has a separate explicit order manifest. The personnel working pack now records 29 YES decisions and one pending EDIT; governance review fields remain empty.

Optional attributes record roles, transaction stage, amounts with ISO currency, exact/upper/lower/approximate bounds, amount scope, and quantities with units. Investment, round participation, funding total, cloud selection and infrastructure use are separate predicates. Never infer ownership from use, payment from an announcement, or one investor's contribution from a round total.

Debt, chip purchase, revenue share and capacity ownership can extend the registry with explicit endpoint constraints. Parallel directed records and transaction stages support later cycle analysis without implying circular funding.

Use `supersedes` when a corrected proposition requires a new stable ID. Git records editorial history. Introduce Event objects only when multi-party events earn shared identity beyond existing dates.

Dataset imports additionally require upstream dataset/version, retrieval date, record locator, terms URL and attribution. Migrations must preserve stable IDs and explicit mappings.

## Governance version extension (schema 2.2)

Document versions retain family, publisher, label and independent publication/effective/revision dates. Event time may name its date basis. Sources can identify their exact document expression through documentId. Family keys group versions; a framework-family concept is introduced only when a claim needs a version-unspecified referent.

supersedes_document points from a publisher-documented replacement to its predecessor and is distinct from the claim-correction supersedes field. changes_from records one scoped delta with publisher_statement, changelog or document_comparison evidence mode. applies_framework records partial application without implying succession.

Validation rejects duplicate version identities, conflicting family publishers, cross-family replacement/change edges, reversed chronology and supersession cycles. A document comparison must be inferred, carry a rationale and cite supporting evidence linked to both exact versions. See [governance methodology](governance-versioning.md) for source and temporal limits.

## Capital and compute extension (schema 2.3)

New typed transaction records distinguish plans, announcements, commitments, contracts, realised investments, delivery and operation. Amounts retain strict and inclusive bounds; typed quantities require bounds and units. Internal resource use is separate from external transactions. See [capital and compute methodology](capital-compute.md) for the stage vocabulary, predicates, time semantics and validation limits. Existing records and review states are unchanged.

## Intellectual lineage extension (schema 2.4)

`uses_method_from` records a document's explicit report of using an identified method or architecture from another work in its own study. It requires document endpoints, explicit derivation, a named `attributes.method`, and supporting primary evidence belonging to the reporting document. It does not establish independent implementation, effectiveness or institutional adoption. Citation, credit to actors, concept discussion, reformulation, criticism and unresolved similarity remain distinct; see [the lineage methodology](intellectual-lineage.md).

Research-paper entities identify works; source records identify inspected expressions. An unversioned citation does not establish which revision was read. This increment reuses existing predicates and framework-version semantics without creating generic influence edges. Similarity records remain outside application data. All new records remain seeds with machine checks only.

## Evaluation ontology extension (schema 2.5)

`evaluation_engagement` records a scoped evaluator-to-developer activity with mandatory system, activity scope and proposed/announced/reported_performed stage. `separation_announced` points from a separating unit to its parent; `name_transition_announced` points from an earlier named referent to the announced new-name referent. Both are announcement-only and do not establish legal succession. All identities and earlier claims remain separate. See [Evaluation Ontology I](evaluation-ontology-i.md) for evidence gates, temporal uncertainty, audit coverage and deferred decisions.

## Name sorting (schema 2.6)

Every person entity carries a `sortName` in "Family, Given" form, for example `Liang, Wenfeng` or `LeCun, Yann`. It follows library indexing practice — IFLA _Names of Persons_, RDA and _The Chicago Manual of Style_ indexing guidance: each person is filed under the element that their own naming tradition treats as the family name, and particles follow that person's national practice. The displayed `name` is unchanged.

`sortName` is a cataloguing convention for navigation, not an evidenced claim about a person's legal name, identity or preferred order; it has no evidence record and is not reviewed as a claim. Validation requires it for every person and rejects it on other entity types.

The People list uses one collation for every name (`Intl.Collator`, base sensitivity: case and diacritics ignored at the first level) and groups by the first letter of `sortName`. National alphabet orders, such as Hungarian digraphs or Spanish compound-surname conventions beyond the stored form, are not applied.

## Source language and archive captures (schema 2.7)

Every source records `language`, the canonical BCP 47 tag of the inspected expression, for example `en`, `fr`, `zh-Hans` or `zh-Hant`. Chinese sources distinguish script. The tag describes the document as inspected, not a translation or summary. Validation requires it from schema 2.7; earlier datasets remain readable without it.

`archivedUrl` points to an existing archive copy and the optional `archivedAt` records its capture date. A capture date requires an archive URL, and for Internet Archive links it must match the URL's timestamp. A capture shows only what the archive retrieved on that date. It does not authenticate earlier bytes, and it can differ from the expression inspected for the evidence. Archive, publication, version, access and check dates remain separate.

The first archive pass covers the frontier safety frameworks collection: its 27 sources record the existing Internet Archive capture nearest each edition's effective, publication or revision date (for mutable index pages, the recorded access date). RSP v1.0 and v2.0 instead link publication-period captures made at the files' earlier addresses, each byte-identical to the inspected file. No new snapshot was requested. The 27 sources' reuse notes follow the editorial policy's short-quotation rule, and selected framework passages are now checked verbatim quotes; see the [quote-pass record](../review/framework-evidence-quotes-2026-10-03.json). The audit record is [`review/framework-evidence-audit-2026-10-03.json`](../review/framework-evidence-audit-2026-10-03.json). Historical baselines and review packs are checked against a test-only pre-2.7 view that removes these fields and restores the one upgraded evidence row.

## Framework provisions and contested assessments (schema 2.8)

A provision is one claim, not a new entity. `states_provision` records that an exact framework edition states one provision, with a literal label as its object and `attributes.provision` giving its kind (`threshold`, `required_action`, `decision_authority` or `exception`), a family-scoped key that lines the same provision up across editions, and, for decision authority, the named parties and their roles (decides, recommends, can overrule, informed, consulted). Validation requires an explicit claim on an exact edition, dated by one of that edition’s own dates, with a supporting primary quotation of at most 50 words from the cited edition. A provision describes what the edition says, not implementation, compliance or effectiveness, and is therefore always `supported`: its quote is the text. Provisions are a bounded selection limited by the quotation policy; an edition without a recorded provision has not been shown to lack it.

`provision_not_found` records an absence: within a stated locator scope of an exact edition, and by a stated method, no passage stating the keyed provision was found. It is inferred, carries its premises, and is never a deletion claim. A `changes_from` claim may name a provision key only when both editions carry a `states_provision` claim with that key, so a provision change always rests on two inspected texts. Changes stated in a publisher’s change log are explicit; textual comparisons are inferred with their premises.

`changeBasis: assessment` records a competent source’s characterisation of a change’s effect, such as a weakening. `provision_assessed` records competent sources’ assessment of one stated provision, such as whether its wording obliges the publisher to mitigate risks; it names the provision by kind and key, and validation requires that provision to be stated in the same edition. Both kinds of assessment are never `supported`: they are `contested` when competent sources disagree, with evidence on both sides of one proposition, or `unresolved`, with context evidence only. Each requires sources from at least two publishers, and evidence about adjacent questions (consequences, motives, facts both sides accept) is context, not a side. Secondary commentary is admissible as evidence of the disagreement, not as proof of what a framework’s text says. No record resolves a dispute by choosing a side.

Sources with quoted evidence record `documentWords`: the approximate length of the inspected document and how it was counted (the PDF text layer, or the article text of a web page). From schema 2.8, validation enforces the quotation policy against it: at most 50 words per quote, and per document the length-scaled limit of the [editorial policy](editorial-policy.md#short-quotation) (from 2026-10-15: 400 words or 5%, whichever is larger, at most 800; about 10% under 2,000 words, or one complete sentence of up to 25 words). Earlier schema versions remain readable without it.

Historical baselines and review packs are checked against a test-only pre-2.8 view, itself built on the pre-2.9 view below, that removes the week 4a additions and restores changed rows from [`review/week4a-before-2026-10-03.json`](../review/week4a-before-2026-10-03.json). Stop-case decisions are recorded in [`review/week4a-stop-case-decisions-2026-10-03.json`](../review/week4a-stop-case-decisions-2026-10-03.json).

## Control structures and external commitments (schema 2.9)

`holds_control_right` records one documented right of one organisation over another — controlling it, acting as sole member or general partner, holding its voting control, or electing, appointing or removing its directors, approving amendments or holding a veto — with `attributes.control` naming the right, the instrument it operates through and its stage: planned, announced, agreed in principle or effective. A planned, announced or agreed arrangement carries its announcement date (or an unknown date); an effective one is never dated by its announcement. A control right is not an ownership share, and an equity stake, observer seat or board seat is not control; none is inferred from another, and separate records are never joined into a chain of control. `has_legal_form` records a documented legal form at a date, `formed_entity` the formation of a new entity, and `converted_into` a conversion or restructuring with its stage. `control_assessed` records competent sources' disagreement about one proposition on how an entity is controlled; like other assessments it is contested or unresolved, never supported, and needs sources from at least two publishers.

`signed_commitment` records an organisation documented as a signatory of a commitment text, with `attributes.commitment.stage` separating announced intent, signature and appearance on a published list, and any stated scope (for example a single chapter). A listing is dated by the publication of the list, or by the revision that added the name; it never stands in for a signature date. `declined_commitment` records a public statement that an organisation would not sign, dated by its announcement. `references_commitment` points from a framework or company document to a commitment text or law that the document explicitly links itself to; `attributes.commitment.link` states how (fulfils, implements, responds to, serves as its framework under, complies with, or names), and validation requires a supporting quote from the linking document itself. All three are explicit and supported by evidence. None is evidence of compliance. `enacted` records a public body's enactment or approval of a legal instrument as an event; a new `signature` date basis distinguishes signature from publication or effect.

Document versions may now be published by public bodies, so commitment texts, statutes and codes of practice carry exact editions, dates and quoted provisions with the same rules as frameworks: a statute provision is quoted from the cited (for SB 53, chaptered) expression and dated by one of that edition's own dates. A provision states what the text requires of the categories it defines; whether a named company falls within a category is legal application and is stopped, not recorded.

Governing documents, such as filed certificates of incorporation and a regulator’s letter, can be recorded the same way: as document versions published by the company or the public body, dated by their filing or letter date, with quoted provisions and, between two filed versions, an inferred textual comparison. A provision of a regulator’s letter that records a company’s representation is the letter’s statement, not evidence that the representation binds anyone or was carried out. Control timelines show these provisions and changes when the document is listed on the page.

Historical baselines and review packs are checked against a test-only pre-2.9 view that removes the week 4b additions listed in [`review/week4b-before-2026-10-04.json`](../review/week4b-before-2026-10-04.json); week 4b changed no stored row. That view now starts from a pre-4c view, which removes the week 4c additions and restores the two source rows it changed, listed in [`review/week4c-before-2026-10-04.json`](../review/week4c-before-2026-10-04.json). See [control structures and external commitments](control-commitments.md).

## Posed questions and assessment dates (schema 2.10)

Assessments (`changeBasis: assessment`, `provision_assessed`, `control_assessed`) are questions Selekoa poses, not propositions a source states: competent sources take positions on them, or give context. From schema 2.10 they are recorded with derivation `posed`, which the interface labels “Question posed by Selekoa”; validation rejects an explicit assessment or unresolved record and a supported posed record.

An interval is a validity period. An assessment is dated by what it assesses, such as an edition's date or the date of the arrangement in question, or left undated with a note; validation rejects an interval on an assessment. The publication dates of the sources that discuss a question are source dates, recorded on the sources and, where useful, in the time note, never as the claim's interval. The 2026-10-05 fix pass applied these rules to the five assessment records and re-dated the two control assessments, whose source-publication windows had been stored as intervals. The earlier rows are kept in [`review/fix-pass-before-2026-10-05.json`](../review/fix-pass-before-2026-10-05.json), and the test-only historical views (`src/editorial/historical-views.ts`) reproduce the earlier dataset from it.

## Propositions and texts that articulate them (schema 2.11)

A proposition is a concept entity with a `proposition` block: a code within its collection (`A1`, `B3`), the one `criterion` that texts are classified against, and its usual names (`terms`), possibly none. The concept records the proposition, not its truth. The existing concepts `intelligence-explosion` and `deceptive-alignment` now carry the blocks of A1 and B3.

Three predicates point from a document to a proposition. `articulates_proposition`: a passage of the document meets the criterion. `contests_proposition`: a passage disputes the proposition or a premise it depends on. `bears_on_proposition`: a passage bears on the proposition without meeting the criterion, and the record names the missing element. Each record is one claim with its own evidence: a quotation of at most 50 words where the source's reuse note permits short quotations, otherwise a labelled paraphrase. A record documents what the text says; it is explicit and supported, and dated as an event by the work it comes from.

`attributes.thought` carries what the predicate cannot:

| Field      | Meaning                                                                                                                                                                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `roles`    | `earliest-located`, `earliest-located-term`, `articulation` or `most-developed` for an articulation; `contesting`; `context`. Earliest located, earliest located term and most developed are assigned across the whole collection. |
| `register` | `nonfiction`, `fiction` (a novel or story, or a speech or treatise inside one), `satirical`, `dream` (framed by its author as a dream) or `relay` (a report of another author's argument). Fiction records what the work says.     |
| `term`     | For the earliest-located-term role: the usual name the passage uses. A title can carry it without meeting the criterion.                                                                                                           |
| `missing`  | For a context record: the element of the criterion the passage lacks.                                                                                                                                                              |
| `claimed`  | An earlier date given for the work that does not date the checked wording, such as a lecture, talk, symposium or draft.                                                                                                            |
| `attested` | The later date from which the quoted wording is known, when it survives only in a later copy: an archive capture, a reprint marked as changed, a later electronic edition or a relay. It can be undated.                           |

Earliest located is decided by the date of the wording: the attested date where one is recorded, otherwise the record's own date. A record known only from an undated later copy cannot be earliest located. Validation requires, per proposition, exactly one earliest-located articulation with no articulation dated definitely before it, at most one most-developed record, and, when any record's evidence uses a usual name, exactly one earliest-located-term record whose evidence contains that name and before which no such use is dated. A claimed date is not after the record's date and an attested date is not before it. Each text has at most one record per proposition and stance; several passages are several evidence items. "Earliest located" means earliest among the texts the collection's recorded searches found; it is never a claim of first use, coinage or origin, and a text found later that is earlier becomes the earliest located record, with the change recorded.

No relation runs from one text to another through a proposition. Two texts that articulate the same proposition are not thereby linked: shared wording, dates, citations or credits do not establish influence, lineage or causation, and the existing `cites` and `explicitly_credits` records stay separate. The map leaves proposition records out; they appear in the propositions collection and on document pages.

Sources gain the kinds `book`, `message` (mailing-list and newsgroup messages) and `post` (forum and blog posts). Schema 2.11 makes explicit that a passage quoted for several claims counts once towards its source's quotation limit. Historical baselines and review packs are checked against a test-only pre-2.11 view that removes the admission's additions and restores the two concepts it changed, listed in [`review/thought-spine-before-2026-10-06.json`](../review/thought-spine-before-2026-10-06.json). The admission's decisions, the fixes from both machine checks and its verification are in [`review/thought-spine-admission-2026-10-06.json`](../review/thought-spine-admission-2026-10-06.json).

## Contesting records, retrospectives and context-only passages (schema 2.12)

Schema 2.12 extends the proposition records for collections that follow one author's arguments over time. The first is the Yudkowsky argument collection (codes `Y01`…), admitted from the candidate pack in `research/yudkowsky-arguments/`.

- **Earliest located contesting record.** A `contests_proposition` record may hold the role `earliest-located`, beside `contesting`. The rule is the one for articulations: it is decided by the date of the wording (the attested date where recorded), a record known only from an undated later copy cannot hold it, no other contesting record on the proposition may be dated definitely before it, and it means earliest within the collection's recorded searches, never first. A proposition has at most one. Context records cannot hold it.
- **Later restatement.** The role `later-restatement`, allowed on any proposition record, marks a text in which the author restates a point already made in an earlier located text of their own. It is not a ranking. The selection role "strongest" of the candidate pack is not carried over.
- **Engagement.** `attributes.thought.engagement` on a contesting record states how it contests the proposition. `engages-premise`: the passage's message or dialogue turn gives a reason against a premise of the proposition. `contrary-only`: it states the contrary conclusion without giving such a reason. The unit is the message or dialogue turn the passage belongs to, not only its paragraph (maintainer decision, 2026-10-08). A one-sentence `rationale` names the premise. Engagement is optional, so the 2.11 contesting records of the human-thought collection were valid without it; all 26 were backfilled on 2026-10-15 ([record](../review/engagement-backfill-2026-10-15.md)).
- **Retrospective self-report.** `attributes.thought.retrospective` flags a record whose passage reports an earlier belief of the same author. `from` and `until` date the reported belief where the text dates it, and `note` describes it. The record stays dated by the retrospective text, the reported dates are never after it, and they never decide earliest located. A retrospective reports a belief; it is not that belief's wording. A retrospective may articulate the proposition it reports, but an articulation flagged as retrospective never holds earliest located and does not decide which record does, and its passage is shown only with the rejection that accompanies it (maintainer decision, 2026-10-17; [record](../review/cross-family-dispositions-2026-10-17.md)).
- **Context-only passages.** An evidence item may carry `contextOnly`: the `reason` its quotation misleads when shown alone, the context it `requires`, and, where records supply that context, their `claimIds`. The interface and exports never show such a passage without that context. It is a property of the passage, not of a consuming application.
- **Earlier views and later rejections.** An author's earlier text that held a proposition is an `articulates_proposition` record; a later text by the same author that rejects it is its own `contests_proposition` record. The pairing is derived when the records are read (same author, contesting record dated later) and never stored as a relation between texts.

Selection roles such as "strongest" stay with consuming applications and are not stored. Earliest located remains unavailable to context records, so the pack's earliest-located roles on related passages were not carried over. The admission's mapping, decisions and self-audit are in [`review/yudkowsky-admission-2026-10-08.md`](../review/yudkowsky-admission-2026-10-08.md), and the rows it added are listed in [`review/yudkowsky-admission-before-2026-10-08.json`](../review/yudkowsky-admission-before-2026-10-08.json), from which the test-only historical view reproduces the earlier dataset.

## Source tiers, model conditions and estimates (schema 2.13)

Schema 2.13 extends the proposition records for a collection that sorts its texts into tiers. The first is the economics of machine intelligence collection (codes `G01`… and `M01`…), admitted on 2026-10-14 from the candidate packs in `research/economics-growth/` and `research/economics-mainstream/`.

- **Tier.** `attributes.thought.tier` gives the text's tier, `1` or `2`, under the collection's own rule, with a one-line `basis` that applies the rule to the text. For the economics collection the rule is the maintainer's of 2026-10-11 and 2026-10-12: tier 1 is scholarly work by economists in any venue, with an author's standing judged at the time of writing, plus core economics venues; tier 2 is texts by non-economists and short-form commentary. A tier says who wrote a text and in which form. It is not a ranking of quality or truth.
- **Earliest located within a tier.** In a tiered collection, `earliest-located` is decided among tier-1 records only, under the rule of schema 2.11 and 2.12. The new role `earliest-located-tier-2` is decided by the same rule among tier-2 records, and is shown beside the tier-1 role, never instead of it. Validation applies each rule within its tier: per proposition, exactly one earliest located articulation and at most one earliest located contesting record in each tier that has such records. A tier-2 text cannot hold `earliest-located`, and only a tier-2 text can hold `earliest-located-tier-2`. Records without a tier keep the earlier rules.
- **Conditions.** `attributes.thought.conditions` records the model assumptions or stated conditions under which a passage holds. A conditional model result is never shown as an unconditional forecast.
- **Estimates.** `attributes.thought.estimates` lists each estimate a text states, as worded: its `holder`, `value`, `horizon`, the text's own `definition`, whether it is `conditional`, and its `conditions`. Estimates from different texts are never converted to a common threshold or combined.
- **Split codes.** A proposition code may end in a lower-case letter, so that one proposition can be split (`M06a`, `M06b`).

A model scenario that the collection counts as articulating a proposition carries the qualifier “A model scenario under stated conditions, not the author’s own claim” and is shown only with its context. The admission's mapping, decisions and checks are in [`review/economics-admission-2026-10-14.md`](../review/economics-admission-2026-10-14.md), and the rows it added are listed in [`review/economics-admission-before-2026-10-14.json`](../review/economics-admission-before-2026-10-14.json), from which the test-only historical view reproduces the earlier dataset.

## Withheld earliest located roles (schema 2.16)

Schema 2.16 lets a proposition record, in `proposition.withheld`, that an earliest located role (`earliest-located` or `earliest-located-tier-2`) is left unassigned for now by a recorded decision, with the `reason` and the date it was recorded (`recordedAt`). The reason names the lead that would decide the role. Validation then expects no articulation in that tier to hold the role, instead of exactly one; the other rules of schema 2.11 to 2.13 are unchanged. The interface and the research starter show the headline as "Not assigned" with the reason, never as "no located text meets the criterion", because located texts do meet it. The first use is G09 in the economics collection, after the maintainer's adjudication of 2026-10-25 of two machine re-checks; the corrections and the rows they added and changed are in [`review/recheck-corrections-2026-10-25.md`](../review/recheck-corrections-2026-10-25.md) and [`review/recheck-corrections-before-2026-10-25.json`](../review/recheck-corrections-before-2026-10-25.json), from which the test-only historical view reproduces the earlier dataset.

Schema 2.28 lets a proposition record, in `proposition.underRecheck`, that an earliest located headline is withdrawn by a recorded decision while a re-check runs: the articulation's role (`earliest-located`), the earliest located contesting text's role (`earliest-located-contesting`) or the earliest located use of a usual name (`earliest-located-term`), with the `reason`, which names the finding, and `recordedAt`. Validation then expects no record to hold that role, instead of exactly one where texts use a usual name; the withdrawal assigns the role to no other record. The page and the research starter show the headline as "Under re-check (date)". The re-check that sets a role again removes the entry; a record that holds the role is shown instead of the line. The first use is the ten headlines the pre-launch audit questioned (PA-01, PA-02) and ten more earliest-located-term roles the cross-family re-check flagged, withdrawn by the maintainer's decisions of 2026-11-02 ([`review/audit-followups-2026-11-02.md`](../review/audit-followups-2026-11-02.md)).

Schema 2.29 lets a proposition record, in `proposition.noTermHeadline`, that no earliest located use of a usual name is headlined, by a recorded decision, with the `reason` and `recordedAt`: the usual names are ordinary phrases (such as “alignment problem” or “open source”) rather than names of this proposition, so the first text found using them says nothing about the proposition. The names stay listed in `terms` and keep serving as search terms. Validation then expects no record to hold the `earliest-located-term` role and does not ask for one where texts use a name; the setting cannot be combined with a re-check of that headline. The page and the research starter show no name headline. The first use is the twelve name headlines the maintainer dropped on 2026-11-02 ([`review/recheck-decisions-2026-11-02.md`](../review/recheck-decisions-2026-11-02.md)).

## Lab genealogy: founding dates, agreements, disbanded units and stated reasons (schema 2.15)

Schema 2.15 adds what the lab genealogy needs to record who founded, led and moved between frontier AI labs, admitted on 2026-10-17 from the candidate pack in `research/lab-genealogy/`.

- **`founding_stated`** (organisation → literal): a source states the organisation's founding date or year. The literal gives the date as the source words it (`2015`, `late 2013`, `April 2023`); the event date carries it at the precision stated, in the year the wording names. Neither legal incorporation nor a complete founder roster is implied.
- **`licensing_hiring_agreement`** (organisation → organisation): an announced arrangement under which the subject licenses the object's technology and hires some of its staff. It is not an acquisition; which staff moved and the terms are not established. It is explicit and dated by its announcement, or undated.
- **`unit_disbanded`** (unit → parent organisation): a source documents that a team or unit ceased to exist as a separate unit within its parent. Where its members or work went is not established. A report that the unit no longer exists is a snapshot at the report's date, not an effective date.
- **Announced stage.** `attributes.activityStage: announced` may now mark a prospective appointment, founding credit, departure or organisational change (`held_role`, `co_founded`, `departure_announced`, `unit_of`, `acquired`, `combined_into` and the two new organisational predicates). Announced stays announced: no start or completion is inferred.
- **Stated reasons.** `attributes.statedReason` records a reason only where the person or organisation concerned stated it in a cited source: `by` names the entity that stated it, `text` is a neutral paraphrase attributed to it, and `evidenceId` is the passage of the same record it rests on. A reason is never inferred and never taken from a journalist's account; where the statement of the event mentions it, it is attributed in the same words; an organisation's explanation is attributed to the organisation, not to the person it concerns.
- **Retrieval route.** Evidence may record `retrievalRoute`: `direct`, `reader_relay` (a third-party reader service rendering the publisher's current page, used where the publisher refused direct retrieval; not an archive copy) or `x_syndication` (X's own syndication text of a post, which truncates long notes). The route is shown with the passage.
- **Resting on reporting.** A claim whose supporting evidence is all secondary rests on reporting; the application marks it so. This is derived from the evidence, not stored.

Lab families group an organisation with its parent and units (Google with DeepMind, Google Brain and Google DeepMind; OpenAI with its committees and teams) so that a move between a parent and its unit is not read as a move between labs; the grouping is the pack's and is used for counting only. Snapshots from undated company pages are dated to the retrieval day. The admission's mapping, dispositions and held-back records are in [`review/genealogy-admission-2026-10-17.md`](../review/genealogy-admission-2026-10-17.md), and the rows it added and changed are listed in [`review/genealogy-admission-before-2026-10-17.json`](../review/genealogy-admission-before-2026-10-17.json), from which the test-only historical view reproduces the earlier dataset.

## Framework comparison cells (schema 2.17)

Schema 2.17 adds the framework comparison, admitted on 2026-10-27 from the candidate pack in `research/frontier-framework-comparison/`. A comparison question (facet) is an edition-neutral question put to every framework edition, with one criterion that passages are classified against; the questions, labels and criteria are defined in `src/domain/framework-comparison.ts`. A comparison cell is one claim about one edition and one question, recorded with the existing provision predicates:

- **Stated cell.** `states_provision`, explicit and supported, named by the question's label, with `attributes.provision.facet = { id, status }`. `status` is `stated` when a passage meets the criterion as worded, however conditional or narrow its scope, with the condition in the qualification; `partly` when a passage has what the criterion asks for only in a weaker form than the criterion's words (Rule B, maintainer ruling of 2026-10-27); `recorded` when the passage is one already recorded from an archive copy that the comparison could not re-check. A cell can carry several quoted passages.
- **Recorded absence.** `provision_not_found`, inferred, with `attributes.provision.facet = { id }` and no status. Its premises are the sections read, the search terms and every passage set aside with the reason. It is bounded by that scope and is never a deletion claim.
- **Kind and key.** A cell carries the provision kind of its question's dimension (required actions → `required_action`, who decides → `decision_authority`, exceptions → `exception`) and the question's edition-neutral key (`comparison-d3-halt`), which lines cells up across all families. Validation rejects an unknown question, a mismatched kind, key or label, parties on a cell, a stated cell without status, an absence with one, a second cell for the same edition and question, and a comparison key on any record that is not a cell; so no change or assessment can name one.
- **Not checked.** A cell with no record, because the edition could not be inspected and no passage was recorded earlier, is listed with its reason in the collection definition (`src/reading/framework-comparison.ts`), not stored as a claim.

A cell records what an edition states, not implementation, compliance or effectiveness, and a shared question does not make two provisions equivalent. Where an existing passage of the same edition equals or contains a cell's quotation, the cell quotes that passage, so it adds no words under the quotation limit; existing provision records are unchanged, and cells are left out of the per-edition provision lists, which already show those passages. Only questions whose passages fit every edition's quotation limit are admitted (six of the pack's eighteen). The mapping, the quotation budget and the open decisions are in [`review/framework-comparison-ui-2026-10-27.md`](../review/framework-comparison-ui-2026-10-27.md); the admission added rows only, listed in [`review/framework-comparison-before-2026-10-27.json`](../review/framework-comparison-before-2026-10-27.json), from which the test-only historical view reproduces the earlier dataset.

**Paraphrased questions (schema 2.18).** On 2026-10-27 the maintainer decided to admit the pack's other twelve questions (risk domains, thresholds, evaluation timing, reporting and revision) as explicit paraphrases with page locators rather than quotations, keeping the quotation limit unchanged. Each dimension in `src/domain/framework-comparison.ts` states whether its cells quote (`passages: 'quote'`) or paraphrase (`'paraphrase'`). A stated cell of a paraphrased question is supported by primary evidence from the edition with `passageType: 'paraphrase'`, each at most 50 words, and carries no quotation; validation rejects a quote on such a cell. A paraphrase states only what the passage states, with the passage's modal force; conditions and scope are in the qualification. Schema 2.18 adds four provision kinds for these questions: `risk_domain` (risk domains), `evaluation_timing`, `reporting` and `revision`; thresholds use the existing `threshold`. They are used only by comparison cells. A question that does not apply to an edition (stated changes from the previous edition, for a first edition) has no record and is listed in the collection definition with its reason. The admission is recorded in [`review/compare-more-facets-2026-10-27.md`](../review/compare-more-facets-2026-10-27.md); the rows it added are listed in [`review/compare-more-facets-before-2026-10-27.json`](../review/compare-more-facets-before-2026-10-27.json).

**Countries, participant lists and legislative status (schema 2.19).** On 2026-10-28 the maintainer decided how the second part of the frameworks-to-law pack is modelled ([`review/frameworks-to-law-admission-2-2026-10-28.md`](../review/frameworks-to-law-admission-2-2026-10-28.md)).

- A `country` is an entity keyed by its ISO 3166-1 alpha-2 code (`countryCode`; the ID is `country-` and the code in lower case). A country is recorded singly only where a claim needs it, for example as the subject of `signed_commitment`, which may now also have a public body as its subject.
- `lists_participants` records a whole list of signatories, endorsers, attendees or reporting organisations as one document-level record, with `attributes.listing`: the number of entries and whether the source states it (`stated`) or Selekoa counted it (`counted`). Lists of one text at different dates are separate records, each dated by its own list. Being listed is not a signature or compliance, and absence from a list is never a refusal; an absence is said in the list's statement and qualification. From schema 2.27 (2026-10-31, third Chinese collection) a `lists_participants` record may instead give one listed entity's entry, such as a developer's row in a regulator's list of filed services: `attributes.listedEntity` names the dataset organisation, public body or country the listed name is mapped to, and is valid only with `attributes.listing` counted by Selekoa as one entry. The qualification states the basis of the mapping (exact alias, filing number, partial name or translation). A listed legal entity is not thereby identified with a group, and no ownership follows from the mapping; a filing listed by a regulator is not an approval.
- `introduced`, `passed`, `vetoed` and `revoked` record legislative and executive status as explicit events. An announced revocation that has not been formalised is `revoked` with `attributes.activityStage: announced`, dated by its announcement. An announced agreement or reported joint work of an evaluator and a developer uses the existing `evaluation_engagement`, whose stage separates announced from reported work.
- A renaming is recorded as `datedNames` on one entity, each name dated as its source dates it; no legal succession is implied.
- An intergovernmental forum or organisation, such as the G7 or the OECD, is a `public_body` with an intergovernmental subtype.
- A date that a text fixes by a rule without stating it, such as entry into force on the twentieth day after publication, is a `states_provision` record with `attributes.provision.computed`: inferred, with its rationale, quoting the rule and dated by the computed date with basis `effective`.

## Document statements and audit conventions (schema 2.20)

On 2026-10-29 the maintainer adopted every recommendation of the [dataset consistency audit](../review/dataset-audit-2026-10-29.md). The fixes are recorded in [`review/audit-fixes-2026-10-29.md`](../review/audit-fixes-2026-10-29.md); the rows they changed, added and removed are in [`review/audit-fixes-before-2026-10-29.json`](../review/audit-fixes-before-2026-10-29.json), from which the test-only historical view reproduces the earlier dataset. `pnpm audit:consistency` checks the conventions below; validation enforces only the schema change.

**Statements of a document (schema 2.20, decision C9).** `states_provision` may now be recorded on any document with an exact expression, a source whose `documentId` is the document, and not only on an edition with version metadata. The new provision kind `statement` covers what such a document states that is not a threshold, required action, decision authority or exception: a licence term, a prospectus statement, a press release's account. A statement is explicit and supported, dated as an event by one of its expression's dates (the edition's dates where the document has version metadata), and rests on a supporting primary passage of that expression, quoted in at most 50 words or paraphrased. `published` then records only that a document was issued. Schema 2.20 also lets a public body be the subject of `evaluation_engagement` and the object of `held_role`, so that a government AI safety institute is typed as one.

**C1. Public institutions.** A body that is part of a government or established by an intergovernmental agreement is a `public_body`: state AI safety institutes, national CERTs, standards committees. A state-funded but separately constituted research institute or laboratory is an `organisation` (`shanghai-ai-lab`, `peng-cheng-laboratory`, and `technology-innovation-institute` unless a source shows otherwise). A retype needs a source that states the body's status; `cncert` stays an organisation until one is found.

**C2. Closed subtype lists.** The audit reports any other subtype. Concepts, models, infrastructure, funds and countries have no closed list yet. Detail belongs in the name and qualifications in the description, never in the subtype.

| Type         | Subtypes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Organisation | AI company (frontier and other model developers); Technology company; Company (other companies and groups); Business unit (non-research divisions and product teams); Research unit (internal teams, labs and divisions); Governance body (board committees, councils, trusts); Research institute; Nonprofit; Industry association; Investor; University; Legal entity (control-structure vehicles, with the legal form in the description); Response centre                                                                                                                                                                                                                                                  |
| Public body  | Legislature; Legislative chamber; Executive office; Government department; Government agency; AI safety institute; Standards body; EU institution; Intergovernmental body; Advisory body                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Person       | Researcher; Executive; Board member; Investor; Writer (the credited author of recorded texts; no occupation implied); Public official. A person's subtype is chosen from the roles the records give, never from proximity                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Document     | Mailing-list message; Newsgroup message; Forum post; Blog post; Comment; Web page; Working paper; Research paper; Preprint; Technical report; Report; Annual report; Prospectus; Journal article; Magazine article; Newspaper article; Letter; Book; Book chapter; Essay; Lecture or talk; Testimony; Research proposal; Announcement; Press release; Model card; Licence; Usage policy; Framework edition; Certificate of incorporation; Voluntary commitments; Code of practice; Reporting framework; Memorandum of understanding; Declaration or statement; Speech; Briefing notes; Statute; Bill; Regulation; Proposed rule; Executive order; Standard; Guidance; Opinion; Rules of procedure; Policy plan |

The audit recommended a shorter organisation list; Company, Business unit, Governance body, Industry association and Response centre were added for records that fit none of its kinds, and Board member for persons recorded only in board and trustee roles.

**C3. Renamings.** One entity with `datedNames` when the sources describe a renaming of the same body (the US and UK institutes, Facebook to Meta, Codeium to Windsurf). Two entities and a `name_transition_announced` claim only when the sources describe a new body or do not establish that the body was renamed: ARC Evals to METR (the announcement says that staff will move to the new METR entity once it is formed) and xAI to SpaceXAI.

**C4. Stance-bearing IDs.** Six merged proposition IDs end in a stance letter or word that the record no longer has, after later dispositions: `ts-a2-hanson-2008-core-argument-contests` (now bears on), `yk-y24-sl4-2002-05-03-yudkowsky-0205-3551-a` and `yk-y24-extropians-2000-09-29-yudkowsky-6080-a` (now bear on), `yk-y22-lw-2008-fighting-a-rearguard-action-against-the-b` and `yk-y30-lw-2008-that-tiny-note-of-discord-b` (now articulate). `yk-y08-extropians-1999-01-06-yudkowsky-0160-c` bears on Y08 since the cross-family audit sample of 2026-11-02 (item 117). Merged IDs are stable, so they are kept; the suffix is historical and says nothing about the record. New proposition IDs are stance-neutral (`<collection>-<code>-<text>`).

**C5. Expressions of one work.** One document entity per work, with each inspected expression (working paper, journal version, live page, capture) as a source with `documentId`; separate document entities only for distinct editions whose wording differs and is recorded as such. A re-inspection updates the existing source record (`accessedAt`, and the evidence it re-checks), never a second record. Quotation limits are counted per edition, so two sources of one edition share one limit.

**C6. Papers announced in a post.** A `published` claim whose object is a paper is dated by the paper's first public expression (arXiv version 1 or the venue). The date of a post that announces it goes in the time note, or the post is its own document.

**C7. Scheduled dates.** An effective date stays an event with `basis: effective`. When it was still to come at `recordedAt`, the time note says that it was scheduled at the time of recording.

**C8. Access and check dates.** `accessedAt` is the latest inspection of the expression and each evidence `checkedAt` the date its passage was last checked. A re-inspection re-checks and re-dates the evidence it covers in the same change; a passage it did not re-check keeps its earlier date.

**C10. Legislative chambers.** One entity per chamber where a record dates a chamber's vote; the legislature entity stays for enactment-level records and as a publisher.

**C11. Publisher links.** `publisherId` is set where the printed publisher is the institution whose expression the source is and the name identifies one entity; for "OpenAI", `openai` unless the source is a legal filing. A hosting platform (X, arXiv, LessWrong, GitHub, Hugging Face) is never linked as publisher. Sources linked to one publisher print one form of its name, or one of its dated names; the form printed on the expression and the hosting route are kept in `version`.

**C12. ID prefixes.** Merged IDs are not renamed. New sources use `source-` and new evidence `evidence-`; claim IDs may keep a pack prefix.

## Compute, power and orbit (schema 2.21)

Adopted by the maintainer's decisions of 2026-10-28 on the compute, power and orbit pack
(`review/compute-power-orbit-pack-2026-10-28.md`, questions 1–5 and 11).

- **Infrastructure.** A data-centre site or campus, a spacecraft or a constellation is an
  `infrastructure` entity, distinct from the venture that announces it, with the subtypes
  “Data-centre site”, “Data-centre campus”, “Spacecraft” and “Constellation”; the
  admission also uses “Compute cluster”, “Data-centre programme” and “Designated zone”.
  `location` gives where the sources place it and `operator` who they say operates it.
  Ownership is never inferred from operation.
- **Figures.** `quantity.unit` keeps the source's wording; `quantity.measures` says what a
  figure measures where the source says so, and `not_stated` otherwise. Figures are never
  converted or summed, and a `not_stated` figure is never compared with another.
- **Stated dates.** Targets, deadlines and terms are `statedDates`, kept apart from the
  record's date and shown apart from events. A phrase such as “mid-2027” or “by the end of
  2029” stays as `wording` with the year; it is never coded as a month or quarter.
- **Predicates.** `announced_site`, `announced_plan`, `status_stated` (the stating party's
  account of an infrastructure's or programme's status), `power_agreement`,
  `supply_agreement`, `government_award` (with `awardStage`), `granted_equity_right`,
  `launch_stated`, `filed_application`, `accepted_for_filing` (not an approval),
  `regulator_decision` (dated by the regulator's own record where it was retrieved) and
  `designated_zone`. Announced stays announced: none of them is evidence of construction,
  operation, delivery or payment.
- **Stages and scopes.** `letter_of_intent` and `term_sheet` are transaction stages, with
  the source's words in `stageWording`; `project` and `programme` amount scopes carry the
  stated basis in `scopeNote`.

## AI and biosecurity (schema 2.22)

Adopted by the maintainer's decisions of 2026-10-28 on the AI and biosecurity pack
(`review/ai-bio-pack-2026-10-28.md`, questions 2–5), after the cross-family check of
2026-10-30.

- **Hazard rule.** Every record of this collection stays at the policy and evaluation
  level: what a text requires, what an evaluation measured and what its report states.
  No record carries a method, protocol, agent, acquisition route or screening criterion,
  and where a correction asks for a material limitation it is stated at that level
  without the excluded criterion. A record whose source holds such content says in its
  qualification that the content was read and excluded.
- **`states_evaluation_result`.** A report's own stated result of an evaluation it ran or
  commissioned, with `attributes.evaluation`: what was measured, by what kind of method,
  the result in the report's words, and the caveats the report itself gives. The record
  is the report's statement, never a verified finding: it is not generalised to another
  system, a later version or real-world risk, and a null or limiting result is not
  evidence that no effect exists. It is dated by its report; a report that states no date
  of its own gives an unknown date or a snapshot of the copy served. Naming an evaluation
  category remains `reports_evaluation_of`.
- **`evaluatedSystem`** also belongs to a stated evaluation result, with the version the
  report names. `activityScope` stays with `evaluation_engagement`, which has admitted
  public-body evaluators since schema 2.20.
- **Provision kinds `date` and `standing`.** A date a text states for its own application,
  and the standing a text claims for itself (voluntary or binding). Earlier records that
  used `threshold` or `exception` for these are re-kinded, not re-sourced.
- **Propositions.** The biosecurity arguments take the free code letter D. A proposition
  code is a collection's, not a pack's: a pack's working codes are re-lettered once at
  admission, and the records are renamed with them.

## AI in biology (schema 2.23)

Adopted by the maintainer's decisions of 2026-10-30 on the AI in biology pack
(`review/ai-in-biology-pack-2026-10-30.md`, questions 5 and 6), after the
cross-family check of 2026-10-30.

- **`partnership_announced`.** An organisation announced a collaboration or
  partnership with a named counterparty, as the announcement states it. The record
  keeps `activityStage: announced` and is dated by its announcement (or left
  unknown). It is not evidence that the work was performed, that any payment was
  made or that the arrangement continues. An upfront amount the announcement states
  may be recorded with `transactionStage: announced` and an amount scope the schema
  has; an "up to" or milestone amount stays in the statement and is never an
  `amount`. "Led by" stays in the statement.
- **`award_announced`.** An awarding body announced its decision to award a named
  prize to a person, one record per laureate, dated by the announcement. The citation
  is the body's own wording, quoted in the statement and evidence; the record is not a
  Selekoa assessment of the work and does not attribute the work to the laureate
  alone. No amount is recorded.
- **Documents without version metadata.** Papers, releases and pages of this pack are
  documents without `documentVersion`: each is dated by its expression's
  `publicationDate`, and a stated provision is dated by one of those dates. Where a
  served page displays a later date than its original-period capture, the capture is
  recorded as a source of its own and dates the record; the served page's date is
  given in the notes.

## Key papers (schema 2.24 and 2.25)

Adopted by the maintainer's decisions of 2026-10-28 on the key papers pack
(`review/key-papers-pack-2026-10-28.md`, questions 1–8), after the cross-family check
and its adjudication of 2026-10-31.

- **Works and versions.** A paper is one work-level document (subtype "Research paper",
  or the closed list's kind for a book, a technical report or guidance). Each version is
  a source with `documentId`: the arXiv abstract page with its submission history, the
  version read, and each conference or journal version, dated at the precision of its own
  source. A version known only from Crossref is dated by year. A citation to the work does
  not identify which version was read.
- **Authors as printed.** The version read keeps its byline as printed in the source's
  `authors`, including credited names without a person record. A person record is made
  only for a name printed identically on two or more of the pack's papers; variant
  printed forms are never merged without a source that identifies the person. A
  collective byline ("OpenAI", "DeepSeek-AI") is recorded as printed, without individual
  authorship records.
- **`states_contribution`** (schema 2.24). A document's own description of its
  contribution, quoted from the version the record names and dated by that version; an
  undated version gives an unknown date. It is explicit and supported, never an
  assessment. `attributes.priorityClaim` flags a passage that contains the document's own
  claim of priority or novelty; the claim is the document's.
- **`credits_work`** (schema 2.25). A dataset document's own sentence attributing an
  argument, concept, term, finding or approach to another work, with
  `attributes.attribution`: `builds_on`, `attributes_term`, `summarises` or
  `attributes_and_disputes`. It is the citing document's claim, explicit and supported,
  resting on a supporting primary passage of the citing document. It is not evidence that
  the cited work originated the idea, that the attribution is accurate, or of influence;
  a citation alone stays a `cites` record.

## Families of methods and their names (schema 2.26)

Adopted by the maintainer's decisions of 2026-10-30 on the technical history pack
(`review/technical-history-pack-2026-10-29.md`, questions 1, 4, 8 and 10), with the
adjudication of the cross-family check of 2026-10-31.

- **Naming concepts.** A family of methods or a name (term) is a concept with an
  `entity.naming` block: its kind (`family` or `term`), the one criterion naming records
  are classified against, and its usual names. A naming concept is not a proposition: a
  naming record says that a text uses a name, not that it argues anything.
- **`uses_term`.** A document uses a name for the concept, with `attributes.naming`: the
  string as printed, its `sense` (`meets` the criterion, `other-sense`, or `unverified`
  where only an indexed title was read), its `role` (`use` or `earliest-located`), the
  register, whether the text or only an indexed title was `reading`, and, as for
  propositions, a `claimed` date that does not date the wording and the date from which
  the wording is `attested` where it survives only in a later copy.
- **Earliest located use.** One record per naming concept holds `earliest-located`,
  decided by the date of its wording (the attested date where there is one); no use that
  meets the criterion may be dated definitely before it. The role can be withheld, with
  a reason that names the leads that would decide it (`naming.withheld`, the rule of
  schema 2.16); no record then holds it. Earliest located never means first, and the
  order of uses establishes no influence.
- **Defining statements.** A `discusses` record of a naming concept may carry
  `attributes.technical.kind`: `definition`, `description` (a system's own description),
  `assessment` or `method`. It says what a text says a family is, never where it began.
- **Attributed credits.** `explicitly_credits` may name a literal actor, for a person the
  source names who has no record of their own.
- **Statements dated by their text.** A stated statement (`states_provision` of kind
  `statement`, schema 2.20) about a match, release or result is dated by the text that
  states it; the date of what it reports stays in the statement and the note, and a date
  from a later account is labelled as claimed.

## Model-card cells (schema 2.30)

Schema 2.30 adds the model-card questions for the collection "Model cards compared", admitted on 2026-11-04 from the candidate pack in `research/model-cards/`. A card question is Selekoa's question put to every compared system card, model card or safety report; the sixteen identifiers (`MC.Q01` to `MC.Q16`) and labels are in `src/domain/model-cards.ts`, and each question's wording and criterion in the collection definition `src/reading/model-cards.ts`. Card questions are a set of their own: a card is a document with an exact expression, not a framework edition, and no card question is a framework comparison question.

- **Stated cell.** `states_provision`, explicit and supported, on the card's document, named by the question's label, with `attributes.provision = { kind: 'disclosure', key: 'model-card-q01', facet: { id: 'MC.Q01', status } }`. `status` is `stated` or `partly`, as the pack's legend defines them. The cell rests on supporting primary passages of the card, each quoted in at most 50 words, or paraphrased with its locator where the card's quotation limit would be exceeded (maintainer decision 12a of 2026-11-03).
- **Recorded absence.** `provision_not_found`, inferred, with no status. Its premises are the sections read, the search terms and every passage set aside with the reason, and its evidence gives that scope of the card.
- **Dates.** A cell is dated by a publication or revision date of the card's expression or version, as the card prints it. A card that prints no date of its own gives its cells an unknown date; a repository commit date is not a card date.
- **Not applicable.** A question that does not arise for a card (the framework questions, for a card that predates every framework edition of its developer in the dataset) has no record and is listed with its reason in the collection definition.
- Validation rejects a card question on a record that is not a provision claim, on a subject without an exact expression, with another kind, key or label, with parties or a computed date, with the status `recorded`, or a second cell for the same card and question; and it rejects the `disclosure` kind or a `model-card-` key on any other record. Card cells are not framework comparison cells and do not appear in the framework comparison.

A cell records what the card states, as the developer's own account: not that an evaluation was run as described, that a safeguard works, or that a finding is independent. A shared question does not make two cards' answers equivalent, and cells are never counted, scored or ranked.

## Law cells (schema 2.31)

Schema 2.31 adds the law questions for the collection "Laws compared", admitted on 2026-11-05 from the candidate pack in `research/laws-compared/`. A law question is Selekoa's question put to every compared binding instrument that addresses developers or providers of frontier or general-purpose AI models; the fifteen identifiers (`L.Q01` to `L.Q15`), labels and provision kinds are in `src/domain/law-questions.ts`, and each question's wording and criterion in the collection definition `src/reading/laws-compared.ts`. The identifiers and keys cannot collide with the framework comparison's (`D1.cbrn`…, `comparison-d1-cbrn`…) or the card questions'.

- **Columns are instruments.** A column of the collection is one document family; its texts are versions of that family. New York's RAISE Act as signed (Chapter 699 of 2025) and as amended (Chapter 96 of 2026) are one column with two texts, the amended one shown by default. Every other column has one text. Each column names the records its standing rests on (`standingClaimIds`), and the collection groups columns, the revoked and rescission-announced texts last.
- **Stated cell.** `states_provision`, explicit and supported, on a versioned instrument text, named by the question's label, with `attributes.provision = { kind, key: 'comparison-law-q01', facet: { id: 'L.Q01', status } }`. The kind is the question's: `threshold` (Q02), `required_action` (Q03, Q05, Q06, Q08, Q09), `reporting` (Q07), `date` (Q10–Q12), `decision_authority` (Q14) and `statement` (Q01, Q04, Q13, Q15). A cell rests on supporting primary passages, quoted in at most 50 words from the text or a source it is read with (an amending regulation, the official record of its adoption). Where a quotation would pass the source's limit, or the source's length is unknown, the passage is paraphrased with its locator and the cell is marked `paraphrased: true`.
- **Translation.** A quotation in another language keeps the original in `passage` and Selekoa's working translation in `translation`; the translation is not verified by a person.
- **Recorded absence.** `provision_not_found`, inferred, with no status; its premises are the criterion, the sections read, the terms searched and every passage set aside with its reason, and its evidence gives that scope of the text.
- **Dates.** A cell is dated by a date of its text's version (publication, effective or revision), or is undated when the version has none. From schema 2.34 the version's date of issue may be labelled `signature` where it is a signature, approval or order date, or carry no kind where the text shows a date of issue but not its kind (the Chinese labelling measures). A computed date stays on its own record: New York Chapter 699's Q11 cites the effect rule admitted with its computed date (schema 2.19) instead of a second record (`cited` in the collection).
- **Not applicable.** A question that does not arise (publication of a framework the text does not require) has no record and is listed with its reason in the collection definition.
- Validation rejects a law question on a record that is not a provision claim, on a text without a version, with another kind, key or label, with parties or a computed date, a paraphrase without the mark or the mark without a paraphrase, or a second cell for the same text and question; it rejects a `comparison-law-` key or the paraphrase mark on any other record, and a translation beside a paraphrase or an English quotation. Law cells do not appear in the framework comparison, document histories or the frameworks-and-law page.

A cell records what a text requires of the parties it defines: not whether any developer falls within them, or complied. Cells are never counted, scored or ranked.

## Release-terms cells (schema 2.36)

Schema 2.36 adds the release-terms questions for the collection "Model release terms compared", admitted on 2026-11-24 from Pack 1 of `research/model-release-terms/`. A release-terms question is Selekoa's question put to every text under which a developer releases or offers a model: a model licence, a usage policy, or a developer's statement that qualifies a policy for named users such as government or defence users. The nineteen identifiers (`RT.Q01` to `RT.Q19`), labels, provision kinds and the kinds of text each applies to are in `src/domain/release-terms-questions.ts`; each question's wording, criterion and reason where it does not apply are in the collection definition `src/reading/release-terms.ts`. The identifiers and keys (`comparison-terms-q01`…) cannot collide with the framework comparison's, the card questions' or the law questions'.

- **Columns are document families.** A column is one developer's licence, policy or set of statements; its texts are the family's editions, oldest first, each a versioned document (subtype `Usage policy` for a policy). Publication, replacement and stated or compared changes between editions are ordinary `published`, `supersedes_document` and `changes_from` records.
- **Cells.** As law cells: a stated cell is explicit and supported and rests on supporting primary passages of the text, quoted in at most 50 words or paraphrased with its locator (`paraphrased: true`); a recorded absence is inferred, with the criterion, the scope read, the terms searched and every passage set aside as premises. A cell is dated by a date of its text's version.
- **Applicability.** A question is put only to the kinds of text it applies to: questions on rights granted, thresholds, attribution, passing terms on, derivatives and the incorporated policy concern licences only; a statement is put the edition date, weapons, military use, surveillance, government users and changes to the terms. A question that does not apply has no record.
- **Read with a policy.** A licence cell may rest on the usage-policy edition the licence incorporates by reference, named in `attributes.provision.readWith`; validation requires that edition to be a versioned usage policy with an exact expression, and the cell to cite one of its passages. The policy edition is also its own column.
- Validation rejects a release-terms question on a record that is not a provision claim, on a text without a version or of a kind the question does not apply to, with another kind, key or label, with parties or a computed date, a paraphrase without the mark or the mark without a paraphrase, a passage from a text other than its own or the policy it is read with, or a second cell for the same text and question; it rejects a `comparison-terms-` key or `readWith` on any other record. Release-terms cells do not appear in document histories, commitments, the frameworks-and-law page or question starters; a text's page lists them with its other records.

- **Licences (Pack 2, 2026-11-27).** A licence is a versioned document of subtype `Licence`, put all nineteen questions. A licence already in the dataset gains version metadata under its own ID; its earlier provision records are then dated by the edition's own dates. A standard licence text that prints no date and has none recorded (the MIT and CC BY-NC 4.0 texts) is versioned without a date, and its cells are undated; this is the one version allowed no date. A release under a standard licence is the developer's own file or model card naming it: a document of the developer with its `published` record, not a relation to the licence text.
- **Cited cells.** Where a claim admitted before these questions already records the term a cell asks about (a `states_provision` statement of the same text), the collection cites that claim (`cited` in `src/reading/release-terms-frame.ts`, with the cell's status) instead of a second record, as Laws compared does.

A cell records what a text says it permits or forbids: not that the developer enforces it, that any user complied, or that a separate contract does not vary it. A statement about government users is the developer's account, not evidence of a contract. Cells are never counted, scored or ranked.

## Reuse basis on sources (schema 2.37)

Schema 2.37 (2026-11-26) adds an optional `reuse.basis` to a source: the ground on which the quotation word limits of the editorial policy do not apply to it (public-domain texts, maintainer decision of 2026-11-23). `kind` is `official_text` (legislation, regulations, court decisions and other official texts that the issuing jurisdiction's own law excludes from copyright), `term_expired` (a work whose copyright term has expired) or `eu_reuse_decision` (EU legislation and other official EU documents whose reuse with acknowledgement Commission Decision 2011/833/EU permits; a reuse permission, not the public domain); `rule` names the provision or rule, or gives the dates on which the term expired.

- **Validation.** The per-quote cap of 50 words and the per-document limit apply to every quotation whose source has no basis, as before. A quotation from a source with a basis is exempt from both, and meets the 50-word requirement of a stated law, release-terms, model-card or framework provision cell. A basis of kind `eu_reuse_decision` must name Decision 2011/833/EU.
- **What a basis does not cover.** Annotations, commentary, translations, consolidated editions and summaries published by others keep their own rights: a source that is such a work has no basis, even where the text it reproduces has one. The 700-character cap on an evidence passage is unchanged.
- **Recording.** A basis is recorded only where it is clear from the source itself and the policy's list; borderline sources keep the limits and are listed in `review/quotation-basis-and-i22-2026-11-26.md`. Not legal advice.

## Prediction records (schema 2.32)

Schema 2.32 adds `states_prediction` for the collection "Predictions on record", admitted on 2026-11-05 from the candidate pack in `research/predictions/` under the maintainer's decisions (review note `review/predictions-pack-2026-11-02.md`). The enumerations are in `src/domain/prediction-fields.ts`.

- **Subject and object.** The subject is the document that states the prediction; the object is the predicted event as a literal, in the document's words (`event.type: quote`) or as a labelled paraphrase with a note (`paraphrase`), where the quoted sentence refers back to it.
- **Date.** The record is dated by the document (`time.kind: event`). The target lives only in the horizon. A later report of an earlier estimate is `retrospective`, dated by the report; wording known only from a later copy or a live page carries `attested`.
- **Horizon.** As worded (`asStated`, with the quoted `words`). Printed years are stored only for `absolute` and `quantile` horizons and only where printed; a relative horizon ("in about fifty years' time") keeps its amount, unit and starting point and is never converted to a year. A horizon may count from a dated `occasion` (an address, a poll) instead of the document's date. Several probabilities or dates in one record are `points`, each with its own horizon.
- **Predictor and form.** A survey's figure belongs to the survey (`expert-survey`, predictor kind `survey`); a platform figure belongs to the platform and is read only from a dated `capture`; a bet names its parties and stakes; a text's report of other people's predictions is a `reported-statement` with the reporting author as `reporter`; its predictor is unnamed, or, from schema 2.35, the person the text quotes. A statement that reads as a forecast or an aim is marked `mode: forecast-or-aim`.
- **Resolution.** `supported` means only that the document states the prediction. A record is `contested` or `unresolved` only with a documentary `dispute` about wording, attribution or version. There is no outcome field, and no record says whether a prediction came true.
- Validation requires the event's, horizon's, probability's and confidence's words in a quoted passage of the record (or in the quoted words of a labelled paraphrase), years printed in the horizon and its passages, the form's own fields and no others, and no fulfilment, ranking or priority words outside quotation marks in the record's own text.

Prediction records are never counted by outcome, scored, ranked or combined.

## Voice and institutional statements (schema 2.33)

Schema 2.33 adds `attributes.thought.voice` for the collection "AI and money", admitted on 2026-11-06 from the candidate pack in `research/ai-money/` under the maintainer's decisions (`review/decisions/ai-money.md`, answers of 2026-11-03 and 2026-11-04).

- **Voice.** An `institution` text is the authority's own. An `official` text (speech, remarks, testimony) is the speaker's, attributed to the speaker and the office as published, with any views disclaimer as a context evidence row; it is never the institution's policy unless the institution's own text says so. A `staff` text is its authors', under its series disclaimer. A `committee` report is the committee's. Every proposition record of a text gives the same voice.
- **Earliest located across voices.** One earliest located record per proposition, by the date of its wording among texts of every voice; the earliest located institutional text is derived on the collection's page, never stored as a role. A relay (a report of others' views) never holds earliest located, and its date does not decide which text does.
- **Institutional events.** An authority's statement that its own work is done or under way is a `status_stated` record (public body → literal, dated by the statement); work stated as under way says so in its literal and is never recorded as completed. An announced plan is `announced_plan`. Neither is evidence that the work was carried out.
- **Launch by a public body.** `launched` may have a public body as subject or object, for a government's stated launch of an institute.
