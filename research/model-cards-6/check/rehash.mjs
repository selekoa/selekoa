// Cross-family check, pack 6: re-hash every saved copy listed in drafts/sources-*.json.
// Usage: node research/model-cards-6/check/rehash.mjs [cache-directory]
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE =
  process.argv[2] ??
  process.env.MODEL_CARDS_CACHE ??
  join(DIR, '..', '..', '..', '..', '..', '.local', 'model-cards-6');
const rows = [];
for (const f of readdirSync(join(DIR, 'drafts')).filter((f) =>
  f.startsWith('sources-'),
)) {
  for (const s of JSON.parse(readFileSync(join(DIR, 'drafts', f), 'utf8'))) {
    const file = join(CACHE, `${s.key}.${s.extension}`);
    const sha = existsSync(file)
      ? createHash('sha256').update(readFileSync(file)).digest('hex')
      : null;
    rows.push({
      key: s.key,
      extension: s.extension,
      recorded: s.sha256,
      computed: sha,
      match: sha === s.sha256,
    });
  }
}
writeFileSync(
  join(DIR, 'check', 'rehash.json'),
  JSON.stringify({ checkedAt: '2026-11-16', rows }, null, 2) + '\n',
);
console.log(
  `${rows.length} copies; ${rows.filter((r) => r.match).length} match; missing ${
    rows
      .filter((r) => !r.computed)
      .map((r) => r.key)
      .join(', ') || 'none'
  }; mismatch ${
    rows
      .filter((r) => r.computed && !r.match)
      .map((r) => r.key)
      .join(', ') || 'none'
  }`,
);
