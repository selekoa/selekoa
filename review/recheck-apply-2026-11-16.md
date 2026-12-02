# Re-check retrieval of 2026-11-16: adjudication and apply

The planning thread's adjudication of Codex's retrieval of the items left open by the re-checks of 2026-11-07 (`review/recheck-and-reads-2026-11-07.md` § Left open; the blind audit's cannot-check list, `review/audit-2026-11-09-adjudication.md`). Claude (Anthropic, Opus 5.5) prepared this note and the changes; Codex (OpenAI, GPT family) retrieved and read the texts.

- **Input.** `research/recheck-retrieval-2026-11/codex-report.md` and `.json`, branch `codex/recheck-retrieval-2026-11` (commits `ee9852b3`, `afcd2fad`, `2b0b2816`). The saved copies are in the ignored `.local/recheck-retrieval/` of the primary checkout. This session re-hashed all 29 files whose SHA-256 the report gives: every hash matches.
- **Reads repeated here.** From the saved copies: the NRC amendment (text layer, all enclosures), the BIS annual report (p. 3), the arXiv preprint for O10 (pp. 1 and 3), the NASA proceedings and the _Whole Earth Review_ pages for Vinge (1993), and the _Life_ page image (p. 58D), viewed. Grudin's chapter, which Codex saw only as a search-index sentence, was read here in full from the Wayback capture of 2026-10-11 of the Microsoft-hosted PDF (SHA-256 `1c8c8ad8220857e6d4841078271f7e46ec87ce6c65e2981226f6edfd4d3f73dd`; the live address answered HTTP 403).
- **Maintainer answers checked.** Decision 17 (W10) was answered **a** on 2026-11-07: still under re-check. Decision 14 (O10) was answered **a** on the same day: kept under re-check until a text states a workload limit (`review/decisions/answers-2026-11-07.md`). No later answers file touches either. Predictions decision 5a (2026-11-03) already rules on the _Life_ report: "Record the _Life_ report only after the page itself is read, with Grudin's report beside it."

## Verdicts

| #   | Item (Codex outcome)                           | Verdict                  | What happens                                                                                                                                                                                                                                                                                                           |
| --- | ---------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | W10 and the 1979 _Analog_ for W02 (partly)     | For the maintainer       | Decision 1. The Iowa holding is a catalogue entry, not a read; the author-hosted text is attested only from its 2001 capture, after de Garis (1989). Library read listed.                                                                                                                                              |
| 2   | B1, Bostrom pp. 116–119 (partly)               | Hold                     | Nothing new on the pages; the Oxford Martin listing confirms only the hardback date (3 July 2014), which B1 already carries. Library read listed.                                                                                                                                                                      |
| 3   | W02, _Artificial Life_ p. 167 (partly)         | Hold                     | The new witness is a search-index extract of the Routledge reissue, not a page; its footer reads 1988 against 1989 in the CMU and library records. Not cited. Library read listed, to check the original imprint and footer too.                                                                                       |
| 4   | Michie, Vinge and Good (partly)                | Apply (Vinge 1993); hold | Vinge 1993: the proceedings PDF is byte-identical to the copy the records already cite, and the _Whole Earth Review_ version (Winter 1993) is recorded in the source's version note (below). Good: already applied on 2026-11-10 (C4). Michie and _Omni_: library reads. The gwern.net capture comparisons are closed. |
| 5   | Predictions leads (partly)                     | For the maintainer; hold | _Life_ 1970: decision 4 (no record cites it yet). Simon, Minsky 1967, Michie and Kurzweil: library reads. The Kurzweil companion page (2045) and his 2024 retrospective stay leads.                                                                                                                                    |
| 6   | NRC Amendment No. 307 (found)                  | Apply                    | The amendment becomes the record's main evidence; the date, the statement and the qualification follow it (below).                                                                                                                                                                                                     |
| 7   | BIS instrument naming the H20 (partly)         | For the maintainer       | Decision 3. No admitted record concerns the H20 (both NVIDIA records are held from `review/cpo-admission-2-2026-10-30.md`), so there is nothing to attach the report to.                                                                                                                                               |
| 8   | PaliGemma and Grok-1 cards (found)             | Not admitted here        | Belong to the Codex model-cards megapack (`codex/model-cards-megapack`, not started). Dates below.                                                                                                                                                                                                                     |
| 9   | O10, workloads that ground links limit (found) | For the maintainer       | Decision 2. The passage meets the criterion but not the earliest-located rule: Turyshev's preprint (29 April 2026), already recorded as stating O10, is earlier. The under-re-check reason now says so.                                                                                                                |

### 1. W10 and the 1979 witness for W02

Codex found three things: Moravec's author-hosted text (heading dated 21 July 1976, "this version" 1978), his bibliography (_Analog_ 99(2), February 1979, pp. 59–84) and the University of Iowa's holding (Dal Coger collection, MsC1021, box 32, open for research). None is a citable read of the print. The policy dates wording by the copy that attests it; the author's page is attested from its capture of 10 July 2001, which is after de Garis (1989), so it cannot hold the headline. The 2026-11-07 recommendation was "a, with b if no citable copy is found in the next Codex brief"; this was that brief.

### 3. W02, the new witness

The Routledge reissue (DOI 10.4324/9780429032769-9) is a later expression; Codex read it only as a search-index extract, so it is neither cited nor used to change the record. Its footer year (1988) is noted for the library read: the read should record the original volume's imprint and the footer of p. 167.

### 4. Vinge (1993) and the gwern.net comparisons

- **Proceedings.** Codex's copy of NASA CP-10129 (SHA-256 `943ee929…0acd`) is the file the prediction records already cite (same hash, retrieval of 2026-11-05). This session read p. 12 again: the thirty-year forecast and the 2005/2030 bounds stand as recorded.
- **Magazine version.** The _Whole Earth Review_, no. 81 (Winter 1993), pp. 88–89, prints Vinge's revision for the magazine. Brand's note says so; it drops the proceedings' abstract and keeps the thirty-year forecast and the 2005/2030 bounds in the body (read here on PDF pp. 90–91). The scan is in the Internet Archive's Whole Earth collection, made with the permissions the Whole Earth Index credits. It is recorded in the version note of `source-vinge-1993-ntrs`, not as a new source: no record quotes the magazine.
- **Gwern.net.** The three captures (Good 1966, Michie 1986, Vinge 1983) are excluded from the Wayback Machine, so the comparison cannot be made. The item is closed; the records stay on the scans as labelled, and the original publications are library reads.

### 6. NRC Amendment No. 307

Read here in full from the saved copy (ADAMS ML26135A004; cover letter, enclosure 1, the safety evaluation; 25 PDF pages). Applied to `cpo-pw-crane-nrc-fuel-amendment`:

- **New source** `source-nrc-ml26135a004-amendment-307` (kind `filing`, as the dataset's other NRC texts), with three evidence records: the cover letter's description of the change (supports), §3 on effect and implementation with the date of issuance (supports), and licence condition 2.c.(23) (context: receipt depends on restoring systems under the current defueled licensing basis).
- **Date.** `basis: effective`: §3 makes the amendment effective on its date of issuance, 1 July 2026, with implementation within 60 days. The old note ("the amendment itself was not read") is replaced.
- **Statement.** "facility licence and technical specifications" becomes "facility licence": the amendment revises licence condition 2.b.(2) and adds 2.c.(23) and 2.c.(24), and its attachment replaces licence pages only. The earlier wording came from the facility page's account of the request, which could not be re-read here (HTTP 403). Same proposition, so the claim ID stays.
- **Qualification.** Says the amendment was read, what it changes, and that it does not authorise restart or operation.
- The backlog's NRC line is settled.

### 7. H20

The BIS FY 2025 Annual Report (p. 3, Year in Review) says BIS "restricted the export of the Nvidia H20 and equivalent chips". It is the agency's own retrospective account, not the instrument, and gives no date. The House hearing (CHRG-119hhrg62140) has a member's question naming the H20 and BIS's general answer; NVIDIA says it was told on 9 April 2025 that a licence is required. No admitted record carries the H20, so no evidence was attached.

### 8. PaliGemma and Grok-1 (for the megapack)

- **PaliGemma** (Google): Wayback capture of 15 May 2024, 00:38:52 UTC; the footer reads "Last updated 2024-05-13 UTC". The 13 May date is a revision date and 15 May attests availability; neither is the first publication day.
- **Grok-1** (xAI): Wayback capture of 5 November 2023, 06:06:13 UTC; the card says the model "is released in Oct 2023". That is the model's release month as xAI states it, not the card's date; the card is attested from 5 November 2023.

### 9. O10

Sun and others, arXiv:2605.12681v1 (12 May 2026), p. 3: ground–satellite links of tens to hundreds of Gb/s make it difficult for orbital centres to support computing comparable to ground data centres, given what pre-training, continual adaptation and large-scale inference need (§III.A); offloading suits "latency-tolerant yet computation-intensive workloads" such as training, retraining and fine-tuning (§II.B). Both families read it as stating a workload limit.

But the collection already records Turyshev's preprint of 29 April 2026 as stating O10 (`cpo-orb-oc10-turyshev-2026`): "terrestrial-user general compute closes only for low Earth-coupled communication intensity, …" The cross-family check of 2026-10-30 (item 107) found full support for that record. The re-check of 2026-11-02 (role 162) did not rank it, because it read only texts up to the Suncatcher blog (November 2025). Under the earliest-located rule Turyshev comes before Sun, and the headline holder, Suncatcher, would have to be re-filed as context. That is a re-filing on a headline, which the maintainer decides. The stored reason now records the find and points here.

## Decisions for the maintainer

### 1. W10 earliest located (and W02's 1979 witness)

- **a.** Wait for the library read of _Analog_, February 1979, pp. 77–78 and 82; the headline stays under re-check.
- **b.** Restore de Garis (1989) now under the attested-date rule. Its qualification names the 1979 print as known but not read in a citable copy. If the library read confirms the passage, it moves as a correction.
- **c.** Leave as it is with no plan.

_Recommendation: b._ The 2026-11-07 recommendation said b if this brief found no citable copy, and it found none. The rule exists for exactly this case; a correction later costs little. **Quick: OK the recommendation.**

- a: "Under re-check" stays until someone visits a library. b: the headline shows de Garis, 1989, with the note. c: as a.

### 2. O10 earliest located

- **a.** Re-file Suncatcher (November 2025) as context, since both families find no workload limit in it. Turyshev (29 April 2026) holds the headline. Add Sun and others (12 May 2026) as a further stating record, with its new source and document.
- **b.** As a, without adding Sun and others.
- **c.** Keep under re-check.

_Recommendation: a._ Turyshev was already read as stating by both families; Sun is the clearest statement of which workloads are limited and is worth a record. **Needs your judgement:** the headline moves to a text five months later than the one withdrawn.

- a: the headline shows Turyshev, 2026; Suncatcher appears as context; Sun and others is listed after Turyshev. b: as a, without Sun. c: "Under re-check" stays.

### 3. NVIDIA H20

Decision 4 of the compute pack held the two NVIDIA records "until a BIS letter or rule is retrieved"; none has been found.

- **a.** Admit one `regulator_decision` record: BIS restricted the export of the H20 to China. It is dated, as decision 4 allows when the regulator's own record gives no date, by NVIDIA's statement that it was informed on 9 April 2025. The BIS annual report is supporting agency evidence, with NVIDIA's statement and the hearing as context. The qualification says no operative instrument was read.
- **b.** Keep both records held until an instrument is found.

_Recommendation: a._ The hold was for want of the agency's own word, which the annual report now gives; the record does not claim the instrument's text, authority or conditions. **Quick: OK the recommendation.**

- a: one record appears in the compute guide's regulator decisions. b: nothing changes.

### 4. _Life_, 20 November 1970: Minsky's "three to eight years"

Predictions decision 5a set two conditions: read the page itself, and record Grudin's report beside it. Both are now met. Codex and this session read the page image (printed p. 58D, right column; Google Books full view of the issue). Darrach writes that Minsky told him: "In from three to eight years we will have a machine with the general intelligence of an average human being." This session read Grudin's chapter ("A Moving Target", revision of 2012, printed p. 14): "Minsky later suggested to me that he was misquoted".

- **a.** Record it in Predictions as a `reported-statement` (predictor Minsky, reporter Darrach), with Grudin's chapter as context, in the next data branch.
- **b.** Leave it as a lead.

_Recommendation: a._ This is what 5a decided once the page was read. It was not applied here because it is a new record. **Quick: OK the recommendation.**

## Library reads that remain

One item for a session with library or licensed access. None may use a scan whose rights are unverified.

1. _Analog_ 99(2), February 1979, pp. 77–78 and 82 (University of Iowa, Dal Coger collection, MsC1021, box 32): W10 and W02.
2. Bostrom, _Superintelligence_, first impression (OUP 2014, ISBN 978-0-19-967811-2), pp. 116–119: chapter heading, naming sentence, p. 119 definition (B1).
3. Langton (ed.), _Artificial Life_ (Addison-Wesley), p. 167 and the volume's imprint (W02).
4. _Theoria to Theory_ 2 (1968), Michie, "Computer—servant or master", pp. 242–249, against the 1986 reprint.
5. _Omni_, January 1983, masthead and p. 10 (City Tech, CUNY, location 114.3.1): Vinge's "First Word".
6. Simon, _The Shape of Automation_ (Harper & Row, 1965), p. 96.
7. Minsky, _Computation: Finite and Infinite Machines_ (Prentice-Hall, 1967), opening.
8. Michie, _Nature_ 241 (1973), pp. 511–512: the poll paragraph and Fig. 4.
9. Kurzweil, _The Age of Spiritual Machines_ (Viking, 1999) and _The Singularity Is Near_ (Viking, 2005): the 2029 and 2045 passages.

## Data changes

Applied by `scripts/recheck-apply-2026-11-16.ts` from `review/recheck-apply-2026-11-16-map.json`; before-snapshot `review/recheck-apply-2026-11-16-before-2026-11-16.json`, added to the chain in `src/editorial/historical-views.ts`.

- `cpo-pw-crane-nrc-fuel-amendment`: statement, date, qualification, evidence list; new source `source-nrc-ml26135a004-amendment-307`; three new evidence records.
- `source-vinge-1993-ntrs`: version note (re-read, same hash; the magazine version).
- `oc10-ground-bandwidth`: the under-re-check reason.

## Release

v0.34.1 (patch): against v0.34.0, 4 added (the NRC source and three evidence records) and 3 changed (`cpo-pw-crane-nrc-fuel-amendment`, `source-vinge-1993-ntrs`, `oc10-ground-bandwidth`). The coverage block and `review/essay-starter-gaps.md` were regenerated for the new update date.

## Checks

| Gate                                                   | Result                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Saved copies                                           | All 29 SHA-256 values in the report match the files in `.local/recheck-retrieval/`                                                                                                                                                                                                                                                                                                                                  |
| `pnpm tsx scripts/recheck-apply-2026-11-16.ts --check` | “Stored records match the map.”                                                                                                                                                                                                                                                                                                                                                                                     |
| `pnpm validate:data`                                   | Valid: 2,353 entities, 7,170 claims, 2,229 sources, 9,845 evidence records                                                                                                                                                                                                                                                                                                                                          |
| `pnpm check`                                           | Format, lint and types passed. Unit tests: the first run failed on the starter-gaps file (fixed by `pnpm question:gaps`) and on two hydration tests that timed out; the second run had 1,030 of 1,031 passing, with a third hydration test timing out at 120 s. `hydration.test.ts` and `question-starter.test.ts` together passed 20 of 20 when run alone. The timeouts come from machine load, not from the data. |
| `pnpm build`                                           | Run separately because `pnpm check` stops at the tests: 9,533 pages pre-rendered; every page type within its budget                                                                                                                                                                                                                                                                                                 |
| `pnpm check:privacy`                                   | Passed before each push                                                                                                                                                                                                                                                                                                                                                                                             |
| `pnpm release 0.34.1 --check`                          | Reproduces byte for byte                                                                                                                                                                                                                                                                                                                                                                                            |
| Browser suite                                          | 375 passed, 1 failed in 22.8 min (three workers, installed Edge, against this branch's preview). The failure was `map-layouts.spec.ts:197`: the person page's connections map was not found within 15 s. That spec file alone then passed 11 of 11, so this was load, not the data. Port 4173 was freed by the planning thread beforehand and was free again after the run; no preview left running                 |
