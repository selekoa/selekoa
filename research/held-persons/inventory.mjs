// Inventory for the held-persons pack (backlog D12 and the printed-name part of D13).
// Run from the repository root: node research/held-persons/inventory.mjs
// Reads data/ (current main) and the two earlier packs; writes research/held-persons/inventory.json.
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const entities = read('data/entities.json');
const claims = read('data/claims.json');
const kp = read('research/key-papers/pack.json');
const people = read('research/people/pack.json');
const kpMap = read('review/key-papers-admission-map-2026-10-31.json');

const fold = (s) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9一-鿿 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const byId = new Map(entities.map((e) => [e.id, e]));
const persons = entities.filter((e) => e.type === 'person');
const exact = new Map();
for (const p of persons)
  for (const n of [p.name, ...(p.aliases ?? [])]) exact.set(n, p.id);
const folded = new Map();
for (const p of persons)
  for (const n of [p.name, ...(p.aliases ?? [])]) {
    const k = fold(n);
    if (!folded.has(k)) folded.set(k, new Set());
    folded.get(k).add(p.id);
  }
const authoredBy = new Map(); // documentId -> Set(personId)
for (const c of claims)
  if (c.predicate === 'authored' && c.object?.kind === 'entity') {
    if (!authoredBy.has(c.object.entityId))
      authoredBy.set(c.object.entityId, new Set());
    authoredBy.get(c.object.entityId).add(c.subject);
  }
const docId = (paper) => kpMap.documentMap?.[paper]?.id ?? paper;
const title = (id) => byId.get(id)?.name ?? null;

// D12: key-papers persons held at admission (proposed persons without an entity now).
const kpHeld = [];
for (const p of kp.persons.proposed) {
  const credits = p.credits.map((c) => ({
    ...c,
    document: docId(c.paper),
    documentTitle: title(docId(c.paper)),
  }));
  const existing = exact.get(p.name) ?? null;
  const sameFold = [...(folded.get(fold(p.name)) ?? [])];
  const linked = credits.filter(
    (c) => existing && authoredBy.get(c.document)?.has(existing),
  ).length;
  if (existing && linked === credits.length) continue; // admitted in part 2
  kpHeld.push({
    key: p.key,
    proposedId: p.id,
    name: p.name,
    credits,
    papers: credits.length,
    existingEntity: existing,
    foldedMatches: sameFold,
    linkedCredits: linked,
  });
}
const unresolvedAdmitted = [
  'Kaiming He',
  'Nicholas Joseph',
  'Tom Henighan',
  'Adam Roberts',
  'Saurav Kadavath',
  'Dehao Chen',
  'Rewon Child',
  'Yoshua Bengio',
  'Naman Goyal',
  'Aurelien Rodriguez',
  'Thibaut Lavril',
  'Xavier Martinet',
].map((name) => {
  const id = exact.get(name);
  const docs = claims
    .filter((c) => c.predicate === 'authored' && c.subject === id)
    .map((c) => c.object.entityId);
  return { name, id, documents: docs.map((d) => ({ id: d, title: title(d) })) };
});

// D13: the people pack's printed names, against current data.
const printed = people.printedNames.map((x) => {
  const id = exact.get(x.form) ?? null;
  const linked = id ? !!authoredBy.get(x.document)?.has(id) : false;
  const others = [...(folded.get(fold(x.form)) ?? [])];
  const docAuthored = claims.filter(
    (c) => c.predicate === 'authored' && c.subject === id,
  ).length;
  return {
    ...x,
    documentTitle: title(x.document),
    documentExists: byId.has(x.document),
    existingEntity: id,
    linkedToDocument: linked,
    otherAuthoredRecords: id ? docAuthored - (linked ? 1 : 0) : 0,
    foldedMatches: others,
  };
});

const out = {
  generated: 'node research/held-persons/inventory.mjs',
  base: process.env.BASE ?? null,
  counts: {
    kpHeld: kpHeld.length,
    kpHeldByPapers: kpHeld.reduce(
      (a, x) => ((a[x.papers] = (a[x.papers] ?? 0) + 1), a),
      {},
    ),
    unresolvedAdmitted: unresolvedAdmitted.length,
    printedNames: printed.length,
    printedNowLinked: printed.filter((x) => x.linkedToDocument).length,
    printedWithSameNameEntity: printed.filter(
      (x) => x.existingEntity && !x.linkedToDocument,
    ).length,
  },
  kpHeld,
  unresolvedAdmitted,
  printed,
};
writeFileSync(
  'research/held-persons/inventory.json',
  JSON.stringify(out, null, 2) + '\n',
);
console.log(JSON.stringify(out.counts));

// Union of every held name in scope, with every dataset document whose source prints the exact form.
const sources = read('data/sources.json');
const s2 = (() => {
  try {
    return read('.local/held-persons/s2-batch.json');
  } catch {
    return null;
  }
})();
const citations = {};
if (s2)
  s2.ids.forEach(
    (id, i) => (citations[docId(id)] = s2.result[i]?.citationCount ?? null),
  );
const extraCitations = read('research/held-persons/citations-extra.json');
for (const [d, v] of Object.entries(extraCitations.counts))
  citations[d] = v.citationCount;
const printedIn = new Map(); // form -> Map(documentId -> [sourceId])
const docOfSource = new Map();
for (const e of entities)
  if (e.type === 'document')
    for (const id of e.sourceIds ?? [])
      if (!docOfSource.has(id)) docOfSource.set(id, e.id);
for (const s of sources) if (s.documentId) docOfSource.set(s.id, s.documentId);
for (const s of sources)
  for (const a of s.authors ?? [])
    if (docOfSource.has(s.id)) {
      s.documentId = docOfSource.get(s.id);
      if (!printedIn.has(a)) printedIn.set(a, new Map());
      const m = printedIn.get(a);
      m.set(s.documentId, [...(m.get(s.documentId) ?? []), s.id]);
    }
const names = new Map();
const add = (form, why) => {
  if (!names.has(form)) names.set(form, new Set());
  names.get(form).add(why);
};
for (const x of kpHeld) add(x.name, 'D12 key papers');
for (const x of printed.filter((p) => !p.linkedToDocument))
  add(x.form, 'D13 printed name');
for (const x of kpHeld)
  for (const c of x.credits)
    if (c.printed !== x.name) add(c.printed, 'D12 variant');
for (const f of ['Karen Simonyan', 'Sheer El Showk', 'Tom B Brown'])
  add(f, 'D12 named variant');
for (const f of [
  'David E. Rumelhart',
  'D. E. Rumelhart',
  'Geoffrey E. Hinton',
  'G. E. Hinton',
  'Ronald J. Williams',
  'R. J. Williams',
  'Rina Dechter',
])
  add(f, 'technical-history attribution');
const union = [...names].map(([form, why]) => {
  const docs = [...(printedIn.get(form) ?? new Map())].map(([d, srcs]) => ({
    document: d,
    title: title(d),
    sources: srcs,
    citationCount: citations[d] ?? null,
    authorRecords: authoredBy.get(d)?.size ?? 0,
    linkedPerson:
      [...(authoredBy.get(d) ?? [])].find((p) =>
        [byId.get(p)?.name, ...(byId.get(p)?.aliases ?? [])].includes(form),
      ) ?? null,
  }));
  return {
    form,
    scope: [...why],
    entity: exact.get(form) ?? null,
    sameFoldEntities: [...(folded.get(fold(form)) ?? [])],
    documents: docs,
    unlinkedDocuments: docs.filter((d) => !d.linkedPerson).length,
    combinedCitations: docs.reduce((a, d) => a + (d.citationCount ?? 0), 0),
  };
});
union.sort(
  (a, b) =>
    b.combinedCitations - a.combinedCitations || a.form.localeCompare(b.form),
);
out.union = union;
out.counts.unionForms = union.length;
writeFileSync(
  'research/held-persons/inventory.json',
  JSON.stringify(out, null, 2) + '\n',
);
console.log('union', union.length);
