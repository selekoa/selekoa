# Held persons admission (D12, D13), 2026-11-27

The held persons pack ([`research/held-persons/`](../research/held-persons/README.md)) admitted in three parts, each to be a patch release, under the maintainer's answer to the adjudication's decisions 1–13. Prepared by Claude (Opus 5.5) on branch `claude/held-persons-admission-a173ff`, from `main` at `5a356cd4` with `origin/claude/held-persons-adjudication` (`82bc1141`) merged: the pack, the Codex check and the adjudication land with the admission. `main` at `41addf8a` (release terms Pack 2, v0.43.1) was merged on 2026-11-28 and the parts rebuilt on it. The superseded branch `claude/held-persons-pack-b2a810` was not used.

**Releases:** v0.43.2 (part 1: persons and authorship), v0.43.3 (part 2: roles and executives), v0.43.4 (part 3: the FSF split and the twelve admitted persons), each a patch release after v0.43.1. **To review:** the file-budget change ([below](#file-budget)) and four open decisions ([Held and open](#held-and-open)).

- **Script:** [`scripts/held-persons-admission.ts`](../scripts/held-persons-admission.ts) `--part 1|2|3`, with `--check` (later parts reverted first, so each part reproduces) and `--verify` (re-matches every quotation against the ignored retrieval cache).
- **Map:** [`held-persons-admission-map-2026-11-27.json`](held-persons-admission-map-2026-11-27.json).
- **Before-snapshots:** `held-persons-admission-{1,2,3}-before-2026-11-27.json`, built on `main` at `41addf8a` (`--base`; each names that commit, the part's base being it plus the earlier parts), first in the chain in `src/editorial/historical-views.ts`, and in `transactions.test.ts` and `versions.test.ts`. They are needed because the earlier admission scripts' `--check` runs revert the chain to reproduce their stored records.
- **Admission check of quotations:** [`held-persons-admission-verification-2026-11-27.json`](held-persons-admission-verification-2026-11-27.json). Every quotation the three parts write is matched again against the pack's cached retrievals: 467 passages, 0 not found. 433 had been matched by the pack's check; 34 are new at admission: the twelve persons' affiliation lines, Adam Roberts's profile and Rewon Child's homepage.

## Maintainer decisions

2026-11-27, on the adjudication's decisions 1–13: "All as rec." Also recorded in [`decisions/answers-2026-11-27.md`](decisions/answers-2026-11-27.md). As applied here:

1. **Hosting and rights are not identity.** Copyright lines, an institution's own post bylines and its publication pages identify no author. The pack applied this; the admission adds nothing on those bases. Anca Dragan's FSF credit had a qualification resting on Google DeepMind's hosting, which is reworded (part 3).
2. **E-mail addresses.** An institutional e-mail address in the text's own author block is a weak basis, and each record that uses it says so. That covers three joins (Christopher Hesse, Mohammad Bavarian, Orhan Firat) and Dehao Chen's GShard credit. No address is quoted.
3. **The appointing body's page or a profile supports one credit only.** Nuria Oliver, Rishi Bommasani and Verity Harding each have one credit.
4. **Six years.** Written into the scope rule ([`scope.md`](../research/held-persons/scope.md), § Rules).
5. **Item outcomes:** as the pack holds them after the adjudication.
6. **The twelve admitted persons:** part 3.
7. **Robin Li** is joined: the record is renamed “Robin Li”, with the aliases “Robin Yanhong Li” and “李彦宏” (part 2).
8. **Huawei, Megvii and Ant Group** go to a later pass. Nothing is admitted for them.
9. **Chinese forms** are taken from the Chinese-language versions of the same reports (part 2).
10. **The pack's other questions:** as recommended. Pen names and list senders stay printed; the 15 names below the cut-off go to a later pass; no admission links a credit to a stored person by the printed name alone.
11. **No further audit.** The coverage is stated [below](#coverage).
12. **Shape:** one script in three parts. The parts are described below.
13. **`claude/held-persons-pack-b2a810`:** deleted by the planning thread.

On the admission's open decisions 1–4, 2026-11-28: "Merge 212, as rec."
All four as recommended (`review/decisions/answers-2026-11-28.md`). The
Brown join (decision 4) is a follow-up correction, not part of this branch.

## Part 1: persons and authorship

**192** Writer persons and **332** `authored` records, with 366 evidence items, 19 new sources and lengths added to 7 stored sources.

- **Identity is recorded with each credit.** Where the identifying passage is the author block of the text itself (an affiliation line, or the name under an institutional e-mail address), the credit's one evidence item quotes the name with what the block prints beside it. Its note names the basis and says that a printed affiliation is not a role. Where the identifying source is another document (an own page, an institutional profile, the appointing body's page, the PubMed or Europe PMC XML, the Nature article page, or the Nobel Committee's scientific background for Hinton), it is a second evidence item marked `context`: “Supports the identity mapping only”. This follows the dataset's earlier practice for Kingma's homepage. 35 such items.
- **Dating:** authorship is dated as the dataset dates the work's other credits (the earliest recorded version), as in the key papers admission.
- **Check sentences:** each evidence note names the cross-family item that read the person (86 of the 193 credited persons in parts 1 and 3), or says that the passage was read by the preparer only.
- **Counts differ from decision 12** (196 persons, 342 records) for two reasons: two records move to part 3, and four persons (eight credits) are held at admission.
  - **The FSF credits move to part 3.** Two of the 342 records credit the FSF announcement post, which becomes a document only in part 3, so Allan Dafoe's and Anca Dragan's credits on the post move there. Dafoe is described with his two other credits in part 1, and with three in part 3.
  - **Four persons are held at admission, each sharing a name with a stored person.** Neither the pack nor the cross-family check considered the stored records (HP-A002 read Brown's credits only). Under the pack's shared-name rule and decision 10, their credits stay printed until the maintainer decides (open decision 4):
    - “Tom B. Brown” (two OpenAI credits, 2020) and the stored “Tom Brown” (Anthropic's founder slide: a former OpenAI GPT-3 engineering lead). The person-texts unit test found it: the forms match once initials are dropped.
    - “Simon A. A. Kohl” (two AlphaFold credits, 2021) and the stored “Simon Kohl” (Latent Labs' founder, a former co-lead of DeepMind's protein design team, according to Latent Labs). Found by the same test.
    - “Xiangyu Zhang” (two credits, 2015, Microsoft Research) and the stored “Zhang Xiangyu” (reported in January 2026 as StepFun's chief scientist). The people-index browser test found the shared sort name.
    - “Wei Liu” (two credits, 2014–2015) and the stored “Liu Wei / 刘维” (BioMap's co-founder and chief executive). Found by a scan of every person's name tokens after the browser test; no other pair remains.

## Part 2: roles and executives

8 executives, **44** role records (41 `held_role`, 3 `co_founded`), 61 evidence items and 19 new sources.

- **Chinese heads.** Robin Li (Baidu: chairman, chief executive, president 2000–2003, co-founder), Joseph C. Tsai, Lei Jun, Wang Xing, Dai Wenyuan, Zhou Hongyi, Chen Zhongyue, Yang Jie and He Biao, each from the filing or annual report that states the role. No role is extended past that document. The three `co_founded` records keep the year the filing states, without an event basis (the schema's bases name a document's own date).
- **Chinese forms (decision 9)** come from the Chinese-language versions of the same reports, retrieved at admission from HKEXnews:
  - Xiaomi's (`…2026042800527_c.pdf`) and Meituan's (`…2026042400180_c.pdf`) text layers map the glyphs to wrong code points. The names were read from the pages rendered as images (PyMuPDF, in a project-local ignored `.venv`): “雷軍” (PDF p. 58, printed p. 56) and “王興” (PDF p. 39, printed p. 38). These two readings are not machine-matched, and each source's version note says so.
  - China Mobile's (`…2026042300753_c.pdf`) text layer, extracted by PyMuPDF, prints “陳忠岳”, “楊杰” and “何飈” (PDF p. 44, Corporate Governance Report; PDF p. 9 for the chairman). The rendered page was checked against it.
  - Each form is an alias on the person, with the Chinese report in its sources and one sentence in its description. The forms are traditional characters, as printed.
- **Writer roles:** MIRI's team page in ten captures (Soares, Fallenstein, Taylor, LaVictoire, Garrabrant, Bensinger, Critch, Grace, Armstrong, Hubinger, Hanson) and the Stanford pages (Spiess, Brynjolfsson). Andrew Critch, a part 1 person, gains a description naming MIRI's team page and its captures as sources.

## Part 3: the FSF split and the twelve admitted persons

- **The FSF split.** A new document, `fsf-2024-announcement` (Blog post, Google DeepMind, 17 May 2024):
  - `source-fsf-announcement` now points to the post (`documentId`) and leaves `fsf-2024`'s sources.
  - The `published` record's evidence on the post stays with the framework.
  - The post gains Allan Dafoe's and Anca Dragan's credits. Helen King stays printed (decision 1).
- **The twelve (decision 6).** 35 admitted credits are changed, 37 evidence items added and 12 descriptions rewritten:
  - **Kaiming He, Nicholas Joseph, Adam Roberts, Yoshua Bengio, Naman Goyal, Aurelien Rodriguez, Thibaut Lavril, Xavier Martinet.** Each credit gains its affiliation line as a `context` item (Adam Roberts's LaMDA credit: his Google Research profile, which lists it). Each qualification names the affiliation printed. Each description replaces “No affiliation or role is recorded” with what the bylines print. For the four LLaMA authors, the people admission had named Meta's publication page as the identifying page. Under decision 1 that page no longer identifies anyone, so the descriptions now rest on the affiliation lines; the page stays among their sources. Bengio's GAT credit keeps the qualification that no source read states that “Montréal Institute for Learning Algorithms” (2017) is Mila's.
  - **Tom Henighan:** OpenAI 2020 and Anthropic 2022. The admission found his own homepage (tomhenighan.com), headed with his name: he works on interpretability at Anthropic and earlier worked on scaling laws at OpenAI. It is a paraphrase: the page is 41 words long, so the quotation limit leaves no room. The two Anthropic credits are qualified: the join rests on that page and the printed name.
  - **Rewon Child:** OpenAI 2019–2020 and Google Research 2022. The admission found his own homepage (rewonc.github.io), headed with his name. It names GPT-2, GPT-3 and PaLM among his work (works, not paper titles) and lists Google Brain for 2021–2022; the PaLM credit is qualified accordingly. The page prints an e-mail handle, which is not recorded.
  - **Dehao Chen:** GPipe is tied by its affiliation line. GShard is qualified as weak (an e-mail address only). LaMDA is qualified as tied by no source: no profile or page was found (Google Research's people pages returned 404 for the addresses tried).
  - **Saurav Kadavath:** the two Anthropic credits are tied. The UC Berkeley credit (MATH, 2021) is qualified as joined on the name only: his own site refused the connection, as it did at the pack's pass.

Neither homepage found at admission was read by the cross-family check; each source says so.

## File budget

The first build on the merged base put `dist/` at **18,098 files**, over the 18,000-file budget (`scripts/prerender.ts`). Each new person had cost three files: a page, a page slice and a map-layout file. No limit was raised. Instead, as a dossier's map slice already carries its map's stored layouts, a person page's own slice (`slices/person/<id>.json`) now carries the person map's layouts (field `layouts`). `mapLayoutPath` names that file for a person, and `slices/map/person/` is gone. The person page reads the layouts from its own slice; in the preview, the map requests that file a second time instead of the old layout file, so the number of requests is unchanged and the second one carries the whole slice. A map elsewhere that is centred on a person fetches the person's slice. This was the route backlog I21 measured (the person map files). `dist/`: **17,372 files** on the final build (17,380 before the last two holds). Changed: `scripts/prerender.ts`, `src/domain/slices.ts` and `docs/data-loading-design-c.md`.

Page weights on the final build, each within its limit: Person 227.3 of 295 KB, People index 324.0 of 350, Papers 323.0 of 370, Release terms 292.1 of 300, Year 388.6 of 400, Dossier 343.3 of 360. The full table is in the build output.

## Coverage

- **The cross-family check (Codex, blind):** 150 items (94 agree, 34 partly, 22 disagree). Of the sealed pack's 210 person records, 95 are named by an item. 51 single-credit persons on affiliation lines, outside the seeded sample of 40, were checked by the preparer only.
- **This admission:** of the 193 persons credited in parts 1 and 3 (the 192 new Writers and Anca Dragan), 86 carry a check-item sentence; the others' evidence notes say that the preparer alone read the passage. The ten persons the adjudication added all come from checked items.
- **Not checked by the second family:** the admission's own readings. These are the Chinese forms, the two homepages, and the twelve's affiliation passages, which the pack's Part B read but did not quote.

## Held and open

- **Unchanged holds:** 45 held groups (64 credits) stay as printed names, with their reasons in [`pack.json`](../research/held-persons/pack.json) (`held`). So do the 15 names below the citation cut-off, the pen names and list senders, and the developers without a filing.
- **Open decisions for the maintainer** (decision 6: “if none is found, you decide whether to unlink them”):
  1. **Dehao Chen's LaMDA credit**, tied by no source. _Recommended:_ keep it, qualified as now, until a page is found; unlinking an admitted claim is a correction that removes a credit the byline does print.
  2. **Saurav Kadavath's MATH credit (UC Berkeley, 2021)**, joined on the name only. _Recommended:_ keep it, qualified, for the same reason.
  3. **Henighan's and Child's homepages**, found at admission, now carry their cross-institution joins. _Recommended:_ accept. Neither page lists the papers by title. Both name the work or the institutions in the person's own words, and a later pass can replace them with a page listing the works.
  4. **The four shared names held at admission** (part 1). _Recommended:_
     - **Brown:** join his two OpenAI credits to the stored “Tom Brown”, with the alias “Tom B. Brown”. The stored record's own source (Anthropic's founder slide) names him as a former OpenAI GPT-3 engineering lead, and the GPT-3 paper prints “Tom B. Brown … OpenAI”. That ties the work, not just the name, as Rewon Child's page does.
     - **Kohl:** keep the credits printed until a page of his, or a profile, lists AlphaFold. Latent Labs' statement ties the stored person to DeepMind, not to the papers.
     - **Xiangyu Zhang and Wei Liu:** keep the credits printed. A join needs a source tying the stored person to the 2014–2015 papers; a matching name in another order is not one.

## Checks

| Check                                                 | Result                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--part 1`, `--part 2`, `--part 3` with `--check`     | Each part reproduces its stored records and snapshot (later parts reverted first)                                                                                                                                                                                                                                                                                                                                                                                                               |
| `--verify`                                            | 467 quotations, 0 not found                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `pnpm validate:data`                                  | Valid: 2,806 entities, 10,190 claims, 2,648 sources, 13,310 evidence records                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `pnpm docs:coverage`                                  | Block regenerated; current                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `pnpm check:privacy`                                  | Passed before each push                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `pnpm check:changed` (full tier, once, on `3690c10d`) | Prettier, ESLint and types passed. Unit tests, every release rebuilt: passed after a timeout under load (two whole-dataset search files timed out at 300 s and passed alone). Build with budgets: passed, 17,380 files. Privacy: passed. Browser suite (installed Edge): 405 passed, 1 failed (`reading-first.spec.ts`, people A–Z: “Xiangyu Zhang” and the stored “Zhang Xiangyu” share a sort name), which led to the last two holds                                                          |
| After the last two holds and the Robin Li wording fix | Unit tests reproducing the three new releases, with the person, people-index, search, key-papers, framework-evidence, dossier, editorial, map-layout and site files: 29 files, 239 tests passed. `pnpm build`: every page within its limit, 17,372 files. Browser specs `reading-first`, `record-pages`, `key-papers`, `map-layouts`, `people-and-labs`, `personnel`, `people-diaspora`: 58 passed. The full suite was not run again: the last full run's unit stage took 6.7 hours under load. |
| `pnpm release 0.43.2/0.43.3/0.43.4 --check`           | Each reproduces byte for byte from its own data (v0.43.2 and v0.43.3 checked with the later parts reverted through their snapshots, then the data restored)                                                                                                                                                                                                                                                                                                                                     |
| Full unit run, after the Robin Li wording fix         | Left to the pull request's GitHub Actions run, under the rule of PR 211 (`AGENTS.md`); the local release-test run was stopped                                                                                                                                                                                                                                                                                                                                                                   |
| Earlier, before the merge                             | Two type errors in the script and two tests (the Hanson search filter; the people index's diacritic initial for “Žídek”) fixed on the first `check:changed` runs                                                                                                                                                                                                                                                                                                                                |

**The built app** (preview of the final build, installed browser pane, 2026-11-28):

- **Geoffrey Hinton's person page:** the description, sources and texts render. The connections map draws from the layout stored in the person slice: no “No stored map layout” warning, and the network shows only `slices/person/geoffrey-hinton.json` (requested twice: once for the page, once by the map, as the two files were before).
- **Jian Sun's page**, and **Robin Li's** with the Baidu roles, render correctly.
- **Key papers:** the ResNet and Faster R-CNN bylines link Jian Sun.
- **Console:** no application error. The only errors are the Cloudflare Web Analytics beacon's CORS refusal on localhost.

## Next step

The planning thread reviews the branch. No pull request is opened, and nothing is merged.
