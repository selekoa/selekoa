import fs from 'node:fs';
import path from 'node:path';
import { dir, root, read, save } from './tools.mjs';
const repo = (file) => path.join(root, file);
const base = read(repo('research/model-cards-2/population.json')).rows;
const frame = fs
  .readFileSync(repo('src/reading/model-cards-frame.ts'), 'utf8')
  .split('cards: [')[1]
  .split(']')[0];
const admitted = [...frame.matchAll(/'([\w-]+)'/g)].map((m) => m[1]);
const maps = fs
  .readdirSync(repo('review'))
  .filter((f) => /^model-cards-admission-\d-map-/.test(f))
  .flatMap((f) => Object.entries(read(repo('review/' + f)).cards ?? {}));
const entities = new Map(
  read(repo('data/entities.json')).map((e) => [e.id, e]),
);
const claims = read(repo('data/claims.json'));
const provenance = new Map();
for (let i = 1; i <= 5; i++)
  for (const card of read(
    repo('research/model-cards' + (i === 1 ? '' : '-' + i) + '/pack.json'),
  ).cards) {
    const entity = maps.find(([k]) => k === card.id)?.[1]?.entity;
    if (entity && admitted.includes(entity))
      provenance.set(card.source, { entity });
  }
for (const [a, b] of [
  ['anthropic-claude-opus-4-and-claude-sonnet-4', 'anthropic-claude-4'],
  ['meta-muse-spark-1-1-report', 'meta-muse-spark-1-1'],
])
  provenance.set(a, provenance.get(b));
const exceptions = new Map([
  ['PaliGemma (1) model card', 'gdm-paligemma'],
  ['Grok-1 model card (x.ai/model-card)', 'xai-grok-1'],
  ['o3 Operator system card addendum', 'openai-o3-operator'],
]);
const outsideRule = new Set([
  'meta-llama-2',
  'microsoft-phi-2',
  'microsoft-phi-4-mini-flash-reasoning',
  'microsoft-mai-cyber-1-1-flash',
]);
const rows = base
  .filter((r) => r.pack)
  .map((r) => {
    const rec = provenance.get(r.cacheKey);
    const id = r.cacheKey ?? exceptions.get(r.card);
    if (!id) throw Error('Unidentified ' + r.card);
    if (r.pack <= 5 && !rec && !exceptions.has(r.card))
      throw Error('Unreconciled ' + r.card);
    const cellIds = rec
      ? claims
          .filter(
            (c) => c.subject === rec.entity && c.id.startsWith('mc-cell-'),
          )
          .map((c) => c.id)
      : [];
    if (rec && !cellIds.length) throw Error('Expected dataset cells: ' + id);
    return {
      ...r,
      id,
      status: rec ? 'admitted' : 'remaining',
      rule1a: !outsideRule.has(id),
      ...(rec
        ? {
            datasetEntity: rec.entity,
            datasetTitle: entities.get(rec.entity).name,
            datasetCellCount: cellIds.length,
            exampleCell: cellIds[0],
          }
        : {}),
    };
  });
if (
  rows.filter((r) => r.status === 'admitted').length !== admitted.length ||
  new Set(
    rows.filter((r) => r.status === 'admitted').map((r) => r.datasetEntity),
  ).size !== admitted.length
)
  throw Error('Frame and population differ');
const updates = read(path.join(dir, 'population-search.json'));
for (const row of rows) {
  if (updates.dateUpdates?.[row.id])
    Object.assign(row, updates.dateUpdates[row.id]);
}
rows.push(
  ...updates.additions.map((r) => ({
    ...r,
    status: 'remaining',
    rule1a: true,
  })),
);
const devs = [
  'Anthropic',
  'Google DeepMind',
  'Meta',
  'Microsoft',
  'OpenAI',
  'xAI',
];
rows.sort(
  (a, b) =>
    devs.indexOf(a.developer) - devs.indexOf(b.developer) ||
    (a.earliestLocated ?? '9999').localeCompare(b.earliestLocated ?? '9999') ||
    a.id.localeCompare(b.id),
);
const population = {
  asOf: '2026-11-16',
  baseline: 'origin/main at 8f2d3466258723e7e0512df025caf5af2dabf38e',
  rule: 'Decision 1a, with 2a, 3a and P1–P5. The four grandfathered collection rows remain.',
  rows,
  searches: updates.searches,
  scopeChecks: updates.scopeChecks,
};
save(path.join(dir, 'population-update.json'), population);
const md = [
  '# Model cards population update',
  '',
  'Reconciled on 2026-11-16 against the model-cards collection on the branch base. The admission maps join the inherited population to the frame; each admitted row also has cell claims in the dataset. “Remaining” means outside the admitted collection. Baseline date kinds are retained unless this update records a better dated witness.',
  '',
  'Decision 1a selects each in-boundary card that cites the developer’s framework or states a determination under it, plus the latest located pre-framework card for each developer. Companion safety reports count separately under P1. Archive capture dates are availability bounds. The four grandfathered rows remain.',
  '',
];
for (const status of ['admitted', 'remaining']) {
  const subset = rows.filter((r) => r.status === status);
  md.push(
    '## ' +
      (status === 'admitted' ? 'Admitted' : 'Remaining') +
      ' (' +
      subset.length +
      ')',
    '',
    '| Developer | Card | Earliest located and kind | ' +
      (status === 'admitted' ? 'Dataset entity' : 'Selection basis') +
      ' |',
    '| --- | --- | --- | --- |',
  );
  for (const r of subset)
    md.push(
      [
        '',
        r.developer,
        r.url ? '[' + r.card + '](' + r.url + ')' : r.card,
        (r.earliestLocated ?? 'Unknown') +
          (r.dateKind ? ' · ' + r.dateKind : ''),
        r.datasetEntity
          ? r.datasetEntity + (r.rule1a ? '' : ' (grandfathered)')
          : r.basis,
        '',
      ].join(' | '),
    );
  md.push('');
}
md.push(
  '## Update search',
  '',
  ...updates.searches.map(
    (s) =>
      '- **' +
      s.developer +
      ':** ' +
      s.result +
      ' ' +
      s.urls.map((u, i) => '[Source ' + (i + 1) + '](' + u + ')').join(' · '),
  ),
  '',
  '## Boundary and classification checks',
  '',
  ...updates.scopeChecks.map(
    (s) =>
      '- **' +
      s.card +
      ':** ' +
      s.basis +
      (s.url ? ' [Developer source](' + s.url + ').' : ''),
  ),
  '',
);
fs.writeFileSync(path.join(dir, 'population-update.md'), md.join('\n'));
