# Held persons pack (D12, D13): review note, 2026-11-27

The candidate pack for backlog D12 (key papers: held persons) and the printed-name part of D13 (people: deferred passes), with the D13 items named beside them: heads of Chinese developers from filings, Writer roles from institutional pages, and the Frontier Safety Framework 2024 announcement post with Allan Dafoe. Queued by the maintainer on 2026-11-26 after the licences pack and the GitHub Actions setup, as one consolidated run. The pack is [`research/held-persons/`](../research/held-persons/README.md) on branch `claude/held-persons-pack`, from `main` at `9783a67a`. It is a candidate pack: nothing in `data/`, the application, the schema or a release changes. Prepared by Claude (Opus 5.5). No same-family audit was run (open question 14). The cross-family check (Codex) is pending on a sealed brief.

Sources read first: [key papers admission](key-papers-admission-2026-10-31.md) § Held and the maintainer's decision on persons; the [people pack](people-pack-2026-10-29.md) § Open questions 7 and 9–11; the [people admission](people-admission-2026-10-31.md) § Held; the [technical history admission](technical-history-admission-2026-10-31.md) (Rumelhart, Hinton and Williams; Dechter).

## What the pack holds

Counts are in [pack.md](../research/held-persons/pack.md#counts); the main ones:

- **202 proposed persons** (subtype Writer) with **356 `authored` records**, each person with at least one identifying source. 8 proposed executives and **34 role records** (15 for heads of Chinese developers, 19 for Writer records), on existing predicates (`held_role`, `co_founded`). One proposed document (the FSF announcement post).
- **39 held groups (50 credits)**: names kept as printed, or credits not joined to a proposed person, each with its reason.
- **The twelve admitted persons** the earlier check marked identity-unresolved: 9 now have every admitted credit tied by an affiliation line naming one institution; 3 do not (open question 7).
- **129 sources** (address, HTTP status, SHA-256, retrieval date, word count). **770 passages** matched mechanically against the retrieved texts, every source within the quotation budget, the dataset's existing quotations counted: 0 problems ([verification.json](../research/held-persons/verification.json)).

By scope:

- **D12.** Of the 101 key-paper persons held at admission (99 on two papers; Jian Sun and Tom B. Brown on three), 86 are in scope under the cut-off below. 76 are proposed with all their key-paper credits, 4 with some (Tom B. Brown, Sheer El-Showk, Ed Chi, Mark Diaz), and 6 stay held (Raul Puri, Vedant Misra, Mantas Mazeika, Guillem Cucurull and James Bradbury, whose affiliations differ; Jordan Hoffmann, a stored person's name). Jian Sun is proposed: the three papers print him under Microsoft Research with the same address. Karen Simonyan stays held (open question 6).
- **D13, printed names.** Of the 164, 7 are already linked by the key papers admission and 7 are pen names or list senders (out of scope); of the 150 in scope, 135 now carry an identifying source for their text. The 15 that do not are listed under Held: texts that could not be retrieved (the three JEP articles, two ERIC volumes: 7 names), texts that print no affiliation (the two Code of Practice chairs, Loosemore's post, Hibbard's page, A. L. Samuel's two records), and three names held for identity (Yang Fan, Jordan Hoffmann, Michael I. Jordan).
- **Technical history.** Geoffrey Hinton is proposed with eight texts, including Rumelhart, Hinton and Williams (1986) and the PDP chapter, joined by his own publication page on the University of Toronto server, which lists them. Rumelhart, Williams and Dechter are proposed on the affiliation lines of the Nature article page and the AAAI paper. The PDP chapter's "D. E. Rumelhart" and "R. J. Williams" stay printed (no source joins the initials).
- **Chinese heads.** From Baidu's and Alibaba's Forms 20-F, the 2025 annual reports of Xiaomi, Meituan, 4Paradigm and China Mobile (HKEXnews) and 360 Security Technology's annual report (CNINFO): Robin Li (conditional on a join, open question 9), Joseph C. Tsai, Lei Jun, Wang Xing, Dai Wenyuan, Zhou Hongyi, and China Mobile's chairman change of 22 December 2025 (Chen Zhongyue in, Yang Jie out) and its chief executive from 26 April 2024 to 12 February 2026 (He Biao). No role is extended past the document that states it.
- **Writer roles.** MIRI's team page in ten Internet Archive captures (2015–2026) gives dated title snapshots for Nate Soares (Research Fellow from 2014, Executive Director, President), Benja Fallenstein, Jessica Taylor, Patrick LaVictoire, Scott Garrabrant, Rob Bensinger, Andrew Critch (from 2015), Katja Grace, Stuart Armstrong (research associate), Evan Hubinger (research staff, no title) and Robin Hanson (advisor); Stanford pages give current snapshots for Jann Spiess and Erik Brynjolfsson.
- **FSF 2024.** The announcement post becomes its own document; its byline (Anca Dragan, Helen King, Allan Dafoe) gives three authorship records. Allan Dafoe is proposed on his own research page, which lists the post, and on affiliation lines.

## The cut-off (D12)

A two-paper person is in scope when the Semantic Scholar citation counts of the key papers crediting the name sum to at least **8,000** (counts retrieved 2026-11-27; stored per text in [inventory.json](../research/held-persons/inventory.json)). That covers **70 of the 99**; 14 of the other 29 are in scope anyway as D13 printed names (the Chinchilla authors), and 15 remain for a later pass ([scope.json](../research/held-persons/scope.json), `belowCutoff`): Miljan Martic, the GShard and LaMDA authors Dmitry Lepikhin, Maxim Krikun and Yuanzhong Xu, Ronan Le Bras, HyoukJoong Lee, Jack W. Rae and the eight Gopher and ethical-risks authors. The cut-off falls between the Anthropic group (8,614) and Martic (7,126). AlexNet's count was not returned (HTTP 429); Krizhevsky is in scope on Dropout's count alone.

## How identity was decided

The rule is in [scope.md](../research/held-persons/scope.md); in short:

- **Identifying sources.** A paper's affiliation line tying the printed name to an institution (182 persons); an own page listing the work (Hinton, Dafoe); an institutional profile or publication page (the Nobel facts page; Google Research's LaMDA page for five LaMDA authors); a filing. Three weaker bases are kept apart and listed for decision: an institutional e-mail address under the name (3 persons), the institution's own post or byline (6), and a DeepMind paper that prints no per-author affiliation but carries DeepMind's copyright line (15). **19 persons rest on a weak basis only** (open question 3).
- **Joining texts.** The texts that put a name in scope (the D13 text, the key papers, the technical-history texts) must share an institution, or be listed on one page. Other dataset texts printing the same form join only if they share that institution within six years (Helen King's 2015 DQN credit is not joined to her 2024 post; Simon Osindero's 2006 Toronto paper is not joined to the DeepMind papers). Where in-scope texts print different institutions and no page lists both, the name stays printed.
- **Discovery aids.** Semantic Scholar's author records were used to look for homepages; none is cited. DBLP served a bot check and was not used.
- **No e-mail address is quoted.** Where a byline prints only an address, the passage is the name and the note gives the domain.

## Findings worth knowing now

- **Tom B. Brown's three forms.** The human-preferences paper prints "Tom B Brown" with a personal address and no affiliation; the HH and Constitutional AI papers print "Tom Brown". Only the two OpenAI credits under "Tom B. Brown" are joined.
- **Same name, other person.** The dataset's Yang Fan (SenseTime's co-founder) is not the Qwen report's Yang Fan (Qwen Team, Alibaba Group). The stored Jordan Hoffmann (Microsoft AI London) is not tied to the Chinchilla and Gopher papers by any text read.
- **Stored author lists.** The human-preferences source records "Tom B. Brown" and the TRPO source "Michael I. Jordan" where the v1 bylines print "Tom B Brown" and "Michael Jordan" (the key papers admission noted four such lists).
- **The twelve.** Kaiming He, Nicholas Joseph, Adam Roberts, Dehao Chen, Yoshua Bengio, Naman Goyal, Aurelien Rodriguez, Thibaut Lavril and Xavier Martinet: every admitted credit is tied to one institution (Microsoft; Anthropic; Google; Google; Université de Montréal and Mila; Facebook AI and Meta). Tom Henighan (OpenAI, then Anthropic), Saurav Kadavath (UC Berkeley, then Anthropic) and Rewon Child (OpenAI, then Google) are joined on the name across institutions.

## Retrieval

Direct HTTP, paced; web.archive.org through `id_` captures. The in-app browser was not used. Failures:

- dblp.org (bot check; not passed);
- the JEP full-text PDFs at pubs.aeaweb.org (HTTP 403: Mokyr, Vickers and Ziebarth 2015; Mullainathan and Spiess 2017; Pratt 2015);
- the ERIC OCR texts ED022857 and ED023803 (HTTP 503, then 401: Newhouse; Sporn and Haggerty), though Frank Lynn's and Sar A. Levitan's studies are identified from the table of contents of the commission's summary volume;
- sauravkadavath.com (connection refused);
- the AlphaMissense PubMed record (HTTP 203, no text);
- Stanford GSB's page for Charles I. Jones (HTTP 404);
- Semantic Scholar's title match for three papers (HTTP 429).

Twenty dataset sources served different bytes from the SHA-256 they record (web pages served again); the bylines were read in this retrieval and each source row says so.

## Open questions, with recommendations

1. **Pen names and list senders** (backlog D13 asks for a decision first). Scott Alexander; the Usenet senders Torkel Franzen, David Gudeman and Daryl McCullough; the mailing-list senders Anders Sandberg, Hal Finney and Brian Atkins.
   - _Recommended:_ keep them as printed names. A list sender becomes a person only under this pack's rule: a page the person controls, or an institutional page, that names the list or the message (the header name alone is the sender's own assertion). A pen name is recorded as the name the text prints, with an alias only where the person's own text ties the forms; never record a legal name for a pen name from reporting or proximity. Run it as a small separate pass after the decision.
2. **The cut-off.** At least 8,000 combined Semantic Scholar citations: 70 of 99 two-paper persons.
   - _Recommended:_ accept. The 15 below it go to a later pass under the same rule; the rule, not the count, decides identity.
3. **Weak bases.** 19 persons rest only on an institutional e-mail address, the institution's own post, or a DeepMind copyright line (15 Chinchilla and Gopher authors; Helen King, David Roodman, Dominic King and Verity Harding on blog bylines).
   - _Recommended:_ accept all three, with the basis in each identity item and the person's description, as the people admission accepted publishers' own pages (decision 5). If the maintainer wants a per-author line, hold the 19; the pack lists them (`weakBasisOnly`).
4. **Affiliation lines alone for single-text authors.** 135 D13 names, many from large team papers (44 Qwen, 26 AlphaFold), become persons on their text's own affiliation line, as the task's rule allows.
   - _Recommended:_ accept. And from now on, an admission links a new credit to a stored person only with an identity tie (an affiliation line or a page), never by the printed name alone, which is how the key papers admission linked 70 stored persons.
5. **Joining.** The in-scope texts decide; extra texts join within six years at the same institution. Partial joins: Daniel M. Ziegler (Sleeper Agents, Anthropic, not joined), Buck Shlegeris (the two Redwood papers not joined), Simon Osindero, Helen King, Hinton's 2023 consensus paper (no affiliation printed).
   - _Recommended:_ accept. A later source (a page listing both) can join the rest.
6. **Same-name and variant holds.** Jordan Hoffmann, Karen/Karén Simonyan, Michael I. Jordan, Yang Fan, Tom B Brown (human preferences), Sheer El Showk (Constitutional AI), "D. E. Rumelhart" and "R. J. Williams" (PDP chapter), William Saunders (proposed on OpenAI's affiliation line although a planetary scientist of the same name has a homepage).
   - _Recommended:_ keep held as the pack does, and record what would settle each: a page of Hoffmann's or Simonyan's listing the papers; a page headed with Michael I. Jordan's name listing TRPO; the MIT Press listing of the PDP volume with full names; a page of El-Showk's listing both papers. Keep William Saunders proposed, with the same-name page in the record's note.
7. **The twelve admitted persons.**
   - _Recommended:_ in the admission, add the affiliation lines as identity sources to the nine whose credits are tied, and replace their descriptions' "No affiliation or role is recorded" with what the bylines print. For Henighan, Kadavath and Child, keep the records (unlinking admitted claims is a correction), add a qualification that the credits at the second institution are joined on the name only, and look for an identifying page; if none is found, the maintainer decides whether to unlink those credits.
8. **Chinese developers without a filing.** Huawei (an annual report, no listing), ByteDance, DeepSeek, Megvii (2021 STAR prospectus not located), Ant Group.
   - _Recommended:_ treat Huawei's audited annual report as the company's own statement for its chairman and rotating chairs, in a later pass; leave the others unrecorded until a filing exists. DeepSeek's registry entry needs a verification code and is not to be scraped.
9. **Robin Li.** The 20-F's "Robin Yanhong Li" (Baidu's co-founder, chairman since January 2000, chief executive since February 2004) and the stored "Robin Li / 李彦宏" (BioMap's founder, named by BioMap as Baidu's founder) are joined only through two texts that each tie the name to Baidu's founding.
   - _Recommended:_ accept the join at admission after one more retrieval: Baidu's Hong Kong annual report, which prints the English and Chinese names together, makes it a single-source join. Rename the record "Robin Li" with the aliases "Robin Yanhong Li" and "李彦宏".
10. **Chinese forms.** The English HKEX reports of Xiaomi and Meituan garble the Chinese characters in their text layer; no Chinese form is recorded for Lei Jun, Wang Xing or the China Mobile directors.
    - _Recommended:_ take the forms from the Chinese-language versions of the same reports at admission.
11. **MIRI captures.** Captures from 2016 print "Benya Fallenstein" where 2015 printed "Benja"; only the 2015 role is proposed. Katja Grace's later "Researcher, AI Impacts" and Stuart Armstrong's "Future of Humanity Institute" and "Aligned AI" have no organisation records.
    - _Recommended:_ add "Benya Fallenstein" as an alias only from a text that prints both; leave AI Impacts, FHI and Aligned AI for a pass that adds organisation records, if wanted.
12. **The FSF split.** A new document `fsf-2024-announcement` (Blog post, Google DeepMind, 17 May 2024) takes the source `source-fsf-announcement`; the `published` record's evidence on the post stays.
    - _Recommended:_ accept, as the people pack's question 7 recommended. Helen King is proposed on the post's byline only (weak basis, question 3).
13. **Retrieval for Codex.** The failures above.
    - _Recommended:_ the cross-family check retries them; any text it reads goes into the adjudication, not into this pack.
14. **No same-family audit.** Only the mechanical verification and a targeted self-check of anchor distances (affiliation strings far from the name were read and found to be footnote keys and collective lines).
    - _Recommended:_ rely on the cross-family check, whose Part A covers every held name, every variant and every weak-basis person, and Part E a seeded sample of 40 single-text persons.
15. **Admission shape.** About 600 records on existing predicates and one document split: well past the guide's 150-record split point, which the maintainer's preference for one consolidated run overrides here.
    - _Recommended:_ one admission script in three parts, each a patch release: persons and authorship; roles and executives; the FSF split and the corrections to the twelve.
16. **The superseded branch.** Branch `claude/held-persons-pack-b2a810`, this pack's first branch, carries in two pushed commits four authors' e-mail addresses that the bylines print (one personal). The pack was rebuilt on `claude/held-persons-pack` as one commit from `origin/main`, without them.
    - _Recommended:_ delete `claude/held-persons-pack-b2a810` (local and remote) and never merge it. Not done: deletion waits for the maintainer's approval.

## Cross-family check

- **Preparing family:** Claude (Opus 5.5). **Checking family:** GPT (Codex), pending.
- **Brief branch:** `claude/held-persons-brief` at `0dec2ed3` (`origin/main` plus the brief folder and its `seal.json` only). Prompt: the brief's [00-start.md](../research/held-persons/cross-family-brief-2026-11-27/00-start.md). Check branch for Codex: `codex/held-persons-check`.
- **Seal:** pack branch `claude/held-persons-pack` at `0965161aa1d23d38f4f62fd69dd10ced117e85b9`; SHA-256 of `cross-family-verdicts-2026-11-27.json` `b6bf0888…7692`, `pack.json` `45e6482b…ec9d`, `verification.json` `572b152b…f93fd` (full values in [seal.json](../research/held-persons/cross-family-brief-2026-11-27/seal.json)). A first seal (pack commit `3c3a9d4f`) was replaced before any check ran, after a fix to the twelve admitted persons' e-mail-domain reading.
- **Items:** 150. Part A 76 identity decisions; Part B the 12 admitted persons; Part C 8 filing items; Part D 13 Writer-role items; Part E a seeded sample of 40; Part F the FSF post.

## Checks run

- `node research/held-persons/build.mjs`: 770 passages, 0 problems.
- Prettier and ESLint on the pack's files; `pnpm -s check:privacy` before every push from the rebuilt branch.
- `pnpm check:changed`: docs tier (31 paths under `research/` and `review/`); Prettier, ESLint, the editorial tests and tests naming a changed file (25 files, 353 tests), the coverage block and the privacy scan all passed (590 s).
