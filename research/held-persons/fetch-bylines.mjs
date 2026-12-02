// Fetch the expression read for every document that credits a held name in scope.
// Run: node research/held-persons/fetch-bylines.mjs [--only id,id]
// Picks, per document, the key-papers pack's "read" source, else the first dataset source
// with an evidence or canonical URL; writes research/held-persons/bylines.json.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fetchDoc, meta } from './tools.mjs';

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const inv = read('research/held-persons/inventory.json');
const scope = read('research/held-persons/scope.json');
const sources = read('data/sources.json');
const kp = read('research/key-papers/pack.json');
const sid = new Map(sources.map((s) => [s.id, s]));
const out = existsSync('research/held-persons/bylines.json')
  ? read('research/held-persons/bylines.json')
  : {};
const only = process.argv.includes('--only')
  ? process.argv[process.argv.indexOf('--only') + 1].split(',')
  : null;
const inScope = new Set(scope.forms);
const docs = new Map();
for (const u of inv.union)
  if (inScope.has(u.form))
    for (const d of u.documents)
      if (!d.linkedPerson) docs.set(d.document, d.sources);
for (const u of inv.unresolvedAdmitted)
  for (const d of u.documents)
    if (!docs.has(d.id))
      docs.set(
        d.id,
        sources.filter((s) => s.documentId === d.id).map((s) => s.id),
      );
for (const [doc, srcs] of docs) {
  if (only && !only.includes(doc)) continue;
  if (out[doc]?.httpStatus === 200 && !only) continue;
  const k = kp.documents.find((x) => x.id === doc || x.id === `kp-${doc}`);
  const readId = k?.read
    ? `source-${k.read.replace(/--/, '-').replace(/^source-/, '')}`
    : null;
  const pick = [readId, ...srcs]
    .map((id) => sid.get(id))
    .find((s) => s && (s.evidenceUrl || s.canonicalUrl));
  if (!pick) {
    out[doc] = { source: null, note: 'No dataset source with an address.' };
    continue;
  }
  const url = pick.evidenceUrl || pick.canonicalUrl;
  const key = `by-${doc}`.slice(0, 90);
  try {
    await fetchDoc(key, url);
  } catch (e) {
    console.log(`${doc}: ${e.message}`);
  }
  const m = meta(key);
  const stored = /SHA-256 ([0-9a-f]{64})/.exec(pick.version ?? '')?.[1] ?? null;
  out[doc] = {
    source: pick.id,
    key,
    url,
    httpStatus: m?.httpStatus ?? null,
    sha256: m?.sha256 ?? null,
    storedSha256: stored,
    sameBytes: stored ? stored === m?.sha256 : null,
    retrievedAt: m?.retrievedAt?.slice(0, 10) ?? null,
  };
  writeFileSync(
    'research/held-persons/bylines.json',
    JSON.stringify(out, null, 2) + '\n',
  );
}
writeFileSync(
  'research/held-persons/bylines.json',
  JSON.stringify(out, null, 2) + '\n',
);
console.log('done', Object.keys(out).length);
