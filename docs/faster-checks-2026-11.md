# Faster checks, November 2026

Measured on 2026-11-15/16 at `71c9b28` (main after #178) on the maintainer's
machine: 8 logical processors, 32 GB, Windows 11. Codex and another Claude
session ran at the same time, so every figure carries load noise of perhaps
±20 %. Outliers were repeated. Branch: `claude/faster-checks-41edc3`.

## Where the time went

`pnpm check` ran its steps one after another, about 17 minutes in all; the
browser suite took another 28 minutes.

| Step                          |  Before, cold | Before, warm | Notes                                                                                                        |
| ----------------------------- | ------------: | -----------: | ------------------------------------------------------------------------------------------------------------ |
| `format:check` (Prettier)     |          66 s |         72 s | one process, 1,755 files; Markdown 55 %, JSON 30 %                                                           |
| `lint` (ESLint)               |          19 s |         19 s | no cache                                                                                                     |
| `typecheck` (`tsc -b`)        |          22 s |         22 s | `tsc -b` with `noEmit` and no `incremental`: never up to date, so it rechecked every time                    |
| `test` (Vitest, 2 workers)    |         583 s |        561 s | four files are 75 % of the work: hydration 218 s, release 172 s, search index 134 s, search page 62 s        |
| build: `validate:data`        |           5 s |          2 s |                                                                                                              |
| build: `tsc -b` (again)       |          21 s |         22 s | the same full check a second time                                                                            |
| build: client `vite build`    |          43 s |         45 s | about 31 s of it deflating 1.6 GB of release snapshots into ZIPs at level 9, every build                     |
| build: page renderer          |           6 s |          7 s |                                                                                                              |
| build: pre-render (8 threads) |         250 s |        210 s | 9,531 pages; already parallel                                                                                |
| build: bundle budgets         |           2 s |          1 s |                                                                                                              |
| **`pnpm check` (sum)**        | **≈ 1,015 s** |  **≈ 960 s** |                                                                                                              |
| `validate:data`               |           5 s |          2 s |                                                                                                              |
| `release 0.33.1 --check`      |           7 s |          5 s |                                                                                                              |
| `docs:coverage --check`       |           2 s |          2 s |                                                                                                              |
| `test:privacy`                |           4 s |          4 s |                                                                                                              |
| `check:privacy`               | ≈ 60 s (#178) |        0.7 s | already fixed in #178                                                                                        |
| `test:browser` (1 worker)     |       1,669 s |            — | 367 tests; record pages 207 s, reader fixes 152 s, propositions 109 s, question starter 98 s, prerender 97 s |

The browser suite already reuses the build of `pnpm check` (Playwright
starts `pnpm preview` on `dist/`), so nothing is built twice there.

## What changed

Each change runs the same checks, with the same files and the same verdict.

1. **`format:check`**: `scripts/format-check.mjs` runs `prettier --check`
   in up to four processes (half the processors). Folders are shared out by
   the size of the files Prettier checks in them, a large folder by its
   subfolders; one process checks `.` without the others' folders. Verified:
   the debug log lists the same 1,755 files, none twice; three
   misformatted files in three processes were all reported (exit 1); a file
   cached as passing and then broken was reported. Each process keeps
   Prettier's cache by file content, under `node_modules/.cache/prettier/`.
2. **`lint`**: ESLint's cache by content (`--cache-strategy content`, under
   `node_modules/.cache/eslint/`). Verified: a new bad file and a cached
   file broken afterwards both fail; a stricter rule added to the
   configuration reports 781 problems at once, so a configuration change
   empties the cache. ESLint's `--concurrency` was no faster here and is not
   used.
3. **`typecheck` and the build's type step**: `incremental: true` in
   `tsconfig.json`, and plain `tsc` instead of `tsc -b`. `tsc -b` judged
   "up to date" from root files only, so an imported JSON file (`data/*.json`
   and the packs) would not have counted; plain incremental `tsc` hashes every
   file in the program. Verified: a type error in a new file and in an
   existing file fail, also on the run after; a JSON file whose value changes
   type fails.
4. **Release archives in the build**: `scripts/release-zip.ts` keeps each
   archive under `node_modules/.cache/selekoa-release-zips/`, named by a
   hash of its code, every entry's name and bytes, and the release date.
   Verified: the 62 archives are byte-identical to those of the code on
   `main` (same SHA-256 over all); an edited release file gives a new
   archive.
5. **`hydration.test.ts`**: three tests drew the same pages with
   `renderSlice`; they now share one drawing per page in the file. Each
   drawing still runs `renderSlice`'s own checks, and every comparison runs
   as before. The file alone: 334 s → 174 s under the same load.
6. **Vitest workers**: half the processors, at most four (was 2), and a
   120 s default test limit (was 60 s). Whole run on new code: 2 workers
   517 s, 4 workers 375 s, 6 workers 387 s; all 1,007 tests passed in each.
   At four workers the slowest tests without their own limit took about 30 s,
   too near 60 s under outside load.

## After

| Command                       |    Before |                               After, cold | After, warm |
| ----------------------------- | --------: | ----------------------------------------: | ----------: |
| `pnpm check`                  | ≈ 1,015 s |                                     703 s |       640 s |
| `format:check`                |      66 s |                                      49 s |       4.5 s |
| `lint`                        |      19 s |                                      23 s |       8.5 s |
| `typecheck`                   |      22 s |                                      29 s |         7 s |
| `test` (inside `pnpm check`)  |     583 s |                                     382 s |       397 s |
| release ZIPs in the build     |    ≈ 31 s |                                      32 s |       1.8 s |
| pre-render (inside the build) |     250 s |                                     190 s |       193 s |
| `validate:data`               |       5 s |                                       2 s |         2 s |
| `release 0.33.1 --check`      |       7 s |                                       5 s |         5 s |
| `docs:coverage --check`       |       2 s |                                       2 s |         2 s |
| `test:privacy`                |       4 s |                                       4 s |         4 s |
| `test:browser`                |   1,669 s | 1,372 s (1 worker, unchanged; load noise) |           — |

Single-step "after" figures were measured on their own, partly while the
browser suite ran, so they overstate cold times. "Cold" means a fresh
worktree or emptied caches; every new thread starts cold, then each later
`pnpm check` in it is warm. Inside `pnpm check` the build's type step now
follows `typecheck` and finds its work done (about 7 s instead of 21 s). No
change touched the pre-render; its 190–250 s is load noise. The pre-render
and the four heavy test files are now most of what remains: about 10½
minutes of `pnpm check`, against 17 before.

## Decisions

### 1. Browser suite on more workers — Quick: OK the recommendation

With `--workers=4` the suite took 13.6 minutes instead of 27.8. Two tests
failed: `quick-wins.spec.ts:207` and `reading-first.spec.ts:432`. Both
follow a start-page link to a heading on About, and the heading was never
focused. Both pass alone (6 of 6, one worker). The cause is in the app, not
the tests: `showAboutSection` in `src/Workspace.tsx` looks for the heading
for 30 animation frames and then gives up silently; on a loaded machine (or
a slow phone) About takes longer to appear.

Recommendation: fix the give-up in its own small interface task (wait for the
heading until About is drawn, not a fixed number of frames), then set
`workers: 3` in `playwright.config.ts` and run the suite twice to confirm.
Saves about 12–15 minutes per run. Risk: other load-dependent races may
appear; the five-minute test limit stays.

**Answered yes on 2026-11-16 and applied**
([answers](../review/decisions/answers-2026-11-16.md)). `revealOnAbout` in
`src/Workspace.tsx` now waits for About's own title, then focuses the page or
the heading asked for. The wait ends when the heading appears, when the reader
follows another About link, or after ten seconds. It reads the page rather
than a component's state, because a start-page link mounts the workspace
afresh. Under reduced motion the stylesheet keeps the scroll instant.
`playwright.config.ts` has `workers: 3`. After `pnpm check`, two full runs on
three workers both passed 367 of 367, in 1,372 s and 1,251 s (22.8 and 20.8
minutes). They ran under the same outside load as the one-worker run of
1,372 s above (Codex and other sessions), so the gain measured that day was
small, well short of the 13.6 minutes of the earlier four-worker trial. The
three About focus tests also passed alone after the fix. A first three-worker
run is not counted: a preview server from another worktree held
`127.0.0.1:4173` and Playwright reused it, so six tests ran against another
branch's build (it showed dataset v0.34.0). The two counted runs served this
branch's build on `127.0.0.2:4173` from an untracked copy of the configuration.

### 2. Release reproduction only when its inputs change — Needs your judgement

`release.test.ts` rebuilds all 64 releases from their own records on every
run: 130 s of work, and the second-longest file at four workers (219 s). A
release never changes, so the result only changes when the release code
changes. A cache like the privacy scan's could skip a release whose files,
whose previous release's files, and whose build code (all of `src/` outside
tests, `pnpm-lock.yaml`, the Node version) are unchanged since it passed.
Saves 1–2 minutes of `pnpm test` on data branches. Risk: an input left out
of the key hides a regression; a release written by a newer data branch is
still checked in full. Alternative: check every release in full only on a
branch that touches `src/release/`, and the latest three otherwise.

### 3. A smaller default browser run — Needs your judgement

Run the axe scans and the long multi-width layout specs (record pages,
reader fixes, propositions, question starter: about 9 minutes of 28) only
before a PR, and the rest while iterating. Saves time only if the suite is
run more than once per branch; the operating guide already says once.
Recommendation: not worth it now; revisit if decision 1 is not taken.

### 4. Only the browser specs touched by a change — Needs your judgement

Most branches change data, and data reaches every page, so "touched" is hard
to decide reliably. Recommendation: no.

### 5. Fewer search queries in the identity tests — Needs your judgement

`search-index.test.ts` and `search-source.test.ts` compare 501 queries, a
third of them under 11 filters, against search over the whole dataset (about
200 s of work). Comparing every second query would halve that and still
cover each query form. Recommendation: no for now; the identity checks guard
the live search, and with four workers they are no longer the longest path.

### 6. `pnpm -s validate:data` after `pnpm check` — Quick: OK the recommendation

The operating guide lists `pnpm -s validate:data` as a separate gate after
`pnpm check`, but `pnpm build` (inside `pnpm check`) already runs it first.
Recommendation: drop it from the data-change row of the operating guide's
checks table. Saves 2–5 s and one step.

**Answered yes on 2026-11-16 and applied**: the data-change row of the
operating guide's checks table no longer lists it and notes that the build
runs it. The review step of the operating guide still runs
`pnpm -s validate:data` on its own, without `pnpm check`, and stays. Two older
briefs (`docs/briefs/03-schema-release.md`, `docs/briefs/08-absence-sweep-apply.md`)
list it beside `pnpm check`; they record past tasks and are left as written.
`AGENTS.md` does not list it.
