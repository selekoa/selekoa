# Interface: the build's file budget (2026-11-18)

Decision 20 of 2026-11-18 (`review/decisions/answers-2026-11-18.md`, on branch `claude/philosophy-of-ai-extension-pack-5602fa`, not yet on `main`). Branch `claude/file-budget-18000-6f0a1c` from `main` at 11ac8fae. Build configuration and documents only: no record was added, changed or removed, no release was cut, no interface code changed, and nothing was deployed.

## Change

- `scripts/prerender.ts`: `fileBudget` raised from 15,000 to 18,000 files in `dist/`. The build still fails above it; the message now names the free-plan host limit of 20,000. No test asserted the old value.
- Documents stating the budget: `docs/operating-guide.md`, `docs/data-loading-design-c.md`, `docs/data-loading-plan.md`, `docs/roadmap.md`. Figures that described the state at the time (the plan's "at the 15,000 budget", the design's "within 60 files") keep their number and say it was the budget then.
- `docs/backlog.md`: H5 updated; new interface item I21 (fewer files per record), added to the suggested order.

## Reason

`main` after #192 builds 14,940 files against the 15,000 budget. The next admission (the Philosophy and AI extension) adds about 58. Cloudflare Pages allows 20,000 files per site on the free plan, 100,000 on paid plans, and 25 MiB per file (limits as checked 2026-11-18). The new budget leaves a margin of 2,000 under the free-plan limit. Raising it buys room; it does not slow the growth, which I21 addresses.

## Where the files are (build of this branch)

| Part of `dist/`                         |  Files |
| --------------------------------------- | -----: |
| Claim pages                             |  8,120 |
| Document pages                          |  1,397 |
| Person pages                            |    516 |
| Dossier pages                           |    266 |
| Year pages                              |    187 |
| Other pages                             |     99 |
| Slice files                             |  2,856 |
| Assets, release files, data, root files | ~1,500 |
| Total (as the build reports it)         | 14,940 |

Slice files by kind: 1,397 document (24.7 MB, about 17 KB each), 516 person (6.7 MB), 516 person map (97 KB in all), 266 dossier, 266 dossier map, 187 year (11.3 MB), 128 claim buckets (31.8 MB, about 248 KB each), the rest single pages and comparisons.

Possible savings, measured from these counts (I21):

| Change                                          | Files saved | Cost                                                      |
| ----------------------------------------------- | ----------: | --------------------------------------------------------- |
| Document slices in 128 buckets, as claim slices |       1,269 | A document page fetches about 190 KB raw instead of 17 KB |
| Person map files in one file                    |         515 | One 97 KB file instead of one tiny file                   |
| Person and year slices in 64 buckets each       |        ~575 | Larger fetch per person and year page                     |

Claim pages are 8,120 of the 10,585 pages and grow with every admission; bucketing slices does not reduce them. That is the larger question (fewer built claim pages, `docs/roadmap.md` § Findability phase 3). Paying for a plan is the maintainer's decision, and only if the site outgrows 20,000 files after that.

## Checks

| Check                               | Result                                                                                                                                                                                                   |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check`                        | Format, lint and typecheck passed. Unit tests 1,095 of 1,096 passed; `src/prerender/hydration.test.ts` timed out at 600 s under the full parallel run (machine load), then passed alone (8 of 8, 272 s). |
| `pnpm build` (rerun after the test) | Passed: 10,585 pages pre-rendered, 2,856 slice files, `dist/` 14,940 files (748.8 MB), under the 18,000 budget; bundle budgets passed.                                                                   |
| `pnpm check:privacy`                | Passed.                                                                                                                                                                                                  |
| `pnpm release 0.38.0 --check`       | v0.38.0 reproduces byte for byte from the data.                                                                                                                                                          |
| Prettier on changed files           | Passed.                                                                                                                                                                                                  |
| `pnpm test:browser`                 | Not run: no interface code changed.                                                                                                                                                                      |
