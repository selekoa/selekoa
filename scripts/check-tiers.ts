// The tier `pnpm check:changed` runs for a branch, chosen from the paths it
// changes against its base (docs/development.md, Checks by tier). Pure: the
// caller reads Git; the unit test (src/site/check-tiers.test.ts) feeds paths.
//
// Three tiers, from least to most:
//   docs  documents, review notes and research packs only;
//   data  stored records, a new release, a new before-snapshot, tests, specs
//         and one-off admission scripts;
//   full  anything else: application, domain, reading, editorial or release
//         code, configuration, dependencies. The release build imports the
//         domain code and the collection frames of src/reading, so any code
//         change can alter how an earlier release rebuilds.
// A separate question is whether every earlier release is rebuilt from its
// own records (the release replay). It runs on the full tier and whenever an
// existing release or the release code changes, and is skipped on a data
// branch, which only adds releases. The historical dataset views are always
// replayed: they start from the current data, so a data change reaches them,
// and they cost seconds (review/engineering-tiered-checks-2026-11-22.md).

/**
 * The heaviest unit-test files, a Vitest project of their own
 * (vite.config.ts): each compares a projection with the whole dataset or
 * rebuilds every release (review/engineering-tiered-checks-2026-11-22.md).
 */
export const wholeDataset = [
  // The hydration identity checks, split in three so three workers share
  // them (src/prerender/hydration-suite.ts).
  'src/prerender/hydration-1.test.ts',
  'src/prerender/hydration-2.test.ts',
  'src/prerender/hydration-3.test.ts',
  'src/release/release.test.ts',
  'src/domain/search-index.test.ts',
  'src/ui/search-source.test.ts',
];

export type Status = 'A' | 'M' | 'D' | 'R' | 'C' | 'T' | 'U' | '?';
export type Change = {
  status: Status;
  path: string;
  /**
   * For src/editorial/historical-views.ts: the change only puts a new view at
   * the head of the chain (imports and views added; at most the old head's
   * `revert(current, …)` rewritten to start from the new view).
   */
  newHeadOnly?: boolean;
};
export type Tier = 'docs' | 'data' | 'full';
export type Plan = {
  tier: Tier;
  /** Rebuild every earlier release from its own records. */
  releaseReplay: boolean;
  /** One line per decision, naming the paths that made it. */
  reasons: string[];
};

export const chain = 'src/editorial/historical-views.ts';

/**
 * Whether a unified diff (`git diff -U0`) of the chain only adds a new head:
 * it removes nothing but the old head's start from `current` (one line,
 * on the call's own line or, wrapped, on a line of its own).
 */
export function onlyNewHead(diff: string): boolean {
  const removed = diff
    .split('\n')
    .filter((line) => line.startsWith('-') && !line.startsWith('---'));
  return (
    removed.length <= 1 &&
    removed.every(
      (line) =>
        /^-export const \w+ = revert\(current, \w+\);$/.test(line) ||
        // The same call, wrapped by Prettier over several lines.
        line === '-  current,',
    )
  );
}

const rank: Record<Tier, number> = { docs: 0, data: 1, full: 2 };

/** A release added on this branch: `release/v<version>/…`, new. */
export function addedRelease({ status, path }: Change): string | null {
  const m = /^release\/v(\d+\.\d+\.\d+)\//.exec(path);
  return m && status === 'A' ? m[1] : null;
}

/** Why a path needs every earlier release rebuilt, if it does. */
export function releaseInput(change: Change): string | null {
  const { path } = change;
  if (/^src\/release\//.test(path)) return 'release code';
  if (path === 'scripts/release.ts') return 'release script';
  // A release is never overwritten; a new one is added. The changelog index
  // and release/removals.json are rewritten by later releases; an earlier
  // release is rebuilt from its own changes.json, not from them.
  if (/^release\/v[^/]+\//.test(path) && !addedRelease(change))
    return 'an existing release';
  return null;
}

/** The tier one changed path needs on its own. */
export function tierOf(change: Change): { tier: Tier; why: string } {
  const { path, newHeadOnly } = change;
  if (path === chain && newHeadOnly)
    return { tier: 'data', why: 'new view at the head of the chain' };
  // The coverage block is checked against the data on every tier.
  if (path === 'README.md') return { tier: 'docs', why: 'README' };
  if (/^(docs|design)\//.test(path)) return { tier: 'docs', why: 'documents' };
  if (/^review\/[^/]+-before-[^/]+\.json$/.test(path))
    return { tier: 'data', why: 'before-snapshot' };
  if (/^(review|research)\//.test(path) && !/\.(ts|tsx)$/.test(path))
    return { tier: 'docs', why: 'review notes or research pack' };
  if (/^(AGENTS|LICENSING|THIRD-PARTY-NOTICES)\.md$|^LICENSE/.test(path))
    return { tier: 'docs', why: 'project text' };
  if (/^\.claude\//.test(path)) return { tier: 'docs', why: 'session files' };
  if (/^data\//.test(path)) return { tier: 'data', why: 'stored records' };
  if (path === 'release/CHANGELOG.md' || addedRelease(change))
    return { tier: 'data', why: 'new release' };
  if (path === 'release/removals.json')
    return { tier: 'data', why: 'recorded removals' };
  if (/^release\//.test(path)) return { tier: 'full', why: 'existing release' };
  if (/^src\/.*\.test\.ts$/.test(path))
    return { tier: 'data', why: 'unit test' };
  if (/^tests\/browser\//.test(path))
    return { tier: 'data', why: 'browser spec' };
  // One-off scripts that write records (admissions, applied decisions). No
  // build step imports them; lint and types still check them.
  if (
    /^scripts\/[^/]*(admission|apply|fix|corrections|decisions|recheck)[^/]*\.(ts|py)$/.test(
      path,
    )
  )
    return { tier: 'data', why: 'one-off records script' };
  return { tier: 'full', why: 'code or configuration' };
}

export function plan(changes: Change[], candidate = false): Plan {
  if (candidate)
    return {
      tier: 'full',
      releaseReplay: true,
      reasons: ['release candidate (--full): everything runs'],
    };
  if (!changes.length)
    return {
      tier: 'full',
      releaseReplay: true,
      reasons: ['no changes against the base: everything runs'],
    };
  let tier: Tier = 'docs';
  const decisive: Record<Tier, string[]> = { docs: [], data: [], full: [] };
  const inputs: string[] = [];
  for (const change of changes) {
    const t = tierOf(change);
    decisive[t.tier].push(`${change.path} (${t.why})`);
    if (rank[t.tier] > rank[tier]) tier = t.tier;
    const r = releaseInput(change);
    if (r) inputs.push(`${change.path} (${r})`);
  }
  const shown = (list: string[]) =>
    list.length > 5
      ? [...list.slice(0, 5), `and ${list.length - 5} more`]
      : list;
  const reasons = [`${tier} tier, set by ${shown(decisive[tier]).join('; ')}`];
  const releaseReplay = tier === 'full' || inputs.length > 0;
  if (tier === 'full') reasons.push('every release rebuilt: yes (full tier)');
  else if (inputs.length)
    reasons.push(
      `every release rebuilt: yes, set by ${shown(inputs).join('; ')}`,
    );
  else if (tier === 'data')
    reasons.push(
      'every release rebuilt: no; the latest and any new release only (no existing release or release code changed)',
    );
  return { tier, releaseReplay, reasons };
}
