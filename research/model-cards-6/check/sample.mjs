// Cross-family check of pack 6 (Claude checking a Codex-prepared pack): seeded sample.
// Drawn from drafts/inventory-*.json only (no pack file is read). Stratified random: four of the
// sixteen questions per document (200 of 800 cells, 25 %, every document represented), then
// targeted cells. Writes check/sample.json.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const SEED = 20261116;
let x = SEED >>> 0;
const rnd = () => (
  (x = (Math.imul(x, 1664525) + 1013904223) >>> 0),
  x / 2 ** 32
);
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const Q = Array.from(
  { length: 16 },
  (_, i) => `Q${String(i + 1).padStart(2, '0')}`,
);
const order = ['anthropic', 'google', 'meta', 'microsoft', 'openai', 'xai'];
const cards = order.flatMap((g) => {
  const f = join(DIR, 'drafts', `inventory-${g}.json`);
  return readdirSync(join(DIR, 'drafts')).includes(`inventory-${g}.json`)
    ? JSON.parse(readFileSync(f, 'utf8'))
        .cards.filter((c) => c.compared)
        .map((c) => c.id)
    : [];
});
const items = new Map();
const add = (id, why) => {
  if (items.has(id)) items.get(id).why.push(why);
  else items.set(id, { id, why: [why] });
};
for (const card of cards)
  for (const q of shuffle(Q).slice(0, 4)) add(`${card}:${q}`, 'random');
const targeted = {
  'inherited versus direct testing': [
    ...[
      'gdm-gemini-3-1-flash-lite',
      'gdm-gemini-3-5-flash',
      'gdm-gemini-3-5-flash-lite',
      'gdm-gemini-3-6-flash',
      'gdm-gemini-3-7-flash',
      'gdm-gemini-3-8-flash',
    ].flatMap((c) => [`${c}:Q05`, `${c}:Q07`]),
    'gdm-gemini-4-carbon-report:Q05',
    'gdm-gemini-4-carbon-report:Q07',
    'gdm-gemini-4-carbon-report:Q08',
    'gdm-gemini-4-carbon-report:Q13',
    'meta-muse-spark-contemplating:Q05',
    'meta-muse-spark-contemplating:Q07',
    'meta-muse-spark-contemplating:Q09',
    'meta-muse-spark-contemplating:Q13',
  ],
  'archived pre-framework card (every cell)': [
    'gdm-paligemma',
    'xai-grok-1',
  ].flatMap((c) => Q.map((q) => `${c}:${q}`)),
  'version or date conflict': [
    'openai-gpt-5',
    'gdm-gemini-3-pro',
    'openai-gpt-5-6-preview',
    'openai-gpt-6-1-terra',
  ].flatMap((c) => [`${c}:Q01`, `${c}:Q02`]),
};
for (const [why, ids] of Object.entries(targeted))
  for (const id of ids) add(id, `targeted: ${why}`);
const list = [...items.values()].map((it, i) => ({ n: i + 1, ...it }));
writeFileSync(
  join(DIR, 'check', 'sample.json'),
  JSON.stringify(
    {
      seed: SEED,
      method:
        'Linear congruential generator in check/sample.mjs (seed 20261116) over drafts/inventory-*.json: four of sixteen questions per document (200 cells), then targeted cells (inherited versus direct testing; every cell of the two archived pre-framework cards; date and version conflicts). Not-found cells are searched in every case by the blind reading.',
      documents: cards.length,
      items: list,
    },
    null,
    2,
  ) + '\n',
);
console.log(
  `${cards.length} documents, ${list.length} items (${list.filter((i) => i.why.includes('random')).length} random)`,
);
