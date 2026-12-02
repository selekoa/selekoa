import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  addedRelease,
  onlyNewHead,
  plan,
  wholeDataset,
  type Change,
} from '../../scripts/check-tiers.ts';

const m = (path: string): Change => ({ status: 'M', path });
const a = (path: string): Change => ({ status: 'A', path });

describe('check:changed tiers', () => {
  it('runs only document checks for documents and review notes', () => {
    const p = plan([
      m('docs/roadmap.md'),
      a('review/engineering-note.md'),
      m('research/some-pack/pack.json'),
      m('README.md'),
    ]);
    expect(p.tier).toBe('docs');
    expect(p.releaseReplay).toBe(false);
  });

  it('runs the data tier for an admission like v0.41.0, without the replay', () => {
    const p = plan([
      m('data/claims.json'),
      m('data/evidence.json'),
      a('release/v0.41.0/manifest.json'),
      m('release/CHANGELOG.md'),
      a('review/laws-compared-admission-3-before-2026-11-20.json'),
      a('scripts/laws-compared-2-admission.ts'),
      m('src/domain/law-comparison.test.ts'),
      m('tests/browser/laws-compared.spec.ts'),
      {
        status: 'M',
        path: 'src/editorial/historical-views.ts',
        newHeadOnly: true,
      },
      m('docs/backlog.md'),
    ]);
    expect(p.tier).toBe('data');
    expect(p.releaseReplay).toBe(false);
    expect(p.reasons.join('\n')).toMatch(/every release rebuilt: no/);
  });

  it('runs everything for code, configuration or a collection definition', () => {
    for (const path of [
      'src/ui/Search.tsx',
      'src/reading/laws-compared.ts',
      'src/site/bundle-budget.ts',
      'package.json',
      'pnpm-lock.yaml',
      'vite.config.ts',
      'scripts/prerender.ts',
    ]) {
      const p = plan([m('data/claims.json'), m(path)]);
      expect(p.tier, path).toBe('full');
      expect(p.releaseReplay, path).toBe(true);
    }
  });

  it('rebuilds every release when an existing release or the release code changes', () => {
    for (const change of [
      m('release/v0.40.0/claims.json'),
      { status: 'D', path: 'release/v0.40.0/claims.json' } as Change,
      m('scripts/release.ts'),
      m('src/release/build.ts'),
    ]) {
      const p = plan([m('data/claims.json'), change]);
      expect(p.releaseReplay, change.path).toBe(true);
    }
  });

  it('keeps a change to the chain of views in the data tier only for a new head', () => {
    for (const change of [
      m('src/editorial/historical-views.ts'),
      { ...m('src/editorial/historical-views.ts'), newHeadOnly: false },
    ])
      expect(plan([change]).tier).toBe('full');
    expect(plan([m('review/week4a-before-2026-10-03.json')]).tier).toBe('data');
  });

  it('treats a release candidate or an empty diff as a full run', () => {
    expect(plan([m('docs/roadmap.md')], true)).toMatchObject({
      tier: 'full',
      releaseReplay: true,
    });
    expect(plan([])).toMatchObject({ tier: 'full', releaseReplay: true });
  });

  it('names the releases a branch adds', () => {
    expect(addedRelease(a('release/v0.42.0/claims.json'))).toBe('0.42.0');
    expect(addedRelease(m('release/v0.41.0/claims.json'))).toBeNull();
    expect(addedRelease(a('release/CHANGELOG.md'))).toBeNull();
  });

  it('accepts only a new head in the chain of historical views', () => {
    const head = [
      '--- a/src/editorial/historical-views.ts',
      '+++ b/src/editorial/historical-views.ts',
      "+import lawsCompared3 from '../../review/laws-compared-admission-3-before-2026-11-20.json';",
      '+export const preLawsCompared3Raw = revert(current, lawsCompared3);',
      '-export const preChinaLabs4Raw = revert(current, chinaLabs4);',
      '+export const preChinaLabs4Raw = revert(preLawsCompared3Raw, chinaLabs4);',
    ].join('\n');
    expect(onlyNewHead(head)).toBe(true);
    // China IV, 2026-11-19: the old head was wrapped over several lines.
    expect(
      onlyNewHead(
        [
          "+import chinaLabs4 from '../../review/china-labs-4-admission-before-2026-11-19.json';",
          '+export const preChinaLabs4Raw = revert(current, chinaLabs4);',
          '-  current,',
          '+  preChinaLabs4Raw,',
        ].join('\n'),
      ),
    ).toBe(true);
    expect(
      onlyNewHead(
        head + '\n-  const kept = rows.filter((row) => !added.has(row.id))',
      ),
    ).toBe(false);
    expect(
      onlyNewHead(
        '-export const preWeek4bRaw = revert(preWeek4cRaw, week4b);\n+export const preWeek4bRaw = revert(preX, week4b);',
      ),
    ).toBe(false);
  });

  it('keeps every hydration part in the whole-dataset group', () => {
    // The group is the timeout rerun's list as well (scripts/check-changed.ts).
    for (const file of wholeDataset) expect(existsSync(file), file).toBe(true);
    const parts = readdirSync('src/prerender')
      .filter((f) => /^hydration.*\.test\.ts$/.test(f))
      .map((f) => `src/prerender/${f}`);
    expect(parts.length).toBeGreaterThan(1);
    for (const file of parts) expect(wholeDataset, file).toContain(file);
  });
});
