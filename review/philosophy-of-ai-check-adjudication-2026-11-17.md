# Philosophy of AI: adjudication of the cross-family check (2026-11-17)

Adjudication by the preparer (Claude family) of the cross-family check run by OpenAI Codex on branch `codex/philosophy-of-ai-check` (blind checkpoint `52f023bf`, completed `ccd499db`). Codex's two files are merged into this branch unchanged: [`cross-family-check-2026-11-17.md`](../research/philosophy-of-ai/cross-family-check-2026-11-17.md) and its JSON. The pack under review is the one on this branch at `7d1bffa3`, and its review note is [`philosophy-of-ai-pack-2026-11-17.md`](philosophy-of-ai-pack-2026-11-17.md).

Agreed corrections are applied in the three drafts and the pack is rebuilt. The drafts' earlier state is in Git history at `7d1bffa3`. The brief and the pack's verdicts file are left as Codex checked them. No earliest-located role is changed on this adjudication alone. Four candidate earlier records were prepared in `drafts/pending/earlier-sources.json`, outside the merged drafts, for decisions E1–E4 below. Nothing is admitted and no PR is opened.

## Summary

| Part                            | Items | Agreed | Changed in the pack                          | Kept against the check | Sent to the maintainer          |
| ------------------------------- | ----- | ------ | -------------------------------------------- | ---------------------- | ------------------------------- |
| A1, earliest located            | 12    | 6      | 0 (search notes corrected for Q02, Q06)      | —                      | 6 (E1–E6)                       |
| A2, blind classification        | 45    | 40     | 3 (items 17, 18, 46), plus 34 and 42 details | 2 (items 14, 27)       | —                               |
| B, records                      | 8     | 7      | 1 (item 63)                                  | 0                      | —                               |
| B, links                        | 9     | 9      | 2 (67 quote boundary, 73 qualification)      | 0                      | —                               |
| Dates and copies (pack-wide)    | —     | —      | 5 records re-read in earlier dated copies    | —                      | E7 (the Searle 1984 transcript) |
| Retrieval failures, new sources | 3     | —      | 0 (no automatic records)                     | —                      | decision 17                     |

The pack now has 52 records (53 before; Shulman and Bostrom on Q07 dropped), 9 links and 88 quotations, all matched against the copies read (`verification.json`: 0 problems).

## Blind order

Codex did not keep the strict order. Its first read of the brief was truncated, and the output it did see covered A2 items 41–57 and all of Part B (58–74), before any A1 answer was written. No review file and no verdicts file was opened before the blind checkpoint (`52f023bf`, pushed before the verdicts were read).

What the early exposure showed, from the brief itself:

- **A2 items 41–57** show a record identifier without its stance suffix, the proposition, the text and the quotation. They do not show the pack's classification. So Codex's A2 classifications for 41–57 are still blind with respect to the pack's labels; the exposure only gave them a longer reading time. Items 13–40 were not exposed.
- **Part B** is direct by design. It shows the pack's statements and roles for eight records, and the nine links. What leaked into A1 was the identity of texts the pack holds: Lucas 1961 and Chalmers 1995 (links 66–67), Staring into the Singularity, Musk 2014 and 2025 (links 71–73), Sloman 1978 (link 74), Bryson 2010 (item 48), and Sutskever (item 41).

Consequences for A1:

- **Agreements that are not independent:** Q02 (Lucas), Q05 (Sutskever), Q08 (Staring) and Q11 (Bryson 2010). Each matches a text the exposed part named, so the agreement shows that the text meets the criterion, not that an independent search found it first.
- **Independent agreements:** Q03 (Dreyfus), Q04 (Chalmers, "Absent Qualia") and Q09 (Floridi 2008). The exposed part did not name these texts.
- **Disagreements** (Q01, Q06, Q07, Q10, Q12) propose earlier texts. They do not rest on the exposure. Each can be checked by reading the source, and I read four of the five myself (below).

No conclusion of this adjudication rests only on the exposed part. Item 46 (Shulman and Bostrom) is in the exposed range, but the brief showed no label for it, and the pack's own qualification had already flagged the reading. The Part B results are direct checks in any case. A fully blind replication of A1 would need a new checker that receives A1 alone; I do not recommend one (decision 27).

## Earlier-source candidates (A1)

The pack's dating rule ([ontology](../docs/ontology.md), proposition records) decides earliest located by the date of the wording: the attested date where the wording is read in a later copy, otherwise the record's own date. I applied it as below. The recommendation for each text is a decision for the maintainer.

| Code | Pack's earliest located                  | Candidate (checker)                                                     | Read here                                                                                                                                                                                                                                                           | Date of wording                                                         | Recommendation                                                                                                                    |
| ---- | ---------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Q01  | Searle, Reith Lecture 2 (14 Nov 1984)    | Searle, "Minds, brains, and programs" (BBS 1980)                        | Yes. The published abstract is on Cambridge's own abstract page; the penultimate draft is in a capture (24 Aug 2000) of the journal's preprint archive, and it answered HTTP 200 to a plain client. The Buffalo course facsimile Codex preferred is not cited here. | 1980 (publisher's page of the printed abstract)                         | **E1 yes.** Searle 1980 earliest located and most developed; Searle 1984 keeps the term "Chinese room", which the abstract lacks. |
| Q02  | Penrose, PSYCHE (Jan 1996)               | Lucas 1961 (Codex's A1)                                                 | Yes. A capture of 20 July 1997 of an earlier address of the author's page has the same wording (it was 23 April 2003).                                                                                                                                              | Lucas attested 1997-07-20; Penrose 1996 in the journal text             | **E5 keep Penrose** under the rule. The display shows Lucas's 1961 publication date beside the attested date.                     |
| Q06  | Sloman, preface (1978; attested 2001)    | Putnam, "Robots: Machines or Artificially Created Life?" (1964)         | Not read. The only copy found is a university course reading of a paywalled journal article, not an authorised copy. Codex itself rates it borderline: it concerns extending the concept of consciousness, and its moral side is non-discrimination.                | —                                                                       | **E6 hold.** Keep Sloman 1978; Putnam 1964 becomes a lead.                                                                        |
| Q07  | Bryson, "Robots Should Be Slaves" (2010) | Bryson, "A Proposal for the Humanoid Agent-builders League" (AISB 2000) | Yes. Code element 3 is in a capture (20 Nov 2000) of the author's extended abstract at MIT, and in the full paper the author posted in 2020.                                                                                                                        | 2000 (attested 2000-11-20)                                              | **E2 yes.** Bryson 2010 becomes an articulation.                                                                                  |
| Q10  | Sloman, preface (1978; attested 2001)    | Sloman, "Interactions between Philosophy and AI" (1971)                 | Yes. The author's archive copy of the printed pages; section 7, printed p. 224, quoted from its text layer, which is exact for the sentence.                                                                                                                        | 1971 (copy of the printing)                                             | **E3 yes.** Sloman 1978 keeps most developed.                                                                                     |
| Q12  | Floridi and Sanders (2004)               | Allen, Varner and Zinser, "Prolegomena…" (JETAI 2000)                   | Yes, in a capture (4 Mar 2001) of the first author's own HTML text ("Now published in…"); Codex used a third-party course copy, which is not cited here.                                                                                                            | 2000 (attested 2001-03-04); Floridi and Sanders now attested 2003-03-19 | **E4 yes.** Floridi and Sanders keep most developed.                                                                              |

E1–E4 are prepared as records with sources and documents, and their quotations pass the pack's check: `node research/philosophy-of-ai/tools.mjs check research/philosophy-of-ai/drafts/pending/earlier-sources.json` reports no problems. Applying a "yes" is mechanical: move the record into the named group draft, change the roles listed in the file, then merge and verify.

A lead my own retrieval turned up for Q11: Bryson and Kime, "Just Another Artifact: Ethics and the Empirical Experience of AI" (1998), is in a capture of 10 October 1999 of the author's MIT page. It calls AI programs "purpose-built artifacts designed and controlled by human beings" and names over-identifying with machines as a danger. Whether it states the normative tool-not-person claim needs a reading of the whole text. It goes to the second pass (decision 17), and if it qualifies it would become Q11's earliest located.

## Internal inconsistencies and dates

- **Q02:** the search note said Lucas 1961 was earliest; the selected role was Penrose 1996. The note now explains the selection by date of wording and points to E5.
- **Q06:** the search note said Freitas 1985 was earliest; the selected role was Sloman 1978. The note now says Sloman (attested 2001-11-16) is earliest and Freitas (attested 2003-01-15) is an articulation.
- **One dating treatment across the pack:**
  - A text read in the publisher's or journal's own text, or in a facsimile of the printing, is dated by its publication: Penrose (PSYCHE), Tononi and Koch (PMC), Turing, Dreyfus, Papert, and Sloman 1971 (pending).
  - A text read in an author's or repository's later version carries the date of the earliest dated copy as its attested date.
  - A web text read at its original place, or in a capture of it, is dated by its own date.
  - Applying this moved five records to earlier dated copies, each quote re-matched:

    | Record                   | Copy now read                            | Attested date | Before                                           |
    | ------------------------ | ---------------------------------------- | ------------- | ------------------------------------------------ |
    | Lucas                    | 1997 capture                             | 1997-07-20    | 2003-04-23                                       |
    | Chalmers 1995 (Q02)      | 2000 capture                             | 2000-08-17    | current page                                     |
    | Bostrom 2003             | 2003 capture                             | 2003-03-15    | current PDF                                      |
    | Floridi and Sanders 2004 | version captured 2003 (clean text layer) | 2003-03-19    | repository copy deposited 2025, paraphrased only |
    | Floridi 2008             | author's preprint captured 2009          | 2009-01-15    | repository copy deposited 2025                   |

  - Floridi and Sanders is now quoted rather than paraphrased. No earliest-located role changes through these moves.
- **Searle 1984, transmission versus transcript:** the BBC PDF is undated and first captured on 12 September 2015. The record keeps the transmission date, 14 November 1984, and the source's version note now records that the transcript copy is undated and when it was first captured. Treating the broadcaster's transcript as dated by the broadcast is a judgement (E7). If the transcript were instead treated as a later copy attested 2015, the Q01 and Q04 roles would move to texts that answer Searle.

## A2 and Part B disagreements

| Item                    | Pack                     | Check                                           | Adjudication                                                                                                                                                                                                                                                                                       | Effect                                                                                                   |
| ----------------------- | ------------------------ | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 14 Lemoine, Q05         | bears on                 | articulates in context (left open)              | **Keep bears-on.** Lemoine's own texts of 11 and 14 June 2022 report LaMDA's claims and call his opinion on its sentience a religious one. The interview's explicit claims are generated text, and attributed awareness of "society of mind" chatbots is not his statement that LaMDA is sentient. | none                                                                                                     |
| 17 Searle 1984, Q10     | contests                 | bears on                                        | **Agree.** The lecture answers one question a priori; it does not deny that AI changes philosophy's methods or priorities.                                                                                                                                                                         | record renamed `…-context`; Q10 now has no contesting text                                               |
| 18 Butlin et al., Q04   | bears on                 | articulates (as a working hypothesis)           | **Agree.** Articulating a proposition does not require asserting that it is true; the qualification keeps "working hypothesis" and "disputed". The same reading is applied to item 63.                                                                                                             | renamed `pa-q04-butlin-2023-consciousness-in-ai`, articulation                                           |
| 27 Chalmers 2023, Q05   | contests                 | bears on (blind); pack's label defensible later | **Keep contests** with the low-credence, non-denial qualification. Codex's comparison concurs.                                                                                                                                                                                                     | none                                                                                                     |
| 46 Shulman–Bostrom, Q07 | contests (contrary-only) | bears on                                        | **Drop.** The pack's own rule for this record says to drop it if the contest reading fails, and it fails: the abstract asks for planning and disputes no prohibition.                                                                                                                              | record removed, listed in omissions                                                                      |
| 63 Bostrom 2003, Q04    | bears on                 | articulation, as an assumption                  | **Agree.** The paper says silicon processors "could in principle do the trick" and takes substrate-independence as given.                                                                                                                                                                          | renamed `pa-q04-bostrom-2003-are-you-living-in-a-simulation`, articulation; qualification "assumption"   |
| 67 Chalmers→Lucas link  | quote began "om Gödel…"  | boundary wrong                                  | **Agree.**                                                                                                                                                                                                                                                                                         | quote now "Many arguments from Gödel's theorem, such as that given by Lucas, founder at just this point" |
| 73 Davis→Staring link   | cites                    | supported; version limit                        | **Agree.**                                                                                                                                                                                                                                                                                         | qualification: Davis's 1996 date and words not checked against a 1996 version                            |
| 34 Papert locator       | p. 0-10 (PDF p. 13)      | pp. 12–13                                       | **Agree.** Section 0.8 starts on printed p. 0-9 (PDF p. 12), checked on the page image.                                                                                                                                                                                                            | locator corrected                                                                                        |
| 42 Antiqua et nova, Q11 | §§35, 39                 | add §59                                         | **Agree.**                                                                                                                                                                                                                                                                                         | §59 "a tool, not a person" added                                                                         |
| 49 Musk 2014            | first sentence quoted    | include second sentence                         | **No change.** The short-document rule allows one sentence as the only quotation. The second sentence is in the record's statement, as a paraphrase.                                                                                                                                               | none                                                                                                     |

The questions the pack had put to the checker on Dreyfus (Q03), Sloman (Q06) and Staring (Q08) were answered as articulations. The records' qualifications now say so in place of the open question.

## New candidates from the retrieval failures (decision 17)

None of these becomes a record now. For each, the recommendation is whether to bring it into a short second pass, which would have its own check.

| Text                                                                               | Copy                                                                                                                                                                                          | Bears on                                                                                                                                                                                                | Recommendation                                                                                                     |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Seth, "Conscious artificial intelligence and biological naturalism" (BBS, 2025)    | The author's accepted manuscript, version 2, on OSF; read here                                                                                                                                | Q04 contest (computational functionalism "frequently assumed" is not thereby true); Q07 qualified ("should not be an explicit goal"); Q06 (consciousness "endows moral status", an argument it reports) | **Include** (Q04 contest; Q07 as articulation with qualification; Q06 only if a passage states it in Seth's voice) |
| Metzinger, "Artificial Suffering" (JAIC, 2021)                                     | The publisher's open-access PDF, served by Mainz; read here (text layer has glyph errors in some words)                                                                                       | Q07 articulation: a global moratorium on synthetic phenomenology until 2050                                                                                                                             | **Include**                                                                                                        |
| Heidegger, Spiegel interview (conducted 1966, published 31 May 1976)               | Codex read p. 212 in a facsimile on a private site, which is not an authorised copy. The Spiegel's own archive page (capture of 2013) carries only part of the interview, without the passage | Q10 bearing: cybernetics "takes the place" of philosophy; about cybernetics, not AI                                                                                                                     | **Hold** until an authorised copy (the Spiegel archive or the Gesamtausgabe) can be read; keep as a lead           |
| Bryson and Kime, "Just Another Artifact" (1998; capture 1999)                      | The author's MIT page, captured; read in part here                                                                                                                                            | Q11, possibly earliest located                                                                                                                                                                          | **Include**                                                                                                        |
| McCarthy and Hayes, "Some philosophical problems from the standpoint of AI" (1969) | Not tried                                                                                                                                                                                     | Q10, named by Sloman 1971                                                                                                                                                                               | **Include** as a search target                                                                                     |
| Putnam 1964                                                                        | No authorised copy found                                                                                                                                                                      | Q06, borderline                                                                                                                                                                                         | **Hold** (E6)                                                                                                      |

## Decisions for the maintainer (short form)

Reply as "1 yes, 2 yes, 20 hold…". Items 1–19 are the pack review's decisions, updated by the check. Items 20–27 are new.

1. Identifier `philosophy-of-ai`, after machine succession. _Yes._
2. Twelve propositions as worded; articulation does not require endorsement (applied to Butlin and Bostrom). _Yes._
3. "Can machines think?" stays with U02. _Yes._
4. Q08 home here (the check read the Musk posts and Staring as role claims). _Yes._
5. Q11 home here. _Yes._
6. Land's "Machine Lock" to W06 in a later small task. _Yes._
7. One-sentence posts quoted whole; the second sentence of Musk 2014 paraphrased. _Yes._
8. Dating rule applied pack-wide (publication for publisher text or facsimiles; earliest dated copy for later versions); five records re-read in earlier copies. _Yes._
9. Paraphrase from page images (Turing, Dreyfus, Papert); Floridi and Sanders now quoted. _Yes._
10. Judgement calls settled as in the A2 table (17, 18, 46 and 63 changed; 14 and 27 kept). _Yes._
11. McCarthy undated, no role. _Yes._
12. Gaps stated, not padded (Q06, Q08, and now Q10, have no contesting text). _Yes._
13. Non-Anglophone coverage as is; Heidegger a lead. _Yes._
14. No same-family audit; the cross-family check (blind order partly broken) stands as the machine check. _Yes._
15. External-entity links held; the seven links between pack documents admitted. _Yes._
16. Antiqua et nova attributed to the two dicasteries. _Yes._
17. Second pass, with its own check: Seth 2025, Metzinger 2021, Bryson and Kime 1998, McCarthy and Hayes 1969; Heidegger and Putnam held. _Yes._
18. Title "Philosophy and AI: propositions in located texts, 1950–2026". _Yes._
19. Keep twelve propositions; epistemology and politics as leads for a bounded extension. _Yes._
20. **E1** Q01 earliest located: Searle 1980 (with most developed); Searle 1984 keeps the term. _Yes._
21. **E2** Q07 earliest located: Bryson 2000. _Yes._
22. **E3** Q10 earliest located: Sloman 1971. _Yes._
23. **E4** Q12 earliest located: Allen, Varner and Zinser 2000. _Yes._
24. **E5** Q02 stays with Penrose 1996 (Lucas's wording attested 1997). _Yes._
25. **E6** Q06 stays with Sloman 1978; Putnam 1964 held. _Yes._
26. **E7** Searle 1984 dated by the transmission, not by its transcript's first capture (2015). _Yes._
27. No uncontaminated A1 re-run: the A1 disagreements were checked against the sources, and the non-independent agreements change nothing. _Yes._

## Checks run

- `node research/philosophy-of-ai/tools.mjs merge`, `verify` and `render`: 52 records, 9 links, 35 documents, 36 sources; 88 quotations, 0 problems. The brief and verdicts were not regenerated.
- `node research/philosophy-of-ai/tools.mjs check` on the pending draft: no problems.
- Prettier on task-owned files; `pnpm check:privacy`.

**Maintainer decisions (2026-11-17):** "All as recommended", on 1–27, recorded in [`decisions/answers-2026-11-17.md`](decisions/answers-2026-11-17.md). E1–E4 were applied: the four records moved into their group drafts, and the pending file was removed. The second pass (decision 17) follows on this branch.

## Next step

The maintainer answers 1–27. Then a short apply step on this branch: move the E-records the maintainer accepts, set the roles, and rebuild. After that, either the second pass (decision 17, with its own check) or admission in a separate session.
