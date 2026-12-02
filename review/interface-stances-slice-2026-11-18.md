# Interface: the "By author" index slice (2026-11-18)

Maintainer decision 2 of 2026-11-18 (`review/decisions/answers-2026-11-18.md`): find why the slice of the "Propositions by author" index (`/stances`) carries governance records the page does not show, and remove them before the next propositions collection. Branch `claude/stances-slice-9df331` from `main` at ed7d8a79 (v0.38.0). Build code only: no record was added, changed or removed, no release was cut, no budget was changed, and nothing was deployed.

## Cause

The slice held 120 governance claims (48 `signed_commitment`, 41 `states_provision`, 22 `references_commitment`, 5 `published`, 2 `changes_from`, 1 `enacted`, 1 `declined_commitment`) and 22 framework editions. All had relation-core fields only, and the page names none of them. Records with no field read beyond the core get into a slice only through `selected()` (`src/domain/memo.ts`), which marks records chosen by relation.

Instrumenting `selected()` in the SSR bundle and rendering `/stances` in a fresh process gave the call path:

`renderSlice` → `startTrace()` → `holdAsPart(traced)` → parts hook → `wholeIndex()` → `collectionIndex` → `collectionsByClaim` → `collectionClaimIds` → `documentHistory`, `comparisonView`, `commitmentsView`, `frameworksLawView` → `frameworkVersions` and the commitments selections → `selected()`

The renderer computes the whole collection index (`wholeIndex` in `src/prerender/render.tsx`) once per build worker, the first time a page's slice is traced. `renderSlice` starts the page's trace before it holds the traced dataset, and holding it runs the index computation. So the index's own selections were noted as reads of whichever page each worker traced first. Nothing on that page used them.

This matches the earlier observation in `review/people-and-labs-2026-11-15.md` (item 7): build order changed which page a worker drew first, and `/stances` gained "the hubs' 120 framework records". The leak was never specific to `/stances`. With 8 build threads, the first page traced on each thread carried it. Which pages those are depends on the order of paths and how they are spread over threads. The Philosophy and AI admission added pages, so the spread changed, and `/stances` was again first on its thread. That is most likely why it went from 242.2 to 249.9 KB in that admission.

## Fix

- `untraced(compute)` in `src/prerender/trace.ts` runs a computation with its reads noted in a separate trace that is then dropped. It restores the page's trace afterwards and moves the trace's turn counter on each switch, as `readHooks.capture` does.
- `wholeIndex` in `src/prerender/render.tsx` computes the index with `untraced`. The index is the build's, not a page's. Each slice still carries the index entries for its own records (`indexFor`), as before.
- `docs/data-loading-design-c.md` ("What a slice is") states the rule for values the build computes for itself.
- Tests:
  - `src/site/split.test.ts`: `untraced` notes nothing in the page's trace, while the same selection made under the trace counts.
  - New file `src/prerender/first-slice.test.ts`: renders `/stances` as the first page traced in a fresh module graph, as a build worker does, and expects an empty slice. It needs its own file because other tests in `split.test.ts` compute the index first, which hides the leak. Checked both ways: it fails without the fix (the slice holds the framework editions) and passes with it.

The build still checks every page against a drawing from its slice alone: 10,585 pages, none refused, none needing the relation core.

## Sizes

Gzip-9, from `pnpm build` on this machine before and after the change. Page budgets (`scripts/bundle-budget.ts`) changed only for the three sample pages below. All other page types measured the same to 0.1 KB.

| Page type (sample path)                      | Before | After | Limit |
| -------------------------------------------- | -----: | ----: | ----: |
| By author index (`/stances`)                 |  249.9 | 242.7 |   250 |
| Hub (`/governance`)                          |  244.4 | 237.2 |   295 |
| Guide (`/guide/frontier-frameworks-and-law`) |  342.7 | 342.6 |   630 |

All 3,372 files under `dist/slices/` were compared by hash. Nine changed, all smaller. A page's download changes by the same amount as its slice.

| Slice file                                                        | Before (bytes) | After (bytes) | Change |
| ----------------------------------------------------------------- | -------------: | ------------: | -----: |
| `stances.json` (`/stances`)                                       |          8,886 |         1,666 | −7,220 |
| `hubs.json` (`/governance`, `/ideas`, `/institutions`)            |          8,886 |         1,666 | −7,220 |
| `year/1865.json`                                                  |          9,802 |         2,657 | −7,145 |
| `year/1961.json`                                                  |         12,095 |         4,836 | −7,259 |
| `compare/frontier-safety-frameworks/d3-safeguards.json`           |         37,770 |        32,279 | −5,491 |
| `compare/laws-compared/l-q05.json`                                |         23,680 |        19,097 | −4,583 |
| `compare/model-cards/mc-q05.json`                                 |         53,390 |        46,122 | −7,268 |
| `compare/model-cards/cells.json` (union of the questions' slices) |        190,445 |       183,934 | −6,511 |
| `guide/frontier-frameworks-and-law.json`                          |         91,568 |        91,437 |   −131 |

The `/stances` slice now holds no records: 0 entities, claims, sources or evidence, against 22 and 120 before. What remains is its collection-index part (the chronicle's years and the empty collection lists every slice carries).

## Page check

`pnpm preview` of this build in the in-app browser. Screenshots time out in a hidden pane, so the checks used the DOM and the console.

- `/stances` at 1,440 and 375 px: all 11 collections listed with their counts and links. The page loads only `/slices/stances.json` (2.0 KB transferred). No horizontal scroll at 375 px.
- `/stances/philosophy-of-ai`, opened from the index (in-app navigation), at 1,440 px: 63 rows. "By author" shows 44 authors and 84 rows. At 375 px (direct load): 63 rows, no horizontal scroll.
- `/stances/risk-debate`, direct load at 1,440 and 375 px: 290 rows, loading only its own slice.
- `/stances/yudkowsky-arguments#author-eliezer-yudkowsky`: 218 rows. The fragment did not switch the hidden pane to "By author". That switch runs in `requestAnimationFrame`, which a hidden pane does not run; the code is unchanged by this branch. The browser suite covers it.
- `/governance` and `/year/1865` (slices also smaller): both render, each loading only its own slice.
- Console: no errors except the Cloudflare Web Analytics beacon, which the browser blocks on a localhost origin (CORS and name resolution). That beacon is configured in `site.config.json` and unaffected here.

## Checks

| Check                                                     | Result                                                                                                                                                                                                                                                             |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm check` (format, lint, typecheck, unit tests, build) | Format, lint and typecheck passed. Unit tests: 1,076 passed, 3 timed out under load (`search-index.test.ts`, `search-source.test.ts`, `hydration.test.ts`; 300 s and 600 s timeouts, no assertion failure). The build then ran on its own: passed, all budgets met |
| Three timed-out files with `--maxWorkers=2`               | `hydration.test.ts` and `search-index.test.ts` passed. `search-source.test.ts` timed out again (306 s against 300 s) while another worktree ran jobs, then passed alone with `--maxWorkers=1` (3 of 3). None of the three imports the changed prerender code       |
| `pnpm build`                                              | Passed: 10,585 pages, 0 refused, 0 needing the core; every budget met                                                                                                                                                                                              |
| `pnpm test:browser`                                       | 395 passed, once, after the fix (installed Edge, production preview of this build)                                                                                                                                                                                 |
| `pnpm check:privacy`                                      | Passed on the staged files                                                                                                                                                                                                                                         |
| `pnpm release 0.38.0 --check`                             | "v0.38.0 reproduces byte for byte from the data"                                                                                                                                                                                                                   |

## Open decisions

None. The fix changes no record, release file or page text, and raises no budget.

## Follow-ups noticed, not changed

- On `/stances/philosophy-of-ai`, "By author" lists an author heading "and others". This is most likely the shortened byline form introduced with v0.38.0 ("Write cut-short author lists as 'and others'") being split as a name. It is data or byline parsing, outside this task.
