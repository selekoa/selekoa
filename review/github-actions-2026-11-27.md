# GitHub Actions for pull requests, 2026-11-27

Branch `claude/actions-ci-8dc077`, from `origin/main` at `9783a67a` (after
#208). Task: check pull requests on GitHub's machines instead of the
maintainer's (handover of 2026-11-23, decision 1: "sounds smart, if low set up
effort"). Nothing is on until the maintainer merges the workflow to `main`.
No repository settings, branch protection, secrets or Cloudflare settings
were changed.

## What was added

- `.github/workflows/checks.yml`: one job, `check:changed (no browser)`, on
  pull requests to `main` (opened, new commits, reopened, marked ready).
  Draft pull requests are skipped until marked ready. A newer push to the same
  pull request cancels the run it replaces. Steps: check out the merge commit
  (depth 2), pnpm from `packageManager` (11.19.0), Node 24.19.0 (the
  maintainer's version) with the pnpm store cached,
  `pnpm install --frozen-lockfile`, the dataset ZIP cache, then
  `pnpm check:changed --no-browser --base HEAD^1`. In the merge commit
  `HEAD^1` is `main`, so the tier comes from exactly what the pull request
  changes, by the same rules as locally (`scripts/check-tiers.ts`). A last
  step copies the tier, its reasons and the step times to the run's summary
  page and, on a failure, names the failed step in an annotation.
- `scripts/check-privacy.mjs`: a scan with nothing cached read every blob in
  one `git cat-file --batch` call. In a fresh clone that is more than 2 GB,
  over Node's buffer limit, and the scan crashed (first run). It now reads
  the blobs in parts of at most 256 MB and scans each part before reading
  the next. The same patterns, files and verdict apply; `pnpm test:privacy`
  passes (19 of 19), and a full local scan (`SELEKOA_PRIVACY_FULL=1`) passed
  for 3,342 files in 23 s. The failure was not specific to Linux: any cold
  scan would have hit it, but locally the pass cache in `.git` hid it. The
  scanner's own hash is part of its cache key, so every local checkout
  rescans everything once (about 25 s).

Nothing else was Windows-only. Prettier, ESLint, types, all 1,164 unit tests
and the build with budgets passed on Ubuntu 24.04 unchanged: no path
separator, letter-case or shell problems.

## What runs on which tier

The same steps as `pnpm check:changed --no-browser` locally
([development](../docs/development.md#checks-by-tier)):

| Tier | Runs on Actions                                                                                                                     |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------- |
| docs | Prettier and ESLint on the changed files, editorial tests and tests naming a changed file, `docs:coverage --check`, `check:privacy` |
| data | Prettier, ESLint, types, unit tests with the latest and any new release rebuilt, the build with budgets, `check:privacy`            |
| full | Prettier, ESLint, types, unit tests with every release rebuilt, the build with budgets, `check:privacy`                             |

A change to the workflow file itself is on the full tier ("code or
configuration").

## Measured runs

Standard GitHub runner for a private repository, Ubuntu 24.04: two
processors, so Vitest used one worker (`vite.config.ts`: half the
processors) and the pre-render used two threads. Unlike the maintainer's
machine, the runner was not shared with other work, so these figures carry
little load noise.

| Run         | Tier                       | Job wall time | check:changed |           Prettier | ESLint | Types |                        Unit tests | Build | Privacy |
| ----------- | -------------------------- | ------------: | ------------: | -----------------: | -----: | ----: | --------------------------------: | ----: | ------: |
| 45943269650 | full, cold caches          |     40 m 17 s |       2,323 s |               97 s |   27 s |  31 s |                           1,550 s | 606 s |  failed |
| 45947672402 | full, warm ZIP/pnpm caches |     36 m 11 s |       2,100 s |               88 s |   23 s |  27 s |                           1,363 s | 577 s |    22 s |
| 45951955113 | docs                       |      2 m 47 s |          88 s | 1 s (changed file) |      — |     — | 63 s (editorial and naming tests) |     — |    21 s |

- Setup before the checks (checkout of about 2.2 GB of release files,
  pnpm, Node, install, cache): 67–77 s.
- Run 1 failed in the privacy scan (above) but the job showed success,
  because `| tee` dropped the exit status. The step now runs with
  `shell: bash` (pipefail). Run 1's annotation already named the failed step.
- Unit tests: the slowest files in run 2 were `release.test.ts` 253 s
  (rebuilding 74 releases, about 204 s of it for earlier releases),
  `search-index.test.ts` 147 s, `search-source.test.ts` 51 s and the
  hydration parts 33–48 s each. Two fifths of the run is importing modules.
- Build: pre-render of 11,515 pages 474–507 s on two threads; client build
  110 s cold.
- Dataset ZIPs: 78 s cold, 24 s with the cache restored (303 MB, restored in
  2 s, saved in 4 s). The cache saves about a minute, but only on a later run
  of the same pull request: GitHub shares a pull request's caches with that
  pull request alone, and only `main` runs seed caches for all. The pnpm
  store cache (46 MB) works the same way; a cold install took 8 s, so it
  hardly matters.
- Data tier, not measured (no data change on this branch): the full run
  minus the earlier releases' rebuild, about 200 s, so about 1,900 s of
  checks and 33–34 minutes of job time.

## Minutes per month

GitHub bills each job in whole minutes. Per run: full about 37–41 minutes,
data about 34 (estimated), docs 3 (88 s of checks after 77 s of setup).
The 33 pull requests merged from 2026-11-14 to 2026-11-27 (2.4 a day) fell 25 full, 2 data and 6 docs
by the current tier rules (a full-tier run is anything touching `src/`,
`scripts/` or configuration). That is about 32 minutes per run on average.

| Pull requests a day | Per month | One run each | 1.5 runs each (fix pushes) |
| ------------------: | --------: | -----------: | -------------------------: |
|           2.4 (now) |        72 |    2,300 min |                  3,500 min |
|                   3 |        90 |    2,900 min |                  4,400 min |
|                   6 |       180 |    5,800 min |                  8,700 min |

The 2,000 free minutes cover about 60 runs a month, about two pull requests
a day. At 3–6 a day they run out between the 10th and the 21st of the month.
With a spending limit of $0, later runs then fail to start until the month
resets; nothing is billed. Local checks are unchanged, so they remain the
fallback.

## What stays local

- The browser suite. It needs a build (`pnpm build`, about 10 minutes
  locally, mostly the pre-render) and installed Edge. GitHub's Ubuntu image
  ships Edge too, but the suite took 21–23 minutes on three workers locally;
  on two processors it would roughly double a run's minutes.
- The docs tier for documentation-only branches: 134 s locally (editorial
  tests 106 s), against 88 s on Actions plus 77 s of setup, so nothing to
  move.
- `pnpm check` and `--full` runs for a release candidate, `pnpm check:migration`,
  `pnpm review:seed --check`, `pnpm release`, network checks
  (`check:links`, `check-wayback.mjs`), and the app opened in a browser after
  interface changes.
- Every check before a branch has a pull request: Actions runs only on pull
  requests.

So the machine saves the unit tests, lint, types and format check (about
7–10 minutes under load), but not the build, which the browser suite needs.
A branch that changes no interface could skip the local browser suite and
build as well; that is a rule change (below), not part of this task.

## Proposed wording (not applied)

For `AGENTS.md`, replacing "Run the browser suite once per branch before
opening a PR (`check:changed` runs it on the data and full tiers;
`--no-browser` skips it for interim runs)", and the matching sentence in
`docs/development.md`:

> Pull requests to `main` are checked on GitHub Actions
> (`.github/workflows/checks.yml`): the run is `pnpm check:changed
--no-browser` for the pull request's paths, and its result is on the pull
> request. On a data- or full-tier branch, run locally only what Actions
> does not: the docs tier while iterating (`pnpm check:changed` on a branch
> with only documents, or the single tests you changed), then once before
> opening the pull request `pnpm build` and the browser suite
> (`pnpm test:browser`). Do not wait for or repeat the unit tests, lint,
> types or budgets locally; read the pull request's run instead
> (`gh run list --branch <branch>`, `gh run view --log-failed`) and fix what
> it reports. If the run did not start (the month's Actions minutes are used
> up) or the branch has no pull request, run `pnpm check:changed` locally as
> before. A session that opens no pull request leaves the run to the
> planning thread that opens it.

## Open decisions

1. **Minutes.** The free 2,000 minutes cover about two pull requests a day
   on the current mix. Options: (a) merge as is and let runs stop when the
   month's minutes are used up, with local checks as the fallback; (b) check
   only when a pull request is opened or marked ready, not on every new
   commit (about one run per pull request, but a fix pushed afterwards goes
   unchecked unless the pull request is put back to draft and marked ready
   again); (c) raise the spending limit to a fixed monthly cap (GitHub's
   per-minute price for this runner was $0.008 in 2025 and announced to fall
   in 2026; check the billing page first); (d) a separate small task trying
   two Vitest workers on the two-processor runner, which could cut the unit
   tests by perhaps a third (two fifths of their time is importing, which
   parallelises), at the cost of a change to the checks. Recommendation: (a)
   now, with the billing page read after the first week; then (c) with a cap
   of about $20 a month if the run is worth having for every pull request.
2. **Required check.** Making the run a required status check on `main` is
   a branch-protection setting, not part of this branch. Recommendation: not
   while the minutes can run out, because a run that cannot start would
   block every merge.
3. **Rule change for sessions.** The proposed wording above. Recommendation:
   adopt it once the workflow has passed on two or three real pull requests.
4. **Browser suite on Actions.** Possible (Edge is on the runner image), but
   it would roughly double the minutes. Recommendation: no, unless (c) is
   taken.
5. **Seeding the caches from `main`.** A run on every merge to `main` would
   let every pull request reuse the ZIP cache, saving about a minute per pull
   request's first run, at the cost of a build per merge. Recommendation: no.

## Maintainer decisions

2026-11-27: "merge 209, all as rec." Decisions 1–5 as recommended
(`review/decisions/answers-2026-11-27.md`). The billing page is read after
the first week; the session rule (decision 3) waits for two or three real
pull requests.

2026-11-28: decision 3 adopted ("Yes, adopt it") after PRs 209 and 210
passed on Actions; applied in `AGENTS.md`, `docs/operating-guide.md` and
`docs/development.md`.

## Checks on this branch

Three Actions runs with a temporary `push` trigger limited to this branch,
removed in the final commit: two full-tier runs (the second on the final
scanner and workflow code, only the draft condition and the trigger list
added since) and one docs-tier run, as listed above. Locally this branch is
on the full tier, because it changes the workflow and the privacy scanner
("code or configuration"), not on the docs tier the brief expected. The
full tier without the browser suite passed on Actions (run 2); the browser
suite was not run, since nothing it tests changed and it is the heavy
local job this task is meant to avoid. Run locally: `pnpm test:privacy`
(19 of 19), a full privacy scan, `pnpm check:changed --base HEAD~1` (the
docs tier for the record, 134 s), and before the final push Prettier and
ESLint on the changed files, `docs:coverage --check` and `check:privacy`.
