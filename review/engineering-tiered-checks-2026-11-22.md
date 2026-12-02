# Tiered checks, 2026-11-22

Engineering only: no data change, no release, no raised budget. Branch
`claude/sad-merkle-0261bf`, from `origin/main` at `502372dc` (after #197,
v0.41.0). Measured on the maintainer's machine (8 logical processors,
Windows 11) while other sessions and a browser kept it busy: processor load
was 35–100 % before any run of ours started. No run was quiet; every figure
below carries that load, and the same command took 1.3 to 2 times as long
from one run to the next. Comparisons are within this day only. Earlier
figures: [faster checks](../docs/faster-checks-2026-11.md).

## Measurements

### Unit tests (Vitest, four workers)

Full run at `502372dc` plus this branch's first commit: 1,285 s wall, 1,106
tests, 2 failed, both timeouts (below). Summed test time of all files
3,388 s. The fifteen slowest files:

|   # | File                                        |           Test time | What it protects                                                                                                                                                                                             |
| --: | ------------------------------------------- | ------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|   1 | `prerender/hydration.test.ts`               | 1,200 s (timed out) | every sampled page renders the same from the slice the browser holds as from the whole dataset; links, back/forward, merged slice files                                                                      |
|   2 | `release/release.test.ts`                   |               723 s | every release reproduces byte for byte from its own records (559 s for 71 releases), its checksums (55 s), no released ID dropped silently (63 s), latest release from current data, licence and CSL formats |
|   3 | `domain/search-index.test.ts`               |               488 s | the static search index gives the same results as search over the whole dataset, for 501 queries, under each filter                                                                                          |
|   4 | `ui/search-source.test.ts`                  |   335 s (timed out) | the search page's results from the index equal those of the whole dataset (the test that caught the missing translations on 2026-11-19)                                                                      |
|   5 | `site/split.test.ts`                        |                73 s | the page slices and core reassemble every record exactly; postings name each record                                                                                                                          |
|   6 | `prerender/render.test.ts`                  |                64 s | every page is built once, with title, description and real links                                                                                                                                             |
|   7 | `domain/schema.test.ts`                     |                43 s | the dataset validates; evidence gates; editorial acceptance only with attributed human review                                                                                                                |
|   8 | `domain/control-commitments-schema.test.ts` |                33 s | control rights, commitments and assessments are well formed and dated by the right event                                                                                                                     |
|   9 | `domain/epistemics.test.ts`                 |                31 s | derivation, resolution, evidence and review stay separate dimensions                                                                                                                                         |
|  10 | `domain/citation.test.ts`                   |                25 s | CSL-JSON authors, editions and citations                                                                                                                                                                     |
|  11 | `domain/appearances.test.ts`                |                22 s | a person's or document's collections count only records that name them                                                                                                                                       |
|  12 | `domain/person-profile.test.ts`             |                22 s | person pages list each claim once, dated and undated apart                                                                                                                                                   |
|  13 | `domain/propositions.test.ts`               |                20 s | proposition records, roles and one earliest-located text per proposition                                                                                                                                     |
|  14 | `domain/framework-provisions.test.ts`       |                17 s | provisions quote their own edition; the schema 2.7 view reproduces                                                                                                                                           |
|  15 | `domain/references.test.ts`                 |                16 s | stable reference targets and documentary exports                                                                                                                                                             |

The four heaviest files are 2,746 s of the 3,388 s. The replay of the 82
historical dataset views is not among them: `assessment-semantics.test.ts`,
which hashes every exact view, took 8 s, and the files that regenerate packs
from views took 1–17 s each.

### Browser suite (Playwright, three workers, installed Edge)

Full run on this branch: 4,809 s wall (1.3 h), 397 tests, 395 passed. Summed
test time 9,249 s. One test (`start-featured.spec.ts:57`, 1,440 px map link)
waited 42.6 minutes for a page to become ready and then failed; it passed
when rerun with its spec (16 of 16 in 31 s), so that time is a stall of the
machine, not of the suite. The other failure was this branch's own new
search helper (below), fixed and rerun. The slowest specs, leaving out the
stalled one:

|   # | Spec                   | Tests | Test time | What it protects                                                                                                         |
| --: | ---------------------- | ----: | --------: | ------------------------------------------------------------------------------------------------------------------------ |
|   1 | `record-pages`         |    14 |     937 s | person, document and question pages: paths, snapshots, undated roles, computed limits, starter downloads, keyboard reach |
|   2 | `reader-fixes`         |    10 |     746 s | timeline and map cover what the list shows; real links; person pages lead with their texts; axe at several widths        |
|   3 | `propositions`         |    11 |     426 s | earliest-located texts, dates and registers; Yudkowsky and economics pages; layout and axe in both themes                |
|   4 | `model-cards`          |    10 |     408 s | the cards table from the hub, cell quotations, developer filter, the keyboard list                                       |
|   5 | `search`               |     5 |     375 s | search page groups, evidence, filters, names mode, archived sources (includes this branch's 300 s timeout)               |
|   6 | `question-starter`     |     6 |     303 s | question pages with qualifications and gaps; starter downloads equal the domain export                                   |
|   7 | `reading-first`        |    11 |     267 s | the start page, document histories, frameworks page, People A–Z                                                          |
|   8 | `prerender`            |    33 |     242 s | built pages without JavaScript: claim pages, every sampled link, axe; the takeover in place                              |
|   9 | `references`           |     8 |     210 s | links restore on reload; invalid references recover; downloads equal domain exports; skip link                           |
|  10 | `research-path`        |     7 |     172 s | the guided readings keep their evidence and branches                                                                     |
|  11 | `slice-navigation`     |    24 |     160 s | each link draws its page as a fresh load and fetches only its slice                                                      |
|  12 | `evaluation-ontology`  |     2 |     157 s | evaluation engagements, layout and axe                                                                                   |
|  13 | `explorer`             |     9 |     153 s | the map in Edge, reciprocal lines, capital evidence, keyboard inspection                                                 |
|  14 | `framework-comparison` |    12 |     144 s | the comparison table, paraphrase marks, one question at a time, the built table                                          |
|  15 | `framework-provisions` |     6 |     143 s | quoted provisions, alignment, dispute status, recorded absences                                                          |

### Build

`pnpm build` cold (fresh worktree): 794 s; inside the UI sample, warm: 587 s.
The pre-render of about 10,000 pages is most of it.

## Tiers

`pnpm check:changed` chooses the tier from the paths the branch changes
against its merge base with `origin/main` (rules in `scripts/check-tiers.ts`,
tested in `src/site/check-tiers.test.ts`), prints the tier and the paths that
set it, runs the steps, stops at the first failure and prints each step's
time. `pnpm check` is unchanged.

| Tier | Chosen when the branch changes                                                                                                                                                                                | Runs                                                                                                                                                              | Skips                                                     |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| docs | only `docs/`, `design/`, `review/`, `research/` (not `.ts`, not before-snapshots), README, AGENTS, licence texts                                                                                              | Prettier and ESLint on the changed files; `src/editorial`, `src/research` and every unit test that names a changed file; `docs:coverage --check`; `check:privacy` | types, the other unit tests, the build, the browser suite |
| data | also `data/`, a new `release/v…/`, the release changelog and removals, before-snapshots, unit tests, browser specs and fixtures, one-off admission scripts, a new head in `src/editorial/historical-views.ts` | Prettier, ESLint, types, every unit test (release reproduction for the latest and new releases only), the build with budgets, `check:privacy`, the browser suite  | rebuilding every earlier release (`SELEKOA_HISTORY=skip`) |
| full | anything else (`src/` code including `src/reading`, `scripts/`, configuration, dependencies, an existing release), or `--full`                                                                                | the steps of `pnpm check`, `check:privacy`, the browser suite                                                                                                     | nothing                                                   |

`--no-browser` stops before the browser suite, `--dry-run` prints the plan,
`--base <ref>` sets another base.

### What each tier skips, and why that is safe

- **Data tier, earlier releases.** An earlier release is a fixed set of files
  rebuilt by the release code from its own records and its predecessor's.
  Its result changes only if those files or the code change. Any change to
  an existing release puts the branch on the full tier, and so does any code
  change. That has to include more than `src/release/`: the release build
  imports `src/domain` (schema, references, citation, the collection views)
  and the collection frames in `src/reading`, so a brief that listed only
  `src/release/`, `src/editorial/` and `scripts/release.ts` would have missed
  inputs. `release/removals.json` is not read when an earlier release is
  rebuilt (each uses its own `changes.json`), so it stays in the data tier.
  The latest release and any release the branch adds are still rebuilt and
  checksummed, and the check that no released ID is dropped runs for every
  pair the branch adds.
- **Historical dataset views: not skipped on any tier above docs.** The chain
  starts from the current data (`revert(current, …)`), so a data change
  reaches every view, and a missing or wrong before-snapshot shows up as a
  hash mismatch of an exact view. It costs seconds. The planning note's
  premise that a data admission changes neither old releases nor history
  holds for releases but not for the views.
- **Whole-dataset identity tests (hydration, search index, search page):
  never skipped above the docs tier.**
- **Docs tier, everything but the editorial tests.** Nothing that the build,
  the types or the other tests read has changed. The stored packs and
  packets that the editorial tests reproduce byte for byte do run, so a hand
  edit to a generated pack fails; so does every test that names a changed
  file.

A data branch that also changes a collection definition in `src/reading`
(the Laws compared and Philosophy admissions did) is on the full tier. Of the
last three admissions only China IV was a data-tier branch.

## Timeouts and failures

The four heaviest files form their own Vitest project, `whole-dataset`, in
`vite.config.ts`; the report labels their tests `|whole-dataset|`. Both
projects run in one pool, as before. Their per-test limits read one budget,
`SELEKOA_WHOLE_DATASET_TIMEOUT` (defaults unchanged: 600 s hydration, 300 s
search, 120 s per release). When a unit run fails and every failed test is a
timeout in a whole-dataset file, `pnpm check:changed` reruns those files on
their own, one at a time, with a 30-minute limit, and reports "passed after
a timeout under load"; any other failure stands. The assertions are the
same.

This happened in every unit run of the day: hydration's page identity test
(600 s limit) and the search page identity test (300 s) timed out in the
baseline run, the UI sample and the data sample. A first version reran the
two files side by side with their own limits; they timed out again
(1,286 s), which is why the rerun now gets 30 minutes and one file at a time.
In the UI sample the serial rerun passed in 1,202 s.

A serial project for the heavy files (run after the others, alone) was
considered and not adopted: hydration alone is the critical path, so the run
would only get longer, and labelling plus the rerun already answers "timeout
or regression".

## Browser assertions and corpus growth

- `tests/browser/fixtures.ts` gains `allHits(group)`: it expands a search
  group's "Show all" if there is one and checks that the full list holds as
  many hits as the group's heading counts (a real rule, now checked).
- `search.spec.ts`: the whistleblower and Responsible Scaling Officer checks
  look for their record in the full list, not the first page. The names-mode
  "Altman" check no longer fixes the count at six: the status must match its
  form, the five admitted documents must be listed, there must be at least
  six, and the listed hits must add up to the status.
- `reader-tasks.spec.ts`: "earliest first" no longer requires the first
  passage to be dated 1997-11; it requires no later date (an earlier passage
  admitted later stays valid) and checks date order in both the claim and
  the passage groups (the passage order was not checked before).
- Not changed: the collection-size counts in collection specs (for example 15
  laws, 100 model cards). They check the admitted collection, and the
  admitting branch is expected to update them. The ASL-3 "no claim with the
  OpenAI filter" check stays; it would fail only if an OpenAI ASL-3 claim
  were admitted, and then the admitting branch must choose another empty
  filter.
- The first browser run found a fault in the new helper: it read the
  previous query's results, still in view while the next was looked up, and
  waited five minutes for their button. It now retries until the group's
  full list matches its count, and the test waits for the status to name
  the query.

## Sample runs

Each sample ran `pnpm check:changed --no-browser` (the browser suite is the
same command on the data and full tiers and was measured once, above).

| Sample         | How                                                                                                                                     | Tier chosen | Steps and times                                                                                                                                                            | Result                            |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Docs only      | an edited `docs/roadmap.md` and a new review note, against this branch                                                                  | docs        | Prettier 1 s, editorial tests and tests naming a changed file 52 s (14 files, 82 tests), coverage 2 s, privacy 1 s; **56 s**                                               | passed                            |
| UI change      | an edited comment in `src/ui/Search.tsx`, against this branch                                                                           | full        | Prettier 107 s (cold cache), ESLint 60 s, types 22 s, unit tests 2,774 s (1,569 s run with 2 timeouts, then a 1,202 s serial rerun), build 587 s, privacy 1 s; **3,551 s** | passed after a timeout under load |
| Data admission | China IV (`8c858e70..1b4bc5b7`: 77 records, release v0.40.0, a new before-snapshot and chain head, test updates) on top of this tooling | data        | Prettier 23 s, ESLint 13 s, types 86 s, unit tests 1,193 s (970 tests; 1,114 with every release), build 415 s, privacy 1 s; **1,732 s**                                    | passed                            |

### Tier against full, same tree and load

The samples ran hours apart under different outside load, so their totals do
not compare with each other. Two back-to-back runs on this branch's tree, at
about 20 % processor load, do:

| Unit step                            | Tests |  Wall |
| ------------------------------------ | ----: | ----: |
| every release rebuilt (`pnpm check`) | 1,114 | 790 s |
| latest release only (data tier)      |   974 | 732 s |

The data tier saves about 650 s of worker time (the release test: 723 s →
72–105 s) but only 58 s (7 %) of wall time, because hydration's page
identity test, alone on its worker, is the critical path. The docs tier
(56 s against about 20 minutes for `pnpm check` and the build) is where the
tiers save most; decision 2 is where the data tier could.

The first China IV attempt used the admission commit `6d06f6be` and the data
tier stopped at the type check: `scripts/china-labs-4-admission.ts` line 724
had a type error, fixed upstream two commits later in `1b4bc5b7`. The tier
caught a real fault. The second attempt also showed the chain detector
missing a new head whose predecessor Prettier had wrapped over several lines
(`-  current,`); fixed and tested.

## Checks

| Check                                                                                                                                | Where                               | Result                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm check` (format, lint, types, 1,114 unit tests, build with budgets)                                                             | this branch at `b9f76a7e`           | passed, 1,215 s (unit 790 s)                                                                                                               |
| `pnpm test:browser` (397 tests, three workers, installed Edge, preview of this build on 127.0.0.1:4173, no other server on the port) | this branch at `b9f76a7e`           | 397 passed, 1,149 s                                                                                                                        |
| Unit tests with `SELEKOA_HISTORY=skip`                                                                                               | this branch                         | 974 passed, 732 s                                                                                                                          |
| `src/site/check-tiers.test.ts`                                                                                                       | this branch                         | 8 passed                                                                                                                                   |
| `pnpm check:changed`, docs sample                                                                                                    | this branch plus two document edits | docs tier, passed, 56 s                                                                                                                    |
| `pnpm check:changed --no-browser`, UI sample                                                                                         | this branch plus a `src/ui` edit    | full tier, passed after a timeout under load, 3,551 s                                                                                      |
| `pnpm check:changed --no-browser`, data sample                                                                                       | China IV admission on this tooling  | data tier, passed, 1,732 s; the first attempt caught the admission's type error                                                            |
| First full browser run                                                                                                               | this branch, first commit           | 395 of 397: the new search helper's fault (fixed) and a 42.6-minute stall on the map page (passed on rerun); the three specs then 16 of 16 |
| `pnpm check:privacy`                                                                                                                 | each commit                         | passed                                                                                                                                     |
| Prettier and ESLint on task files                                                                                                    | each commit                         | passed                                                                                                                                     |

## Decisions

### 1. Adopt `pnpm check:changed` as the gate in the operating guide — Quick: OK the recommendation

Done on this branch in `docs/operating-guide.md` and `docs/development.md`;
`AGENTS.md` still says "Run `pnpm check` and `pnpm check:privacy` on every
data change". Recommendation: amend that sentence to "`pnpm check:changed`
(the data or full tier) and `pnpm check:privacy`", in this branch or the
next, since the data tier runs everything `pnpm check` runs except the
rebuild of every earlier release. Left unchanged here because `AGENTS.md` is
the maintainer's instruction file.

### 2. Split the hydration identity test — Needs your judgement

The wall time of every unit run is bound by one test: hydration's "renders
each sampled page alike" (662 s of work in the baseline, over 600 s again in
both samples), in one file on one worker. Skipping the earlier releases saves
about 650 s of worker time on a data branch (release test 723 s → 72–105 s),
but under today's load the data-tier unit step was no faster in wall time,
because hydration ran past everything else. Splitting the sampled pages over
three files (by page type, each with its own share of the shared drawings)
would let three workers carry it. Same pages, same comparisons. Cost: one
focused session; the shared-drawing cache in the file must be split with the
pages. Recommendation: yes, as the next engineering task.

### 3. Continuous integration — Needs your judgement

Not added. Options, with cost:

- **GitHub Actions on pull requests, `pnpm check:changed --no-browser`:** on
  GitHub's Linux runners the unit tests and build take roughly 15–30 minutes
  per push (two-core runners; the 2 GB release directory must be checked out
  each time, or cached). Free minutes for a private repository are limited
  (2,000 a month on GitHub Free, 3,000 on Pro); a data branch pushed ten times would use
  a large share. Gains: a check that does not depend on the local machine's
  load, and a visible status on the pull request.
- **Plus the browser suite:** needs Edge or a switch to Playwright's
  Chromium in CI, and about 25–45 minutes per run on two cores.
- **Branch protection requiring the check:** blocks a merge on red, and
  sessions can no longer hand over a branch whose check is still running.

Recommendation: not now. Revisit if local runs keep timing out after
decision 2, or before the public repository takes outside pull requests.

### 4. Run the browser suite only on the data and full tiers — Already so

Recorded for completeness: the docs tier never builds or opens a browser.
Nothing to decide.
