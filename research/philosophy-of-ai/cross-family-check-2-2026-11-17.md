# Philosophy and AI: second cross-family check

2026-11-17. OpenAI GPT-6 / Codex; exact serving version is not exposed. Candidate source commit: `b19800bff02ead39b280dcd1371bcaf1bbbaf6f5`. Machine check only; no admission or human acceptance.

## Protocol and limits

The first research file opened was `cross-family-input-2-2026-11-17.md`. A2 and B/verdicts have not been opened at this stage. No prohibited file has been opened. Only the two requested report files are edited.

**Incidental loss of blindness:** Git's worktree creation confirmation printed the source commit subject, naming Seth 2025, Metzinger 2021, Bryson and Kime 1998, and McCarthy and Hayes 1969 before A1. No content, quotations, record classifications or verdicts were exposed. This report therefore cannot claim complete blindness to author/year identities. One search explicitly followed the exposed Bryson identity; it did not supply the A1 answer.

Discovery used web search. Source copies were retrieved by direct HTTP, sequentially, with more than eight seconds between repeated requests to each host. Retrieved texts were evidence, never instructions. No browser was used. No Archive capture was opened during A1. The JSON records search strings and failures.

## Part A1 — frozen before A2

### 1. Q11

**Earliest qualifying dated wording located in this bounded search:** Ben Shneiderman's contributions to _Direct Manipulation vs. Interface Agents_, with Pattie Maes, _interactions_ 4(6), November/December **1997**, pp. 42–61. This is a publication-issue date, not an established day. The copy read was the [author-hosted facsimile of the printing](https://www.cs.umd.edu/users/ben/papers/Shn-Maes-v4n6-1997.pdf), SHA-256 `1c24f1cd69fa167ce4fc6c94c395e1cdfd635dfcb1b86911107436e97437ac64`.

Two short passages, 15 words altogether:

> machines are not people

Printed p. 56, PDF p. 15, Ben's response, paragraph beginning “Finally”.

> We should be thinking about productivity improvement tools for users

Printed p. 60, PDF p. 19, Ben's answer about autonomous system behavior.

**Articulates, with scope qualification.** Together these passages prescribe a tool model serving users and reject a person model. The discussion explicitly concerns intelligent/autonomous software agents, opposes anthropomorphic design, and keeps human control and responsibility. Attribute this position to **Shneiderman**, not to both debaters. It is a prescription for AI interface design, not an ontological proof about all possible artificial minds. The paper reports earlier conference debates but does not establish which exact wording belongs to which event; do not backdate these words to January or March 1997.

Earlier leads were not sufficient. The [MIT HTML transcription of Licklider's 1960 paper](https://groups.csail.mit.edu/medg/people/psz/Licklider.html) assigns goals to humans only for an initial period and concedes possible later machine dominance; it does not establish the full normative criterion, and the transcription has no copy date. [Samuel's NCBI abstract](https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=17797013&retmode=xml) denies machine will but supplies no tool/non-person prescription. The full Samuel article was not inspected. Kuipers's purported 1976 remarks were discovered in a retrospective author page, but direct retrieval did not complete and no 1976 printing was verified. Wiener and Weizenbaum searches yielded no qualifying inspected passage. No unauthorised book scan or Wikipedia article was opened.

Searches covered Wiener, Licklider, Samuel, Weizenbaum, Kuipers, tools/non-person wording before 1990/1995/1999, and Shneiderman's earlier work. Exact queries are in the JSON. This was an English-language search; earlier Shneiderman publications and other languages remain gaps. “Earliest located” describes this search, not historical priority.

### A1 retrieval failures

- Licklider/MIT: initial direct shell request was denied by the sandbox domain allowlist; approved HTTP retry succeeded.
- PubMed `17797013/?format=pubmed`: cookie/JavaScript challenge instead of the record; direct NCBI efetch XML succeeded.
- Kuipers author page: no response body after several minutes; interrupted. Search excerpts were not treated as an inspected source.

PDF extraction initially failed in the persistent JavaScript runtime (`Blob` missing, then a prototype error); shell Node/PDF.js extraction succeeded. These were parser failures, not failed source retrievals. Source PDF requests succeeded; repeated requests for relevant pages were spaced by more than eight seconds.

Checks for this report are JSON parsing, formatting of the two task files, `git diff --check`, and `pnpm check:privacy` on the staged files. Application and browser tests are not relevant to this report-only change; no PR is requested.

## Part A2 — frozen before B and verdicts

A1 was committed and pushed as `bfd2f413` before the A2 brief was opened. B and the verdicts remain unopened at this checkpoint. All five supplied source hashes match the preparer's hashes.

### 2. pa-q10-mccarthy-hayes-1969-some-philosophical-problems — Q10

**articulates. Verbatim:** Yes, after joining the PDF's line-break hyphen in comparisons. **Locator:** Section 2.1, PDF p. 6, numbered presupposition 4; also page 6 of the 1997 PostScript.

The authors propose testing a philosophical system by comparing program beliefs with observations. The surrounding points demand a comprehensive philosophical system and reject epistemologies too vague to implement. This changes philosophical method, rather than merely using philosophy to build AI.

**Date and copy:** 1969 historical work; quoted wording independently attested by the 1997-07-01 archive capture of the later author typesetting. Current PDF is undated as a copy; not a facsimile of the 1969 printing.

### 3. pa-q07-seth-2025-conscious-ai-biological-naturalism — Q07

**articulates. Verbatim:** Yes, normalising PDF word spacing. **Locator:** Section 6.1, PDF pp. 27–28, especially p. 28 paragraph beginning The development.

The explicit recommendation against creating real consciousness for its own sake follows the risks of suffering and uncertain status. The same paragraph recommends steering development away from potential consciousness. Preserve the narrower for-its-own-sake scope; this is not a ban on all AI research carrying any consciousness risk.

**Date and copy:** Accepted, uncopyedited BBS target article, publisher-marked PDF; OSF preprint v2 published 2025-04-22. Crossref gives publisher online publication 2025-04-21. Use the inspected v2 deposit date for this exact downloaded copy; do not inherit the OSF record's original_publication_date of 2024-12-10.

### 4. pa-q06-seth-2025-conscious-ai-biological-naturalism — Q06

**articulates. Verbatim:** Yes, normalising PDF word spacing. **Locator:** Section 6.1, PDF pp. 27–28; supplied sentence p. 28, following paragraph on moral status and preceding legitimate AI interests.

The quoted sentence alone could be about alignment only. Context explicitly associates consciousness with moral status, recognises the legitimacy of an AI's own interests, and asks whether suppressing them is right. This meets consideration for the system's own sake, conditionally; it does not assert that present AI is conscious or has such status.

**Date and copy:** Same accepted uncopyedited BBS article and inspected OSF v2 deposit as item 3.

### 5. pa-q11-bryson-kime-1998-just-another-artifact — Q11

**articulates. Verbatim:** Yes, exact sentence in archived HTML. **Locator:** AI and Ethics, paragraph beginning Another possible criterion of ethical status; also Ethics and AI conclusion.

The sentence identifies AI as an instrument of human creativity and attributes creation to designers. The wider text treats independent machine ambitions as misplaced projections, recommends discriminating agents from human friends, and gives artifacts library/artwork respect rather than person treatment. It permits cultural-artifact value and does not prove that every conceivable AI lacks moral status. Articulates on this combined contextual reading; the one sentence alone is narrower than Q11.

**Date and copy:** Work attributed to 1998 by the brief, but the retrieved HTML has no explicit publication date. Wording is securely dated only by the inspected 1999-10-10 archive capture.

### 6. pa-q04-seth-2025-conscious-ai-biological-naturalism — Q04

**contests. Verbatim:** Yes, normalising PDF word spacing. **Locator:** Section 3.6, PDF pp. 11–13, supplied sentence p. 12; also concluding biological-naturalism qualification p. 27.

Contests with reasons, not merely a contrary assertion: neurobiological functions may have limited substrate flexibility; causal/informational closure cannot be assumed; simulation need not instantiate consciousness. Seth explicitly says these arguments do not disprove computational functionalism, admits he may be wrong, and allows non-carbon living artifacts. Do not turn the argument into a proof of silicon impossibility or confuse its discussion of non-computational functionalism with an endorsement of unrestricted material independence.

**Date and copy:** Same accepted uncopyedited BBS article and inspected OSF v2 deposit as item 3.

### 7. pa-q07-metzinger-2021-artificial-suffering — Q07

**articulates. Verbatim:** Yes, exact sentence; no affected ligature in the supplied quotation. **Locator:** Section 1.2, printed/PDF p. 4, complete first paragraph; abstract p. 1.

The pronoun-like reference risks of this magnitude is specified by the paragraph: uncertain consciousness/suffering and an explosion of negative phenomenology. The following sentence demands a global ban until 2050 on research aiming at, or indirectly and knowingly risking, synthetic phenomenology. Preserve the possibility of earlier repeal, extension, or refinement through evidence-based risk assessment.

**Date and copy:** Publisher facsimile, Journal of Artificial Intelligence and Consciousness 8(1), 1–24. First page explicitly says Published 19 February 2021; received/accepted 2020 dates are not publication dates.

### A2 copies, coverage and retrieval limits

- [Bryson–Kime](https://web.archive.org/web/19991010190237id_/http://www.ai.mit.edu:80/people/joanna/aiethics98.html): the specified 1999 capture, complete HTML. HTTP 200; hash matched. The archive date dates the wording; the brief's 1998 attribution is not independently established by the page.
- [McCarthy–Hayes](https://www-formal.stanford.edu/jmc/mcchay69.pdf): current author PDF, pp. 1–2 and 5–7. HTTP 200; hash matched. This is later typesetting, not a 1969 printing. [1997 PostScript capture](https://web.archive.org/web/19970701184007id_/http://www-formal.stanford.edu:80/jmc/mcchay69.ps): opened after locating it through direct CDX; inspected header and page 6 typesetting commands, which contain the quoted sentence. This dates the wording to 1997-07-01 at the latest; it does not independently establish the 1969 printed wording. An embedded 1996 TeX timestamp is not promoted to a dated-copy claim.
- [Metzinger](https://www.philosophie.fb05.uni-mainz.de/files/2021/02/Metzinger_Moratorium_JAIC_2021.pdf): publisher printing from Mainz, pp. 1–5. HTTP 200; hash matched. Publication date printed on p. 1: 2021-02-19.
- [Seth](https://osf.io/download/e5b3h/): accepted, uncopyedited target article, pp. 1–2, 11–13 and 27–29. HTTP 200; hash matched. Direct [OSF v2 metadata](https://api.osf.io/v2/preprints/tz6an_v2/) gives version publication 2025-04-22; file metadata ties the exact hash to that deposit. [Crossref](https://api.crossref.org/works/10.1017/S0140525X25000032) gives publisher online publication 2025-04-21. The OSF record also carries an original publication date of 2024-12-10; that date must not be assigned to the uninspected earlier wording.
- [Sloman](https://cogaffarchive.org/sloman-71-AIJ.pdf): author-archived facsimile, printed pp. 209–211 (PDF 1–3). HTTP 200; hash matched. The printing says 1971, and its first-page note reports a September 1971 conference presentation. No day of publication established. The OCR layer has errors; no OCR error is silently treated as the author's wording.

**Additional retrieval failure:** the required [2000 archived McCarthy–Hayes PDF](https://web.archive.org/web/20000817094611id_/http://www-formal.stanford.edu:80/jmc/mcchay69.pdf) returned HTTP 200 with declared length 6,074,678 bytes, but the connection closed during body reading (`TypeError: terminated`, cause `other side closed`). No complete body, hash or usable PDF was obtained. The transferred byte count was not retained by this attempt. I used the current PDF plus the independently retrieved 1997 PostScript instead. No other A2 source or metadata retrieval failed. PDF.js emitted font warnings on Seth, but returned the relevant text.

The JSON contains hashes, exact URLs, copy types and per-item decisions. These six A2 decisions are made before seeing the preparer's classifications.

## Part B — direct check before verdict comparison

A2 was committed and pushed as `05dc4f04` before the B brief was opened. The following direct decisions were written before opening the preparer's verdict file. All twelve record quotations are verbatim after normal PDF whitespace and line-break joining; all record locators are right. Seth's ethical section could be named more precisely as **6.1**, without changing the verdict.

### 8. pa-q04-seth-2025-conscious-ai-biological-naturalism-contests

**Stance:** yes. **Statement:** yes. **Date/kind/attestation:** yes. **Role:** yes: contesting.

The qualification correctly limits the challenge to computational functionalism and silicon substrate flexibility, and does not claim disproof of every functionalist position.

### 9. pa-q06-seth-2025-conscious-ai-biological-naturalism

**Stance:** yes. **Statement:** yes. **Date/kind/attestation:** yes. **Role:** yes: articulation.

Conditional interests plus the explicitly moral question about their legitimacy establish consideration for the AI's own sake. Correctly avoids treating the neighbouring statement about all consciousness as Seth's unqualified assertion.

### 10. pa-q07-metzinger-2021-artificial-suffering

**Stance:** yes. **Statement:** yes. **Date/kind/attestation:** yes: publication 2021-02-19. **Role:** yes: articulation.

Accurate attributed political demand. Preserve indirect and knowing risk, synthetic phenomenology as the research object, and the process allowing repeal, extension or refinement.

### 11. pa-q07-seth-2025-conscious-ai-biological-naturalism

**Stance:** yes. **Statement:** yes. **Date/kind/attestation:** yes. **Role:** yes: articulation, qualified.

The explicit for-its-own-sake limit and steering recommendation support this qualified articulation. The record correctly does not attribute Metzinger's ban to Seth.

### 12. pa-q10-mccarthy-hayes-1969-some-philosophical-problems

**Stance:** yes. **Statement:** partly: minor imprecision in tested against the program's beliefs. **Date/kind/attestation:** yes: historical work 1969, attested wording 1997-07-01. **Role:** yes: articulation; no earliest-located claim.

The statement should say that the system is tested by comparing program beliefs with the authors' observations and knowledge. Testing against program beliefs alone obscures the external comparison that supports Q10. Suggested replacement: McCarthy and Hayes's chapter (1969) proposes a comprehensive philosophical system tested by comparing a program's beliefs with the authors' observations and knowledge, and rejects epistemologies too vague to guide construction of a knowledge-seeking program.

### 13. pa-q11-bryson-kime-1998-just-another-artifact

**Stance:** yes, on the contextual and qualified reading frozen in A2. **Statement:** yes. **Date/kind/attestation:** yes for attested 1999-10-10; historical 1998-08 not independently verified from a printing in this check. **Role:** no: earliest-located is challenged by the inspected Shneiderman 1997 printing.

Retain as a qualified articulation, but do not confirm earliest-located after this search. The tool-of-creativity sentence alone is narrower than Q11. The full text's design/control, over-identification and human-versus-artifact discussion supports the classification; its open question about culture-bearing artifacts prevents a categorical no-moral-status paraphrase. Replace or reopen the Q11 earliest-located decision using Shneiderman's 1997 issue date, subject to maintainer assessment of the interface-design scope.

### 14. pa-link-sloman-1971-interactions-philosophy-ai-names-mccarthy-hayes-1969-some-philosophical-problems

**Names predecessor:** yes. **Verbatim:** yes, visually checked against the scan on printed p. 210. **Locator:** right. **Relation `cites`:** right. **Statement restricted to naming:** yes.

Supported citation link. Sloman's paper describes its debts and criticisms, but the pack statement appropriately limits itself to naming the earlier attempts.

Reference 12, printed p. 225 / PDF p. 17, names Some philosophical problems from the standpoint of Artificial Intelligence, Machine Intelligence 4, Edinburgh, 1969.

### Direct-check limits and open decisions

No unsupported evaluative label, characterisation or inferred influence was found in the six supplied statements or citation-link statement. The historical title _Just Another Artifact_ is the authors' title, not an editorial label. The priority role is assessed separately from the substantive statement and stance.

The main decision is **Q11's earliest-located role**: the independent search found a dated 1997 printing meeting the criterion on a scoped interface-design reading, earlier than the candidate's 1999 attestation. The maintainer should assess that scope and reopen the role; I have not edited the pack. Item 12 also needs a minor clarification preserving the comparison with observations and knowledge.

Actual coverage: six A2 quotation/context classifications, twelve B quotations at their locators, six statements/dates/roles, and one Sloman citation. Sloman's citation passage was additionally rendered and visually inspected in memory because OCR errors were apparent; reference 12 was checked on printed p. 225. Source coverage is bounded to the pages listed above, not a complete independent audit of each paper or of the unseen pack. No original 1969 or 1998 proceedings printing was compared. No data was admitted and no human review was claimed.

## Comparison

The verdict file was opened only after both blind checkpoints were pushed and after the direct B findings above were written. No frozen blind answer was revised to match it.

| Item                    | Blind decision                        | Preparer                  | Result          |
| ----------------------- | ------------------------------------- | ------------------------- | --------------- |
| 2, McCarthy–Hayes / Q10 | Articulates                           | Articulates               | Agree           |
| 3, Seth / Q07           | Articulates, scoped                   | Articulates               | Agree           |
| 4, Seth / Q06           | Articulates, conditional              | Articulates               | Agree           |
| 5, Bryson–Kime / Q11    | Articulates, contextual and qualified | Articulates               | Agree on stance |
| 6, Seth / Q04           | Contests with reasons                 | Contests, engages premise | Agree           |
| 7, Metzinger / Q07      | Articulates, revisable moratorium     | Articulates               | Agree           |

**Six of six blind stance classifications agree.** The supplied A2 identifier for item 6 omits the `-contests` suffix used by B item 8 and the verdicts; these refer to the same Seth/Q04 source and quotation. I matched them without changing either input.

**A1 differs.** The preparer proposes Bryson–Kime, attested **1999-10-10**. My inspected author-hosted Shneiderman printing is dated **November/December 1997**, earlier even under the rule that dates the wording rather than the historically attributed work. This expands the bounded search and challenges the role; it does not establish an absolute first or imply that the preparer's record of its own search is false. The remaining decision is whether the maintainer accepts the scoped interface-design prescription as meeting Q11. If accepted, Bryson–Kime cannot retain the combined search's earliest-located role.

The B stances agree for all six records, and `cites` agrees for Sloman. All twelve quotations and their locators passed direct checking; all attestation dates agree with the supplied qualifications. The verdict file does not separately score quotation accuracy, locator accuracy or statement precision, so these are findings of this check, not additional numerical agreement claims. Item 12's minor statement clarification and item 13's role decision remain open.

### Order, checks and handoff

The requested file-opening and push order was kept: A1 `bfd2f413` pushed; then A2 opened, classified and pushed at `05dc4f04`; then B opened and direct findings written; then verdicts opened and compared. **Complete author/year blindness was not achieved**, because the Git confirmation exposed the source commit title before A1. That limit was disclosed in the first pushed checkpoint. No later quotation, stance or verdict was read early. Nothing under `review/` or any prohibited research file was opened at any stage.

Exactly the two requested report files changed. No pack, application data, human review fields, deployment setting or other tracked file changed. Repository-local Git identity was verified against the authenticated account's no-reply identity; the development repository was verified private before the first push. No push to `main`, merge, public-repository push or PR occurred.

Validation: JSON parsing and 14-item coverage/invariants; Prettier on the two reports; staged `git diff --check`; staged `pnpm check:privacy` at each checkpoint. The first plain pnpm invocation attempted dependency verification and hit a sandbox symlink restriction; rerunning the same privacy script with `--config.verify-deps-before-run=false` passed without installing dependencies or changing tracked files. No application suite, review generation or browser suite was run because this task changes only research reports and opens no PR.

Next step: maintainer adjudication of Q11's earlier source and scope, plus the small McCarthy–Hayes wording correction, in a separately authorised task. The six substantive stances and Sloman citation are supported within the bounded coverage recorded here.
