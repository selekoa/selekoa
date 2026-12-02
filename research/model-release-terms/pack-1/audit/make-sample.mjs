// Writes audit-sample.json and audit/input.json (run once, from the repository root).
import { readFileSync, writeFileSync } from 'node:fs';
const D = 'research/model-release-terms/pack-1';
const pack = JSON.parse(readFileSync(`${D}/pack.json`, 'utf8'));
const textBy = new Map(pack.texts.map((t) => [t.id, t]));
const srcBy = new Map(pack.sources.map((s) => [s.key, s]));
const targeted = [];
const add = (id) => {
  if (!targeted.includes(id)) targeted.push(id);
};
for (const c of pack.cells) {
  if (c.question === 'Q14' && c.status !== 'not-found') add(c.id);
  if (c.status === 'partly') add(c.id);
}
for (const id of [
  'openai-usage-policies-2024-01:Q12',
  'openai-usage-policies-2025-01:Q12',
  'google-genai-prohibited-use-2024-12:Q11',
  'google-gemma-prohibited-use-2024-02:Q12',
  'xai-aup-2025-01:Q13',
  'xai-aup-2026-08:Q12',
  'meta-llama-aup-2024-09:Q13',
  'cohere-usage-policy-2024-11:Q12',
  'mistral-usage-policy-2026-06:Q13',
  'anthropic-aup-2023-07:Q12',
  'anthropic-usage-policy-2024-06-26:Q01',
  'openai-usage-policies-2023-03-17:Q01',
  'openai-national-security-principles-2026-07:Q11',
  'cohere-c4ai-aup-2024-04:Q08',
  'openai-usage-policies-2026-11:Q08',
  'meta-llama-aup-2024-09:Q11',
  'anthropic-usage-policy-2026-11:Q11',
  'openai-department-of-war-agreement-2026-03-02:Q13',
])
  add(id);
let x = 20261124;
const rnd = () => (x = (x * 48271) % 2147483647) / 2147483647;
const rest = pack.cells.map((c) => c.id).filter((id) => !targeted.includes(id));
const random = [];
while (random.length < 30) {
  const id = rest[Math.floor(rnd() * rest.length)];
  if (!random.includes(id)) random.push(id);
}
const changes = pack.changes.map((c) => c.id).filter((_, i) => i % 3 === 0);
writeFileSync(
  `${D}/audit-sample.json`,
  JSON.stringify(
    {
      seed: 20261124,
      method:
        'Linear congruential generator (48271, mod 2^31-1) over the cells not in the targeted list, in pack order; every third change record in pack order.',
      targeted,
      random,
      changes,
    },
    null,
    2,
  ) + '\n',
);
const items = [...targeted, ...random].map((id) => {
  const [text, q] = id.split(':');
  const t = textBy.get(text);
  return {
    id,
    question: q,
    text,
    textLabel: t.label,
    kind: t.kind,
    sources: t.expressions.map((k) => ({
      key: k,
      cacheFiles: `.local/model-release-terms/doc/${k}.*`,
      slice: srcBy.get(k).slice,
      url: srcBy.get(k).url,
    })),
  };
});
const ch = pack.changes
  .filter((c) => changes.includes(c.id))
  .map((c) => ({
    id: c.id,
    from: c.from,
    to: c.to,
    sourcesFrom: textBy.get(c.from).expressions,
    sourcesTo: textBy.get(c.to).expressions,
  }));
writeFileSync(
  `${D}/audit/input.json`,
  JSON.stringify({ cells: items, changes: ch }, null, 2) + '\n',
);
console.log(targeted.length, random.length, changes.length);
