// Discovery only: Semantic Scholar author records (homepage, ORCID, DBLP name) for held names
// on the key papers. Semantic Scholar's author disambiguation is algorithmic and is never the
// identifying source; it points to pages that are retrieved and read in their own right.
// Run: node research/held-persons/discovery.mjs   -> research/held-persons/discovery.json
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const inv = read('research/held-persons/inventory.json');
const scope = read('research/held-persons/scope.json');
const s2 = read('.local/held-persons/s2-batch.json');
const kpMap = read('review/key-papers-admission-map-2026-10-31.json');
const docId = (p) => kpMap.documentMap?.[p]?.id ?? p;
const fold = (s) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const byDoc = new Map(s2.ids.map((id, i) => [docId(id), s2.result[i]]));
const forms = new Set(scope.forms);
const want = [
  ...inv.union
    .filter((u) => forms.has(u.form))
    .map((u) => [u.form, u.documents.map((d) => d.document)]),
  ...inv.unresolvedAdmitted.map((u) => [u.name, u.documents.map((d) => d.id)]),
];
const persons = {};
const ids = new Set();
for (const [form, docs] of want) {
  const hits = [];
  for (const d of docs) {
    const p = byDoc.get(d);
    if (!p) continue;
    for (const a of p.authors ?? [])
      if (fold(a.name) === fold(form))
        hits.push({ document: d, authorId: a.authorId, name: a.name });
  }
  if (!hits.length) continue;
  persons[form] = {
    credits: hits,
    authorIds: [...new Set(hits.map((h) => h.authorId))],
  };
  for (const h of hits) if (h.authorId) ids.add(h.authorId);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const authors = {};
const list = [...ids];
for (let i = 0; i < list.length; i += 100) {
  const r = await fetch(
    'https://api.semanticscholar.org/graph/v1/author/batch?fields=name,homepage,externalIds,affiliations,paperCount',
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'user-agent': 'Selekoa research (https://selekoa.org)',
      },
      body: JSON.stringify({ ids: list.slice(i, i + 100) }),
    },
  );
  const j = await r.json();
  if (!Array.isArray(j)) console.log(r.status, JSON.stringify(j).slice(0, 200));
  else j.forEach((a, k) => (authors[list[i + k]] = a));
  await sleep(4000);
}
writeFileSync(
  'research/held-persons/discovery.json',
  JSON.stringify(
    {
      note: 'Semantic Scholar paper and author records (graph API), retrieved 2026-11-27. Discovery aid only.',
      persons,
      authors,
    },
    null,
    2,
  ) + '\n',
);
console.log(Object.keys(persons).length, Object.keys(authors).length);
