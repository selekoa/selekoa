# Held persons: scope and rules

Written before research, 2026-11-27. Backlog D12 (key papers: held persons) and the printed-name part of D13 (people: deferred passes), with the D13 items the backlog names alongside them. A candidate pack only: nothing in `data/`, the application, the schema or a release changes.

## Inventory

`inventory.mjs` reads `data/` at the base commit and the two earlier packs (`research/key-papers/pack.json`, `research/people/pack.json`) and writes `inventory.json`:

- **D12.** The key papers pack proposed 138 persons. Part 2 of its admission admitted those credited on three or more pack papers; 101 remain without a person record: 99 credited on two pack papers, and Jian Sun and Tom B. Brown, each on three. Twelve admitted persons were found identity-unresolved by the check (A049–A075); they are listed by record ID.
- **D13.** The people pack listed 164 printed names. Seven are now linked to their document by the key papers admission (Andrew W. Senior, Pushmeet Kohli, Lisa Anne Hendricks, Tom Henighan, Rewon Child, Scott Gray, Jeffrey Wu); 157 remain.
- **Union.** The two lists overlap (the InstructGPT, Chinchilla, scaling-laws and Tensor Programs V authors), so every held name is listed once, with every dataset document whose source prints that exact form, and the persons whose folded name matches it.

## In scope

1. **D12, by citation count.** A two-paper person is in scope when the Semantic Scholar citation counts of the key papers that credit the name sum to at least **8,000** (counts retrieved 2026-11-27, `.local` cache; the counts are in `inventory.json`). This covers 70 of the 99; the 15 below the cut-off who are not also D13 printed names are listed in `scope.json` (`belowCutoff`) for a later pass. Fourteen of the 29 below the cut-off are in scope anyway, as D13 printed names (the Chinchilla authors). The cut-off is a bound on effort, not a judgement of importance.
2. **D12, named.** Jian Sun; Tom B. Brown ("Tom B Brown" on the human-preferences paper); Sheer El-Showk ("Sheer El Showk" on Constitutional AI); Karen Simonyan (the stored person is "Karén Simonyan").
3. **D12, the twelve unresolved admitted persons:** Kaiming He, Nicholas Joseph, Tom Henighan, Adam Roberts, Saurav Kadavath, Dehao Chen, Rewon Child, Yoshua Bengio, Naman Goyal, Aurelien Rodriguez, Thibaut Lavril, Xavier Martinet. For each, an identifying source for the credits already admitted, or a recommendation to unlink.
4. **D13, printed names:** the 157 that remain, except pen names and list senders (below).
5. **Technical-history attribution records:** the authors of the Rumelhart, Hinton and Williams texts (Nature 1986; the PDP chapter, printed "D. E. Rumelhart, G. E. Hinton and R. J. Williams") and Dechter 1986, which hold no authorship record.
6. **D13, heads of Chinese developers from their filings:** every Chinese developer the dataset covers whose head has no role record, each from a filing, prospectus or listed company's statutory report.
7. **D13, Writer roles from institutional pages:** Writer records without a role whose institution is a dataset entity and publishes a staff page (MIRI; Stanford for its faculty), from that page only, current or archived.
8. **D13, the FSF 2024 announcement:** a separate document record for the post "Introducing the Frontier Safety Framework" (17 May 2024), its byline (Anca Dragan, Helen King, Allan Dafoe), and Allan Dafoe as a person.

## Out of scope

- **Pen names and list senders** (Scott Alexander; the Usenet senders Torkel Franzen, David Gudeman and Daryl McCullough; the mailing-list senders Anders Sandberg, Hal Finney and Brian Atkins). The backlog asks for a decision first. They are listed as an open question with a recommendation.
- Authorship of other dataset documents by persons this pack identifies, beyond the documents that print the exact form and that the identifying source covers.
- Roles from bylines. A printed affiliation is never a role.

## Rules

- **Identity.** A person becomes an entity only with an identifying source:
  - an institutional profile (a page of the person's employer or university, headed with the person's name);
  - an author page with an ORCID iD, or the ORCID record itself, listing the work;
  - a paper's affiliation line tying the printed name to an institution;
  - an official filing.
    A page the person controls (homepage, CV), headed with the name and listing the work by title, counts as the person's own statement (people pack decision 6). Each identity item names its basis.
- **One person across texts.** Credits on two or more texts are joined only when a source ties the name to each text: one page listing both, or affiliation lines on both texts naming the same institution within six years (“a few years” as written first; the bound set by adjudication decision 4 and written here at admission, 2026-11-27: a bound on joining texts, not a finding about careers). Proximity, co-authorship, citation and an identical printed name are not identity. DBLP, Semantic Scholar and OpenAlex are discovery aids; their disambiguation is never the identifying source.
- **Shared names.** Where two candidates share a name (a dataset person of the same name, or a same-name page belonging to someone else), the printed name is kept and the reason recorded.
- **Variant forms** ("Tom B Brown" / "Tom B. Brown", "Karen" / "Karén") are joined only through a source that prints both or ties both to the same person.
- **Roles and dates.** A role is a snapshot dated by the document (an archive capture's date, a filing's date) or an interval only where the text gives a boundary. Event dates are not check dates. A historical role is never extended to the present; an open interval names the latest document stating it.
- **Original-language names.** Chinese names are given as printed (characters) with the dataset's transliteration; a filing's English form is an alias resting on the filing that prints both.
- **No inference of affiliation, ideology or influence.** A person description says what the records show: the texts credited and the identifying source, never a role taken from a byline.

## Retrieval

Direct HTTP, paced (at least 4 s between requests to one host); web.archive.org through `id_` captures for archived pages; the in-app browser only where direct retrieval fails, recorded. Retrieved bodies stay in the ignored `.local/held-persons/` cache; each source in the pack records its address, HTTP status, SHA-256 and retrieval date.
