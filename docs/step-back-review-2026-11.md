# Step-back review, November 2026

A reading of the live site (selekoa.org, dataset v0.33.1) on 2026-11-15 as three readers, checked against the next-phase priorities in [positioning](project-positioning.md) and the [roadmap](roadmap.md), ending in one recommended project. This is backlog item H8. Nothing here changes data, the backlog or the roadmap. Counts are as read on the live site or computed from `data/claims.json` on that day, and are used only where the argument needs them.

## Recommendation

**Next project: "People and labs", a reading page and entry points over the lab-genealogy records.** About a quarter of the admitted claims have no reading page: key papers (about 980 claims), lab genealogy 1 and 2 (about 730) and technical history (about 190). Of these, lab genealogy is what a journalist or historian looks for first (who founded, led, joined and left which lab, and what reason they stated), and today it can be reached only one person or one dossier at a time. The project needs no new research and no Codex audit, so Codex is free in parallel to do the retrieval that the China project needs.

**Then, in order:**

1. The schema decision sitting (D1, D2, D3, D9, D20) and its minor release. Small session; the cost is the maintainer's sitting.
2. Chinese frontier-AI institutional history, as a scoped pack with a question, not R10's list of leads. It lands on the people-and-labs page built first.
3. Guide to the risk debate (R2) with starters per proposition; then Kinds of AI (I2 with R3).

Model cards packs 6 and later should not take the Claude slot. If they continue, Codex prepares them and Claude checks (H9).

The weak point of the site is not the size or quality of the corpus. It is that the newest and best pages are not offered on the start page, that people, documents and topics are poor entry points, and that large admitted collections are invisible. Positioning already says that corpus growth must not substitute for a usable product; three of the four candidate projects are corpus growth.

## What the three readers found

### A historian of AI governance

Start page → Governance → Compare frameworks, Laws compared, the document histories, OpenAI's control structure. Citable material in under two minutes: a cell with its quotation, page and edition; a CSV of every cell; an edition's dates and what replaced it. This path is the best on the site.

- The hub's nine blocks are each clear, but the hub gives no order of reading. The three comparison tools, two guided readings, one research question and one document history overlap (frameworks appear in five of them), and the difference between "guided reading" and "research question" is not evident from the labels.
- The start page does not mention Model cards compared or Laws compared at all. "Ways in" still lists the tools of 2026-11-01.
- Compare frameworks rendered without its stylesheet for a moment on first load (crowded text, sideways page scroll), then corrected itself. Seen once.
- Thin: Google DeepMind and xAI in the control timelines (known, I17). No "commitments by developer" (known, I15).

### A journalist covering a frontier lab

Tried a person (Mira Murati) and a lab (OpenAI, DeepSeek).

- Search for "Murati" returns 36 records: claims first, then passages, sources, and the person page last. The filter panel is open by default and pushes results off the first screen. The reader wants the person page first.
- The person page is good once reached: dated path, snapshot and announcement marks, "What this record cannot tell you", a starter download. But it says "Appears in: No collection holds a record about this person yet", which reads as "nothing here" on a page with eight records. Liang Wenfeng's page says the same.
- A claim page (`/claim/…`) puts the statement in the main column and everything citable (quotation, locator, source, archived copy, "Cite the original source") in a narrow side panel. The main column is otherwise empty and says "No collection page holds this claim".
- There is no way to ask the question a reporter has: who left OpenAI in 2024, where is each next recorded, who founded Thinking Machines Lab and where had they been. The records exist. The OpenAI dossier lists them year by year among about 750 claims; nothing lists departures, arrivals or founders across labs.
- People A–Z is 516 bare names: no role, organisation or number of records, no filter.
- DeepSeek's dossier is a short chronology (68 claims, 20 sources); its founder's page has three claims. The Chinese dossiers are honest about limits but give a reporter little.

### A PhD student starting on the AI risk debate

Start page → "Which texts argue for and against catastrophic risk from advanced AI?" → the risk-debate collection.

- The content is the strongest for this reader: each proposition has a criterion, its earliest located text, the earliest contesting text, the earliest use of the name and the most developed statement, then dated records with document pages. R02 (instrumental convergence) gives a reading list in one screen.
- Getting to it is slow. The page opens with a 100-word question and a 150-word method paragraph, then "How we searched", before any proposition. At phone width the first proposition starts about 3,500 px down and the page is about 105,000 px long.
- Ideas & debates lists ten collections with near-identical descriptions ("N propositions… Each proposition names its earliest located text. The page can be downloaded…"). Nothing says where to start, or how the superintelligence, risk-debate, Yudkowsky and machine-succession collections differ. A guide (R2) is what this reader lacks.
- The research starter works (Markdown, JSON, BibTeX, RIS, CSL-JSON) and is well ordered: original sources first. But it is one file for the whole collection (about 850 KB of Markdown for the risk debate). There is no starter for one proposition, which is the unit a student cites.
- The starter still opens "A machine-proposed starting point" and "A machine proposed the selection", wording the decision of 2026-11-01 removed from pages.
- The timeline strip under each proposition runs 1863–2026 for every proposition, so R02's records (1996–2026) sit in its last tenth.
- One headline and record give "Self-Aware Systems (author-hosted copy)" where a reader expects the author (Omohundro).

### Other pages

- **Predictions on record:** legible, with CSV. The table sits in a column about 435 px wide and scrolls sideways while the empty inspection panel holds the right 40% of the page.
- **AI and money, Antecedent texts:** same shape as the other proposition pages, same long preamble. AI and money has a CSV; other proposition pages have only the starter.
- **About & method:** complete and plain; "How to cite" answers the citing question. The start page's "What is not covered →" lands at the top of About, not at that section.
- **Phone (375 px):** no sideways page scroll on the start page, Model cards compared or the risk debate. The comparison switches to "One question", which works. Length of collection pages is the problem (known, I6).
- **Unknown addresses** open the explorer with a notice. Guessable addresses (`/compare/laws`, `/predictions`, `/years/2023`) do so too.
- Not checked: the explorer's own exports, the map, print, a screen reader.

## Against the next-phase priorities

| Priority                                                                  | Verdict                     | Why                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Polished, immediately legible public experience                        | Partly met                  | The start page states purpose, method and limits in one screen, and the hubs are plain. It falls short where the newest tools are missing from the start page, where collection pages put method before content, on the claim page, and for the quarter of claims with no reading page. |
| 2. Entry points beyond institutions: people, topics, documents, questions | Falls short                 | People: a bare list, and search ranks the person last. Documents: no index found from the menus; a document page is reached through search or a collection. Topics: only the explorer's topic buttons. Questions: about ten on the start page, one research-question page.              |
| 3. Deep flagship paths, especially governance                             | Met                         | Document histories, three comparisons, the edition guide, frameworks and law, control timelines. This is the part to show first to anyone.                                                                                                                                              |
| 4. Exportable research starters                                           | Partly met                  | Starters with passages, qualifications and five citation formats exist on proposition, document-history and person pages; comparisons have CSV. Missing: a starter per proposition or per question, a Markdown starter for comparisons (I13), current wording.                          |
| 5. Corpus growth after these are useful                                   | Running ahead of 1, 2 and 4 | Five collections were added in two weeks; three earlier ones still have no page.                                                                                                                                                                                                        |

## The candidates weighed

Assumption: one big Claude session at a time, Codex in parallel.

### (a) Chinese frontier-AI institutional history (R10)

- **Reader gains:** depth where the site is thin and where a spine is promised. As R10 is written (deep-synthesis batches, legal names, earlier rounds, quotations from captures) the gain is mostly more rows in short chronologies.
- **Cost:** large. Two or three Claude sessions (pack, adjudication, admission with page), one Codex blind audit, Codex retrieval of captures. Decisions: D6 first, and a scope choice.
- **Risks:** Chinese passages are checked by machine translation only; retrieval fails often (GB 45438-2025 was not retrieved); without a question and a page the new records are as hard to reach as the present ones.
- **Depends on:** a page where people and founding records can be read across labs; D6; Codex retrieval done beforehand.
- **Verdict:** second big project, after the entry points, and rescoped (see "Sequence").

### (b) Schema decision sitting (D1, D2, D3, D9, D20)

- **Reader gains:** about 80 held records released (27 citation links to persons, 7 statements by executives, 5 technical-history records, 25 provisions on undated pages) and an honest "read from an archive capture" mark. Diffuse; no reader will notice a single page change, except person pages of the seven executives.
- **Cost:** one small Claude session and one minor release. No Codex audit of substance: the records were checked in their packs. The real cost is the maintainer's sitting: D3 has six questions that need judgement.
- **Risks:** a schema change reaches the released format; several changes in one release is cheaper than several releases.
- **Depends on:** the maintainer's time only.
- **Verdict:** do it next after the main project, or beside it if the maintainer answers early. It must not take the big slot.

### (c) Model cards packs 6 and later (41 of 91 cards left)

- **Reader gains:** completeness of a table that already works with 50 cards. Each further card adds less than the first fifty did.
- **Cost:** the highest Codex load of the four: about five packs, each with a blind audit and an adjudication. No new decisions.
- **Risks:** the blind audit of v0.33.0 found material errors in two newly admitted card cells, and the same pattern in a third card. Continuing at speed repeats that.
- **Verdict:** not in the Claude slot. If wanted, Codex prepares and Claude checks with bounded briefs (needs H9).

### (d) Reader guides: R2 risk debate, R3 kinds of AI (with I2), R4 AI in biology

- **Reader gains:** R2 is what the PhD reader lacked: an order of reading across four overlapping collections. R3 with I2 makes about 190 invisible claims visible. R4 serves the smallest collections.
- **Cost:** one Claude session each, no Codex. R3 needs the I2 page in the same session. R4 waits on D9, D10 and I16.
- **Risks:** a guide adds connecting text, which the editorial policy keeps apart from records; the edition and compute guides are the template.
- **Verdict:** R2 third in the sequence, with starters per proposition. R3 with I2 after it. R4 later.

### (e) What the reading showed matters more: entry points over what is already admitted

- **Reader gains:** the journalist's question answered; person pages stop being dead ends; about 730 claims get a page; search and the people index become usable ways in.
- **Cost:** one large Claude session (interface, one minor release to register the collection). No research, no Codex audit. Two decisions need judgement (below).
- **Risks:** a "who went where" page invites reading two records as a move. The page must list records, never computed moves (see scope).
- **Verdict:** the recommendation.

## The recommended project in detail

**Working title:** People and labs (reader-facing title is a decision below).

**Question the page answers:** for each laboratory in the lab-genealogy records, who is credited as a founder, who is recorded in which leading role and when, whose joining and whose departure was announced, and what reason the person or the organisation stated.

### Deliverables

1. **A collection definition** for the lab-genealogy records (packs 1 and 2) in `src/reading`, registered as a release collection. No new records, no schema change.
2. **A reading page** in Institutions & people, one section per laboratory family (a parent with its units, as the pack defines them, so a move inside a family is not shown as a move between labs):
   - founders as credited, each with the source of the credit;
   - leading roles as dated snapshots, in date order;
   - joinings announced and departures announced, in date order, each one record with its marks (announced, rests on reporting, read through a relay);
   - stated reasons, collapsed, always with who stated them and where;
   - "what these records cannot tell you", as on person pages.
3. **A cross-lab list by year:** every announced departure and joining in date order with a lab filter. Each row is one record. A person's "next recorded organisation" may be shown only as "next dated record: …", linked, with the gap in dates visible; never the word "moved" and never an arrow between two labs.
4. **Exports:** a CSV of the page's rows, built from the same data as the page with a test that they match, and a research starter per laboratory.
5. **People index:** each name with its count of records and, where a record gives one, the latest dated role with its date; a filter by name and by organisation. No ranking and no "current" wording.
6. **Person and claim pages:** "Appears in" lists the dossiers and the new page; the "No collection holds…" line appears only when nothing does.
7. **Search:** matching people, organisations and documents listed first; filters closed by default.
8. **Entry points:** a block on the Institutions & people hub, a "Ways in" line on the start page (within the start-page budget; measure first), a "People and founding" link from each lab dossier.
9. **Release:** one minor release; review record; `pnpm check`, `pnpm check:privacy`, the browser suite, a look at the live-like preview at 375 px and 1,440 px, and the console.

Out of scope: new people or records, the D4 held records (they join after their own decision), key papers and kinds-of-AI pages, the map.

### Codex in parallel (no audit of this project's data is needed)

- **A blind reader test** of the preview once the page exists: five reporter's questions ("who is recorded as leaving OpenAI in 2024, and where is each next recorded?"), answered from the page alone, with every place where the page let a move, a tenure or a reason be read that no record states. This is the one audit point that matters for this project.
- **Retrieval for the China pack,** so it can start without waiting: the Chinese texts of the Beijing AI Principles, the Yi agreement and SenseNova 5.0 from captures; CAC deep-synthesis batches 2–17; the July 2025 safety commitment framework and later AIIA signatories; the text of GB 45438-2025; company filings naming heads of Chinese developers (D13).
- **Leftovers that need the archive or a library:** D14, D29.

### Decisions needed up front

| #   | Decision                                                                                                                                          | Recommendation                                                                                         | Kind                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------ |
| 1   | Do this project next, before China                                                                                                                | Yes                                                                                                    | Needs your judgement           |
| 2   | May the page show a person's next dated record at another organisation beside a departure, labelled "next dated record", with no "moved" wording? | Yes, with the dates and the gap shown; otherwise the page cannot answer the reporter's question        | Needs your judgement           |
| 3   | Reader-facing title                                                                                                                               | "People and labs: founders, roles, arrivals and departures". Not "Who went where", which asserts moves | Quick: OK the recommendation   |
| 4   | Placement                                                                                                                                         | Institutions & people hub, above People A–Z; one line in "Ways in"                                     | Quick: OK the recommendation   |
| 5   | People index shows the latest dated role                                                                                                          | Yes, with its date and never as "current"                                                              | Quick: OK the recommendation   |
| 6   | Search lists people, organisations and documents before claims; filters closed by default                                                         | Yes                                                                                                    | Quick: OK the recommendation   |
| 7   | Register lab genealogy as a release collection (a minor release)                                                                                  | Yes                                                                                                    | Quick: OK the recommendation   |
| 8   | D4 (27 held lab-genealogy records, questions 1–9)                                                                                                 | Not needed to start; answer when convenient and they join in a patch                                   | Needs your judgement, can wait |

## Sequence after it

1. **Schema sitting and minor release** (D1, D2, D3, D9, D20). All five need the maintainer; D1, D2, D9 and D20 are "Quick: OK the recommendation" as the backlog states them, D3 "Needs your judgement". The seven executive statements then appear on person pages that the first project has made reachable.
2. **China, pack IV, with a question.** Proposed scope: for the 14 laboratories already in the records, founders and heads from filings and institutional pages (D13), founding and legal entities, and each laboratory's own statements about safety and governance in the original Chinese; plus the deep-synthesis lists as dated listings. It lands in the people-and-labs page and the dossiers. Up front: D6 (needs judgement), the scope (needs judgement), Codex retrieval done. One Codex blind audit, with Chinese passages read in the original by the checking family.
3. **Guide to the risk debate (R2)** with a starter per proposition and the preamble of proposition pages moved below the propositions. Then **Kinds of AI (I2 with R3)**. Key papers (I3) follows when a page budget allows.

Model cards 6 and later, Korea's AI Basic Act and R12 stay parked unless Codex prepares them.

## Small reader-facing fixes, in priority order

Each is S and can run as a routine follow-up. Items 2, 3 and 13 are inside the recommended project and listed here in case it is delayed.

1. **Start page:** add Model cards compared, Laws compared, Predictions on record and AI and money to "Ways in" or the hub teasers; measure the start-page budget first.
2. **Search:** list matching people, organisations and documents before claims; close the filter panel by default.
3. **Person and claim pages:** replace "No collection holds a record about this person yet" and "No collection page holds this claim" with links to the dossiers that hold the records, or show nothing.
4. **Claim page:** put the quotation, locator, source and archived copy in the main column of `/claim/…`; keep the panel for inspection from other pages.
5. **Proposition pages:** move "How we searched" below the propositions, or collapse it, so the first proposition is on the first screen (with I6).
6. **Start page:** "What is not covered →" should open About at "Not yet covered".
7. **Research starters:** the opening lines "A machine-proposed starting point" and "A machine proposed the selection" predate the wording decision of 2026-11-01. Decide whether exports follow the pages (decision, then S).
8. **Proposition timeline strip:** use the proposition's own date range, or mark the break, instead of 1863–2026 on every strip.
9. **Predictions on record:** give the table the page width; the legend's label column wraps unevenly.
10. **Ideas & debates hub:** one distinguishing sentence per collection in place of the repeated boilerplate, and a "start here" line.
11. **Byline display:** "Self-Aware Systems (author-hosted copy) · The Basic AI Drives" in the risk debate (R02) shows a host where the author is expected. Check whether it is the display rule or the source record; no data edit without a decision.
12. **Comparison pages:** the route's stylesheet arrived after first paint once on Compare frameworks. Confirm and, if real, load it with the page.
13. **People A–Z:** show a record count per person (in the project above in full).
14. **Guessable addresses:** redirect `/compare/laws`, `/predictions` and `/years/<year>` to their pages.
15. **Governance hub:** say in one line each how "guided reading" and "research question" differ, or use one label.

## Decisions for the maintainer, in one place

- Recommended project: decisions 1–8 above (two need judgement now: 1 and 2).
- Schema sitting: D1, D2, D3, D9, D20, whenever a sitting is possible; it does not block the project.
- H9 (Codex as preparing family): needed only if model cards continue.
- Starter wording (small fix 7): quick.
- For China, later: D6 and the pack's scope.
- The wider proposals W1 to W10 below, each marked; none blocks the recommended project.

## Wider step back

Added at the maintainer's request, apart from the recommendation above. These are proposals only; nothing in AGENTS.md, the editorial policy, the style guide, positioning, the backlog or the roadmap is changed here. Each rests on what the reading and the repository show; where the evidence is thin, that is said.

What should not change: one claim per record with its passage and locator; "earliest located", never "first"; announced kept apart from realised; no inferred affiliation, influence or ideology; the blind-first check by another model family for headlines and comparison cells. These are what make a record citable, and no reader path got worse because of them.

### W1. Nobody outside has been watched using the site

- **What changes:** before the second big project, three to five outside readers (a governance researcher, a reporter, a doctoral student) each try one task while the maintainer or a transcript records where they stop. Every later project brief names its reader and the question that reader brings. Add one line to the operating rhythm: read the analytics once a month (which pages are entered, which are left at once).
- **Why:** version 1.0 is defined by outside users, yet every usability record so far, this one included, is a machine playing a reader. Machines read 100,000 px pages without complaint. The order of work has been set by the maintainer's interest and by machine reader tests, and neither tells whether anyone needs a given collection.
- **Cost:** a few hours of the maintainer's time; no session cost.
- **Risk:** outreach touches the pseudonymity constraint; a handful of readers can mislead.
- **Needs your judgement.**

### W2. Say which of two projects Selekoa is

- **What changes:** positioning states one of two things. Either (a) Selekoa is a research base organised by three spines, and a new collection must deepen one of them; or (b) Selekoa is one researcher's rigorous, sourced notebook on machine intelligence, the hubs are shelves, and collections follow curiosity. About already says (b) to readers ("the selection is partly arbitrary"); positioning, the vision and AGENTS.md say (a) to sessions.
- **Why:** practice is (b). Of the five collections added in November, two deepen governance; AI and money, Antecedent texts and Predictions do not deepen a spine, and compute in orbit and AI in biology sit under "Ideas & debates" because their records are propositions, not because a reader would look there. Meanwhile the one strand named a priority (China) and three admitted collections wait. Both projects are legitimate. Running (b) under the rules of (a) is what produces the queue.
- **My recommendation:** (a) for the Claude slot, with (b) allowed openly as every third project at most.
- **Cost:** a paragraph in positioning and AGENTS.md.
- **Risk:** (a) removes some of what keeps the maintainer interested, which is the project's scarcest input.
- **Needs your judgement.**

### W3. The hubs sort by kind of record; readers arrive with a topic

- **What changes:** keep the three hubs and add topic pages that cut across them, built from existing records with no new research: China (labs, people, governance texts, laws, compute rules), Compute (the guide, orbit arguments, capital records), AI in science, Economics and money. The Institutions hub's long paragraph on China is already a topic page squeezed into a hub.
- **Why:** China is split across three hubs and compute across two. "Topics" is one of the four entry points positioning asks for and the only one with no page at all.
- **Cost:** one interface session after the recommended project; start-page and hub budgets are tight.
- **Risk:** a topic page groups records by proximity, so it must carry the same "grouping implies no relation" line as the dossier groups.
- **Quick: OK the recommendation** (as a later interface project, not now).

### W4. The governance comparisons are a service, and a service needs upkeep

- **What changes:** a standing monthly pass, one bounded session: check each compared framework, card series and law for a new edition or amendment, admit what changed, and publish it on a "What's new" page with a feed (P6). State on each comparison the date it was last checked for new editions.
- **Why:** the comparisons are the part a reporter or policy researcher would return to, and their value decays with every edition they miss. Nothing on the site says how current a table is, and returning readers cannot see what was added. A recurring small session also fits a limited weekly allowance better than large packs.
- **Cost:** one session a month plus a Codex check of changed cells; one interface session for the page and feed.
- **Risk:** this is the "monitoring" the roadmap parks, and a missed month is visible. It commits the project to a rhythm.
- **Needs your judgement.**

### W5. Aim audit effort by record kind, and show the reader which check a record had

- **What changes:** (1) keep the full blind check for headlines, earliest-located roles, absence claims and comparison cells; for mechanical record kinds (credited authorship, listed signatories, dated listings) allow a recorded random sample, widened on any material error. The policy's risk-based wording already permits this, but the pipeline rule ("no pack without a cross-family check") is applied to whole packs. (2) Record per claim whether the other family read it, and show it in the claim panel.
- **Why:** the audits earn their cost where judgement is involved: the audit of v0.33.0 found four material errors, two in model-card cells and two in the stance or headline of a proposition; the sample of 2026-11-05 found none in 100. About a seventh of all claims are authorship credits of key papers, with no page. And the label "Machine-checked" is the same on a record two families read and on one only its preparer read, so the costliest work in the pipeline is invisible to the reader it is done for.
- **Cost:** (1) a paragraph in the policy and the operating guide; (2) a schema field, a backfill from the audit reports and a minor release, one session.
- **Risk:** (1) sampling lets errors through in records nobody finds interesting, until someone does. I have not measured error rates by record kind; that count should precede the change. (2) The backfill may be incomplete for early packs and must say so.
- **Needs your judgement.**

### W6. Decisions arrive faster than they are answered

- **What changes:** a standing rule: a decision that a sheet marks "Quick: OK the recommendation" is applied as recommended if unanswered after seven days, provided it is reversible in a patch release, changes no schema and touches no headline or earliest-located role. Each is listed in the next answers file as "applied by default" so it can be reversed.
- **Why:** the backlog holds some thirty decision items, several from October; the schema sitting has waited two weeks and holds about 80 records. The maintainer's attention is the scarcest resource, and the present rule spends it equally on a subtype name and on a judgement of substance.
- **Cost:** a paragraph in AGENTS.md and the operating guide.
- **Risk:** it moves authority to the drafting session's recommendation; a wrong default is live until noticed.
- **Needs your judgement.**

### W7. Rules that no longer match practice

- **What changes:**
  1. The operating guide says a task with a data release and an interface change is two sessions; the handover of 2026-11-08 found one session per finished thing cheaper. Make the guide say so.
  2. Positioning's "Boundaries" still calls the repository "pre-release", and the vision still lists Chinese history as a third spine and says no public deployment is authorised. Both predate the launch and the three-hub decision.
  3. `pnpm check:privacy` starts one Git process per tracked file and took several minutes in this session on Windows. Read the index in one call.
  4. AGENTS.md and the operating guide ask for a review record per branch; `review/` now holds about 350 files. Keep admission records and decisions; let interface and wording branches record themselves in the pull request alone.
- **Why:** a session reads these files as binding and acts on the stale version. The record-keeping rule protects data history, which interface branches do not change.
- **Cost:** one short documentation session; item 3 is a few lines.
- **Risk:** item 4 loses history that the public repository, with its fresh history, would otherwise carry.
- **Quick: OK the recommendation** for items 1 to 3. **Needs your judgement** for item 4.

### W8. Content before method on reading pages

- **What changes:** a style-guide rule: on a reading page the first record, row or proposition is on the first screen at laptop width; the page's question is one sentence; method, limits and "how we searched" follow the content or sit behind one line. Claim, evidence and export text keep every qualification, as now.
- **Why:** the decision of 2026-11-01 trimmed caveats on entry pages only. Collection pages still open with 250 to 300 words on what the page does not claim, and the Ideas & debates hub repeats one boilerplate sentence ten times. The precision is right; its position costs the reader the first screen on every visit.
- **Cost:** a paragraph in the style guide and one interface session across the collection templates.
- **Risk:** a reader who stops at the first record misses a limit; the banner and the claim panel still carry it.
- **Quick: OK the recommendation.**

### W9. The corpus may be more useful to tools than the pages are to people

- **What changes:** bring forward the agreed read-only access for language-model tools, in its cheapest form: a small package that reads a pinned release ZIP locally and answers searches over claims, evidence and document histories, with record IDs and source locators in every answer. No server, no hosting, no account.
- **Why:** the direction of 2026-10-04 orders this after the dataset release and new spines; the release exists, and there are more records than pages to read them on. A doctoral student is as likely to ask an assistant as to scroll a 100,000 px page, and the corpus is unusually well shaped for that: stable IDs, quoted passages, explicit limits. It is also a second route to the outside users that 1.0 requires.
- **Cost:** one large session; upkeep at each schema change.
- **Risk:** it is infrastructure, which positioning warns against without a concrete need. An assistant can restate a qualified record without its qualification, which the pages prevent and a tool cannot. I would do it only after W1 shows whether such readers exist.
- **Needs your judgement.**

### W10. A reader should be able to report an error from the record

- **What changes:** "Report an error in this record" in the claim panel: a mail link to the published contact address with the claim ID and the release in the subject.
- **Why:** the editorial policy lists user-reported errors as a review trigger, and the only route is an address at the foot of About. For a machine-built corpus, outside corrections are the cheapest human review available.
- **Cost:** small, inside any interface session.
- **Risk:** mail volume, and outbound mail from the project address is not set up (P10).
- **Quick: OK the recommendation.**

### Order, if several are accepted

W7 (items 1 to 3), W8 and W10 are cheap and can ride with the recommended project. W1 and W2 come before choosing the project after China, because they decide what that project should be. W4 and W5 change the rhythm and should be decided together. W9 waits for W1.
