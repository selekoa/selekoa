# Hydration test split, 2026-11-23

Engineering only: no data change, no release, no raised budget. Branch
`claude/keen-kowalevski-772eec`, from `origin/main` at `62ea0ade` (after
#199). Follows recommendation 2 of the
[tiered checks record](engineering-tiered-checks-2026-11-22.md): the
hydration page-identity test ran alone on one worker and set the length of
every unit run.

## What changed

- `src/prerender/hydration.test.ts` became one suite,
  `src/prerender/hydration-suite.ts`, run by three files,
  `hydration-1.test.ts` to `hydration-3.test.ts`, each calling
  `hydrationShard(0 | 1 | 2)`. Every check is the one from before, with the
  same pages and the same comparison:
  - **Sampled pages.** `sample()` is unchanged. Each part takes a third of
    the sampled collection, hub and fixed pages and a third of the sampled
    record pages, each run in sample order (`shardOf`). The per-page identity
    check and the two-widths check run on the part's own pages.
  - **Slices held with other pages' slices.** Each page is still held with
    the slices of the next three pages in the _whole_ sample, as before;
    each part checks its own pages with those neighbours.
  - **Two-widths check.** `/compare/frontier-safety-frameworks` must differ
    by width and `/search` must not; each is asserted in the part that holds
    it, and both must be in the sample.
  - **Fixed checks.** Each runs in one part only: claim panels in part 1;
    merged files and the propositions page in part 2; the link and back and
    forward walk in part 3. "Samples every type of page" runs in part 1,
    on the whole sample.
- **Guard** (every part): the three parts together are the whole sample,
  each page once, none empty; there are exactly three files
  `hydration-<n>.test.ts`, each calling its own part.
- `scripts/check-tiers.ts`: `wholeDataset` names the three files in place
  of the one. That list is both the `|whole-dataset|` Vitest project
  (`vite.config.ts`) and the list the timeout rerun in
  `scripts/check-changed.ts` accepts, so a part that only timed out is
  rerun alone like any other whole-dataset file. The tier rules name no
  test file; `src/site/check-tiers.test.ts` gains a check that every
  `wholeDataset` entry exists and every `hydration*.test.ts` is in it.
- Comments and references: `vite.config.ts`,
  `src/prerender/browser-data.ts`, `docs/data-loading-design-c.md`,
  `docs/development.md` (whole-dataset group, the rerun by hand).

### Why in-order thirds, not every third page

The first version gave each part every third sampled page. The slice check
holds each page with the next three in the sample, so every part then drew
nearly every sliced page: that test took 429–446 s in each part against 93 s
in the one file (run 2). Runs of pages draw only three pages more than their
own. Plain in-order thirds (run 3) put every costly collection and hub page
in part 1 (466 s against 137 s and 95 s), hence a third of each kind.

## Measurements

`pnpm check:changed --no-browser` on a sample branch: one changed word in an
evidence note in `data/evidence.json` (data tier, latest release only),
committed on a local branch `claude/hydration-split-sample`, never pushed,
deleted afterwards. The "after" runs used `--base <head of this branch>` so
that the sample alone chose the tier. The machine (8 logical processors, four
Vitest workers) carried other sessions' load throughout; the same test took
up to three times as long from one run to the next (claim panels 90–223 s),
so single figures compare loosely.

| Run | Code                                     | Prettier | ESLint | Types | Unit tests                                                        | Build | Total    |
| --: | ---------------------------------------- | -------: | -----: | ----: | ----------------------------------------------------------------- | ----: | -------- |
|   0 | `main` (one file), before                |    104 s |   82 s |  73 s | 1,706 s: 1,408 s, then search-page rerun                          | 732 s | 2,700 s  |
|   1 | every third page                         |        — |      — |     — | void: the machine slept in Modern Standby                         |     — | 36,167 s |
|   2 | every third page                         |      9 s |   17 s |  10 s | 1,650 s: 1,327 s, then search-page rerun                          | 576 s | 2,262 s  |
|   3 | in-order thirds                          |      7 s |    4 s |   6 s | 759 s, no rerun                                                   | 509 s | 1,285 s  |
|   4 | a third of each kind                     |     10 s |    5 s |   8 s | 950 s, no rerun                                                   | 454 s | 1,428 s  |
|   5 | a third of each kind, fixed checks moved |     10 s |    5 s |   8 s | 2,085 s: 1,409 s, then search index and search page rerun (671 s) | 842 s | 2,950 s  |

The early steps of run 0 were slow for an outside reason (cold caches, load);
the comparison is the unit step.

Hydration and the other whole-dataset files, seconds per file (wall, in a
worker) and per test:

| File or test                          |           Run 0 | Run 2 (1/2/3)   | Run 3 (1/2/3) | Run 4 (1/2/3) | Run 5 (1/2/3)   |
| ------------------------------------- | --------------: | --------------- | ------------- | ------------- | --------------- |
| hydration, whole file or parts        |             996 | 788/959/925     | 466/137/95    | 179/523/485   | 328/523/544     |
| renders each sampled page alike       |             573 | 265/263/250     | 191/31/29     | 64/175/243    | 204/261/190     |
| slices held with other pages' slices  |              93 | 429/431/446     | 141/4/4       | 30/94/43      | 19/132/36       |
| two widths                            |              56 | 49/42/46        | 94/8/7        | 40/38/44      | 15/64/80        |
| claim panels                          |             137 | –/223/–         | –/93/–        | –/216/–       | 90/–/–          |
| links and back and forward walk       |             109 | –/–/183         | –/–/55        | –/–/155       | –/–/239         |
| merged files; propositions page       |           21; 8 | 31; 13 (1)      | 27; 13 (1)    | 31; 15 (1)    | 45; 20 (2)      |
| search index (`search-index.test.ts`) |             459 | 536             | 316           | 456           | 541 (timed out) |
| search page (`search-source.test.ts`) | 315 (timed out) | 378 (timed out) | 268           | 298           | 328 (timed out) |

### Reading

- The split did what it was for: no hydration part is the run's single
  critical path any more. The longest part took 328–544 s where the one file
  took 996 s, under equal or heavier load.
- The work grew. Three files import and load the whole dataset three
  times, and the slice check draws a few neighbours twice: the parts sum to
  about 1,400 s against 996 s in the one file, with the rest of the load.
- The unit step's wall time now depends on load and on the search tests'
  timeouts. With no rerun (runs 3, 4) it was 759–950 s against 1,706 s
  before. Run 5 was the most loaded of the day (its build took 842 s against
  454–576 s in runs 2–4): its first pass took as long as run 0's (1,409 s
  against 1,408 s), both search tests timed out and their rerun added 671 s,
  so the step took 2,085 s. The split alone does not guarantee a shorter
  run on a busy machine; it removes the one file that no load could
  shorten. On four
  workers six whole-dataset files (three hydration parts, the search index,
  the search page, the latest release) queue behind one another, and the
  search tests' 300 s limits fail most loaded runs.
- Balancing the parts further by one run's times would chase noise: the
  same pages took 64 s in one run and 204 s in the next.

## Checks

| Check                                                                                                                                        | Where                                                   | Result                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check:changed --no-browser`, data tier (Prettier, ESLint, types, every unit test with the latest release, build with budgets, privacy) | sample on `7b312256` (final code), run 5                | passed after a timeout under load (search index, search page), 2,950 s                                                      |
| The same, earlier versions of the split                                                                                                      | sample on `f2d01a2f`, `f6b37f78`, `296316c9` (runs 2–4) | passed (run 2 after a search-page timeout rerun)                                                                            |
| `src/site/check-tiers.test.ts`                                                                                                               | this branch                                             | 9 passed                                                                                                                    |
| Hydration guard (parts are the whole sample, three files)                                                                                    | runs 3–5                                                | passed in each part                                                                                                         |
| `pnpm check:changed` on this record                                                                                                          | this branch                                             | docs tier, passed, 43 s (Prettier, editorial tests, coverage block, privacy)                                                |
| `pnpm check` (adds every release rebuilt)                                                                                                    | —                                                       | not run, maintainer's decision: no release, domain or reading code changed; run 5 covered everything else on the final code |
| `pnpm test:browser`                                                                                                                          | —                                                       | not run, maintainer's decision: no page, component or built output changed                                                  |

## Open decisions

1. **The search tests' timeouts.** `search-index.test.ts` and
   `search-source.test.ts` timed out at 300 s in runs 0, 2 and 5 and cost a
   serial rerun each time (5–10 min). Options: give them the hydration
   test's 600 s; give the whole-dataset project fewer files at once, or
   more workers; or accept the rerun as the normal path.
2. **Tier of the suite module.** A change to `hydration-suite.ts` (not a
   `*.test.ts` file) selects the full tier as code, though only tests import
   it. Harmless, slightly slower; a tier rule could name it.
